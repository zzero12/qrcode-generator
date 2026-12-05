import {
  CORNER_DOT_TYPES,
  CORNER_SQUARE_TYPES,
  DOT_TYPES,
  EC_LEVELS,
  type QrStyle,
} from '../lib/qrStyle';
import { inputCls, labelCls } from './ui';

interface Props {
  style: QrStyle;
  onChange: (s: QrStyle) => void;
  logo: string | null;
  onLogoChange: (dataUrl: string | null) => void;
}

export function StylePanel({ style, onChange, logo, onLogoChange }: Props) {
  const set = <K extends keyof QrStyle>(k: K, v: QrStyle[K]) => onChange({ ...style, [k]: v });

  const onFile = (file?: File) => {
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      alert('Use uma imagem de até 2 MB.');
      return;
    }
    const r = new FileReader();
    r.onload = () => {
      onLogoChange(r.result as string);
      if (style.errorCorrection !== 'H') set('errorCorrection', 'H');
    };
    r.readAsDataURL(file);
  };

  return (
    <section className="grid gap-4 sm:grid-cols-2">
      <div>
        <label htmlFor="fg" className={labelCls}>Cor do código</label>
        <div className="mt-1 flex items-center gap-2">
          <input id="fg" type="color" value={style.fgColor} onChange={(e) => set('fgColor', e.target.value)} className="h-9 w-12 cursor-pointer rounded border border-slate-300 dark:border-slate-700" />
          <code className="text-xs text-slate-500">{style.fgColor}</code>
        </div>
      </div>

      <div>
        <label htmlFor="bg" className={labelCls}>Cor de fundo</label>
        <div className="mt-1 flex items-center gap-2">
          <input id="bg" type="color" value={style.bgColor} disabled={style.transparentBg} onChange={(e) => set('bgColor', e.target.value)} className="h-9 w-12 cursor-pointer rounded border border-slate-300 disabled:opacity-40 dark:border-slate-700" />
          <label className="flex items-center gap-1.5 text-xs">
            <input type="checkbox" checked={style.transparentBg} onChange={(e) => set('transparentBg', e.target.checked)} className="accent-indigo-600" />
            Transparente
          </label>
        </div>
      </div>

      <div>
        <label htmlFor="dot" className={labelCls}>Formato dos pontos</label>
        <select id="dot" value={style.dotType} onChange={(e) => set('dotType', e.target.value as QrStyle['dotType'])} className={inputCls}>
          {DOT_TYPES.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      </div>

      <div>
        <label htmlFor="ec" className={labelCls}>Correção de erro</label>
        <select id="ec" value={style.errorCorrection} onChange={(e) => set('errorCorrection', e.target.value as QrStyle['errorCorrection'])} className={inputCls}>
          {EC_LEVELS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      </div>

      <div>
        <label htmlFor="cs" className={labelCls}>Moldura dos cantos</label>
        <select id="cs" value={style.cornerSquareType} onChange={(e) => set('cornerSquareType', e.target.value as QrStyle['cornerSquareType'])} className={inputCls}>
          {CORNER_SQUARE_TYPES.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      </div>

      <div>
        <label htmlFor="cd" className={labelCls}>Centro dos cantos</label>
        <select id="cd" value={style.cornerDotType} onChange={(e) => set('cornerDotType', e.target.value as QrStyle['cornerDotType'])} className={inputCls}>
          {CORNER_DOT_TYPES.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      </div>

      <div>
        <label htmlFor="size" className={labelCls}>Tamanho: {style.size}px</label>
        <input id="size" type="range" min={128} max={2048} step={64} value={style.size} onChange={(e) => set('size', Number(e.target.value))} className="mt-2 w-full accent-indigo-600" />
      </div>

      <div>
        <label htmlFor="margin" className={labelCls}>Margem: {style.margin}px</label>
        <input id="margin" type="range" min={0} max={80} step={4} value={style.margin} onChange={(e) => set('margin', Number(e.target.value))} className="mt-2 w-full accent-indigo-600" />
      </div>

      <div className="sm:col-span-2">
        <span className={labelCls}>
          Logo no centro
        </span>
        <div className="mt-1 flex items-center gap-3">
          <input
            type="file"
            accept="image/png,image/jpeg,image/svg+xml,image/webp"
            onChange={(e) => onFile(e.target.files?.[0])}
            className="text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-slate-200 file:px-3 file:py-2 file:text-sm file:font-medium dark:file:bg-slate-800 dark:file:text-slate-200"
          />
          {logo && (
            <button onClick={() => onLogoChange(null)} className="text-sm text-rose-600 hover:underline">
              Remover
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
