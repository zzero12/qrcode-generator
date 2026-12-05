import { useMemo, useState } from 'react';
import { ContentForm } from './components/ContentForm';
import { StylePanel } from './components/StylePanel';
import { QrPreview } from './components/QrPreview';
import { InstallButton, OfflineBadge, PwaToast } from './components/PwaStatus';
import { ThemeToggle } from './components/ThemeToggle';
import { cardCls } from './components/ui';
import { buildPayload, type FormValues, type QrType } from './lib/payloads';
import { DEFAULT_STYLE, type QrStyle } from './lib/qrStyle';

export default function App() {
  const [type, setType] = useState<QrType>('url');
  const [valuesByType, setValuesByType] = useState<Partial<Record<QrType, FormValues>>>({});
  const [style, setStyle] = useState<QrStyle>(DEFAULT_STYLE);
  const [logo, setLogo] = useState<string | null>(null);

  const values = valuesByType[type] ?? {};
  const payload = useMemo(() => buildPayload(type, values), [type, values]);

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-10">
      <header className="mb-8 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Gerador de QR Code</h1>
          <p className="text-sm text-slate-500">Gerado no seu navegador. Baixe em PNG, SVG, JPEG, WebP ou PDF.</p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <OfflineBadge />
          <InstallButton />
          <ThemeToggle />
        </div>
      </header>

      <main className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="space-y-6">
          <div className={cardCls}>
            <h2 className="mb-4 text-lg font-semibold">1. Conteúdo</h2>
            <ContentForm
              type={type}
              values={values}
              onTypeChange={setType}
              onChange={(v) => setValuesByType((prev) => ({ ...prev, [type]: v }))}
            />
          </div>

          <div className={cardCls}>
            <h2 className="mb-4 text-lg font-semibold">2. Aparência</h2>
            <StylePanel style={style} onChange={setStyle} logo={logo} onLogoChange={setLogo} />
          </div>
        </div>

        <aside className={`${cardCls} h-fit lg:sticky lg:top-6`}>
          <h2 className="mb-4 text-lg font-semibold">3. Baixar</h2>
          <QrPreview payload={payload} style={style} logo={logo} fileName={`qrcode-${type}`} />
        </aside>
      </main>

      <footer className="mt-10 text-center text-xs text-slate-500">
        <p>Nada é enviado para servidores: os QR codes são gerados no seu navegador e o app funciona offline.</p>
        <p className="mt-2">
          Um projeto{' '}
          <a
            href="https://zero12.net.br"
            className="font-medium text-indigo-600 underline-offset-2 hover:underline dark:text-indigo-400"
          >
            zero12.net.br
          </a>
        </p>
      </footer>
      <PwaToast />
    </div>
  );
}
