// Monta o texto que vai dentro do QR code para cada tipo de conteúdo.

export type QrType = 'url' | 'text' | 'wifi' | 'email' | 'phone' | 'sms' | 'vcard';

export interface FieldDef {
  name: string;
  label: string;
  type?: 'text' | 'url' | 'email' | 'tel' | 'password' | 'textarea' | 'select' | 'checkbox';
  placeholder?: string;
  options?: { value: string; label: string }[];
  required?: boolean;
}

export const QR_TYPES: { id: QrType; label: string; fields: FieldDef[] }[] = [
  {
    id: 'url',
    label: 'Link',
    fields: [{ name: 'url', label: 'URL', type: 'url', placeholder: 'https://exemplo.com', required: true }],
  },
  {
    id: 'text',
    label: 'Texto',
    fields: [{ name: 'text', label: 'Texto', type: 'textarea', placeholder: 'Digite qualquer texto', required: true }],
  },
  {
    id: 'wifi',
    label: 'Wi-Fi',
    fields: [
      { name: 'ssid', label: 'Nome da rede (SSID)', required: true },
      { name: 'password', label: 'Senha', type: 'password' },
      {
        name: 'encryption',
        label: 'Segurança',
        type: 'select',
        options: [
          { value: 'WPA', label: 'WPA/WPA2/WPA3' },
          { value: 'WEP', label: 'WEP' },
          { value: 'nopass', label: 'Sem senha' },
        ],
      },
      { name: 'hidden', label: 'Rede oculta', type: 'checkbox' },
    ],
  },
  {
    id: 'email',
    label: 'E-mail',
    fields: [
      { name: 'to', label: 'Para', type: 'email', placeholder: 'alguem@exemplo.com', required: true },
      { name: 'subject', label: 'Assunto' },
      { name: 'body', label: 'Mensagem', type: 'textarea' },
    ],
  },
  {
    id: 'phone',
    label: 'Telefone',
    fields: [{ name: 'phone', label: 'Telefone', type: 'tel', placeholder: '+55 11 99999-9999', required: true }],
  },
  {
    id: 'sms',
    label: 'SMS',
    fields: [
      { name: 'phone', label: 'Telefone', type: 'tel', placeholder: '+55 11 99999-9999', required: true },
      { name: 'message', label: 'Mensagem', type: 'textarea' },
    ],
  },
  {
    id: 'vcard',
    label: 'Contato',
    fields: [
      { name: 'firstName', label: 'Nome', required: true },
      { name: 'lastName', label: 'Sobrenome' },
      { name: 'phone', label: 'Telefone', type: 'tel' },
      { name: 'email', label: 'E-mail', type: 'email' },
      { name: 'org', label: 'Empresa' },
      { name: 'title', label: 'Cargo' },
      { name: 'url', label: 'Site', type: 'url' },
    ],
  },
];

export type FormValues = Record<string, string>;

const escapeWifi = (s: string) => s.replace(/([\\;,:"])/g, '\\$1');
const escapeVcard = (s: string) =>
  s.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/([,;])/g, '\\$1');
const cleanPhone = (s: string) => s.replace(/[^\d+]/g, '');

/** Retorna o conteúdo do QR ou `null` se faltar algum campo obrigatório. */
export function buildPayload(type: QrType, v: FormValues): string | null {
  const def = QR_TYPES.find((t) => t.id === type)!;
  if (def.fields.some((f) => f.required && !v[f.name]?.trim())) return null;

  switch (type) {
    case 'url':
      return v.url.trim();
    case 'text':
      return v.text;
    case 'wifi': {
      const enc = v.encryption || 'WPA';
      const parts = [`WIFI:T:${enc}`, `S:${escapeWifi(v.ssid)}`];
      if (enc !== 'nopass' && v.password) parts.push(`P:${escapeWifi(v.password)}`);
      if (v.hidden === 'true') parts.push('H:true');
      return parts.join(';') + ';;';
    }
    case 'email': {
      const params = new URLSearchParams();
      if (v.subject) params.set('subject', v.subject);
      if (v.body) params.set('body', v.body);
      const qs = params.toString().replace(/\+/g, '%20');
      return `mailto:${v.to.trim()}${qs ? `?${qs}` : ''}`;
    }
    case 'phone':
      return `tel:${cleanPhone(v.phone)}`;
    case 'sms':
      return `SMSTO:${cleanPhone(v.phone)}:${v.message ?? ''}`;
    case 'vcard': {
      const lines = [
        'BEGIN:VCARD',
        'VERSION:3.0',
        `N:${escapeVcard(v.lastName ?? '')};${escapeVcard(v.firstName)};;;`,
        `FN:${escapeVcard([v.firstName, v.lastName].filter(Boolean).join(' '))}`,
      ];
      if (v.org) lines.push(`ORG:${escapeVcard(v.org)}`);
      if (v.title) lines.push(`TITLE:${escapeVcard(v.title)}`);
      if (v.phone) lines.push(`TEL;TYPE=CELL:${cleanPhone(v.phone)}`);
      if (v.email) lines.push(`EMAIL:${v.email.trim()}`);
      if (v.url) lines.push(`URL:${v.url.trim()}`);
      lines.push('END:VCARD');
      return lines.join('\n');
    }
  }
}
