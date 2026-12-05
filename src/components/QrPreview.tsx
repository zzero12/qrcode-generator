import { useEffect, useRef, useState } from 'react';
import QRCodeStyling, { type Options } from 'qr-code-styling';
import type { QrStyle } from '../lib/qrStyle';
import { downloadQr, FORMATS, type DownloadFormat } from '../lib/download';
import { btnPrimary, btnSecondary } from './ui';

interface Props {
  payload: string | null;
  style: QrStyle;
  logo: string | null;
  fileName: string;
  onDownloaded?: (format: DownloadFormat) => void;
}

function toOptions(payload: string, style: QrStyle, logo: string | null): Options {
  return {
    type: 'canvas',
    width: style.size,
    height: style.size,
    margin: style.margin,
    data: payload,
    image: logo ?? undefined,
    qrOptions: { errorCorrectionLevel: style.errorCorrection },
    dotsOptions: { type: style.dotType, color: style.fgColor },
    cornersSquareOptions: { type: style.cornerSquareType, color: style.fgColor },
    cornersDotOptions: { type: style.cornerDotType, color: style.fgColor },
    backgroundOptions: { color: style.transparentBg ? 'transparent' : style.bgColor },
    imageOptions: { crossOrigin: 'anonymous', margin: 6, imageSize: 0.35, hideBackgroundDots: true },
  };
}

export function QrPreview({ payload, style, logo, fileName, onDownloaded }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const qrRef = useRef<QRCodeStyling | null>(null);
  const [format, setFormat] = useState<DownloadFormat>('png');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!payload) return;
    const opts = toOptions(payload, style, logo);
    try {
      if (!qrRef.current) {
        qrRef.current = new QRCodeStyling(opts);
        containerRef.current!.innerHTML = '';
        qrRef.current.append(containerRef.current!);
      } else {
        qrRef.current.update(opts);
      }
      setError(null);
    } catch {
      setError('Conteúdo grande demais para um QR code. Reduza o texto ou o nível de correção.');
    }
  }, [payload, style, logo]);

  useEffect(() => {
    if (!payload && qrRef.current) {
      qrRef.current = null;
      if (containerRef.current) containerRef.current.innerHTML = '';
    }
  }, [payload]);

  const download = async (f: DownloadFormat) => {
    if (!qrRef.current) return;
    setBusy(true);
    try {
      await downloadQr(qrRef.current, f, fileName, style.size);
      onDownloaded?.(f);
    } catch (e) {
      console.error(e);
      setError('Não foi possível gerar o arquivo.');
    } finally {
      setBusy(false);
    }
  };

  const copy = async () => {
    if (!qrRef.current) return;
    const blob = (await qrRef.current.getRawData('png')) as Blob | null;
    if (blob) await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <div
        className="flex aspect-square w-full max-w-80 items-center justify-center overflow-hidden rounded-xl border border-dashed border-slate-300 bg-[repeating-conic-gradient(#e2e8f0_0_25%,transparent_0_50%)] bg-[length:16px_16px] dark:border-slate-700 dark:bg-[repeating-conic-gradient(#1e293b_0_25%,transparent_0_50%)]"
      >
        <div ref={containerRef} className="[&>canvas]:h-auto [&>canvas]:max-w-full" />
        {!payload && <p className="px-6 text-center text-sm text-slate-500">Preencha os campos para ver o QR code</p>}
      </div>

      {error && <p className="text-sm text-rose-600">{error}</p>}

      <div className="flex w-full max-w-80 flex-col gap-2">
        <div role="radiogroup" aria-label="Formato" className="grid grid-cols-5 gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
          {FORMATS.map((f) => (
            <button
              key={f.id}
              role="radio"
              aria-checked={format === f.id}
              onClick={() => setFormat(f.id)}
              className={`rounded-md py-1.5 text-xs font-semibold ${
                format === f.id ? 'bg-white text-indigo-700 shadow dark:bg-slate-950 dark:text-indigo-300' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <button className={btnPrimary} disabled={!payload || busy || !!error} onClick={() => download(format)}>
          {busy ? 'Gerando…' : `Baixar ${FORMATS.find((f) => f.id === format)!.label}`}
        </button>
        <button className={btnSecondary} disabled={!payload || !!error} onClick={copy}>
          Copiar imagem
        </button>
      </div>
    </div>
  );
}
