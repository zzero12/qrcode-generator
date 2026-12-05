import type QRCodeStyling from 'qr-code-styling';

export type DownloadFormat = 'png' | 'jpeg' | 'webp' | 'svg' | 'pdf';

export const FORMATS: { id: DownloadFormat; label: string }[] = [
  { id: 'png', label: 'PNG' },
  { id: 'svg', label: 'SVG' },
  { id: 'jpeg', label: 'JPEG' },
  { id: 'webp', label: 'WebP' },
  { id: 'pdf', label: 'PDF' },
];

function saveBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = Object.assign(document.createElement('a'), { href: url, download: filename });
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

const blobToDataUrl = (blob: Blob) =>
  new Promise<string>((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result as string);
    r.onerror = reject;
    r.readAsDataURL(blob);
  });

export async function downloadQr(qr: QRCodeStyling, format: DownloadFormat, name: string, sizePx: number) {
  if (format === 'pdf') {
    const png = (await qr.getRawData('png')) as Blob | null;
    if (!png) throw new Error('Falha ao gerar imagem');
    const { jsPDF } = await import('jspdf');
    const pdf = new jsPDF({ unit: 'mm', format: 'a4' });
    const side = 120; // 12 cm, centralizado na página
    const x = (210 - side) / 2;
    const y = (297 - side) / 2;
    pdf.addImage(await blobToDataUrl(png), 'PNG', x, y, side, side);
    pdf.save(`${name}.pdf`);
    return;
  }

  const blob = (await qr.getRawData(format)) as Blob | null;
  if (!blob) throw new Error('Falha ao gerar imagem');
  const ext = format === 'jpeg' ? 'jpg' : format;
  saveBlob(blob, `${name}-${sizePx}px.${ext}`.replace(`-${sizePx}px.svg`, '.svg'));
}
