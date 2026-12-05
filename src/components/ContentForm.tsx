import { QR_TYPES, type FormValues, type QrType } from '../lib/payloads';
import { inputCls, labelCls } from './ui';

interface Props {
  type: QrType;
  values: FormValues;
  onTypeChange: (t: QrType) => void;
  onChange: (v: FormValues) => void;
}

export function ContentForm({ type, values, onTypeChange, onChange }: Props) {
  const def = QR_TYPES.find((t) => t.id === type)!;
  const set = (name: string, value: string) => onChange({ ...values, [name]: value });

  return (
    <section className="space-y-4">
      <div role="tablist" aria-label="Tipo de conteúdo" className="flex flex-wrap gap-2">
        {QR_TYPES.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={t.id === type}
            onClick={() => onTypeChange(t.id)}
            className={`rounded-full px-3 py-1.5 text-sm font-medium transition ${
              t.id === type
                ? 'bg-indigo-600 text-white'
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {def.fields.map((f) => {
          const id = `f-${type}-${f.name}`;
          const full = f.type === 'textarea' || def.fields.length === 1;
          const label = (
            <>
              {f.label}
              {f.required && <span className="text-rose-500"> *</span>}
            </>
          );

          if (f.type === 'checkbox') {
            return (
              <label key={id} className="flex items-center gap-2 text-sm sm:col-span-2">
                <input
                  type="checkbox"
                  checked={values[f.name] === 'true'}
                  onChange={(e) => set(f.name, String(e.target.checked))}
                  className="size-4 accent-indigo-600"
                />
                {f.label}
              </label>
            );
          }

          return (
            <div key={id} className={full ? 'sm:col-span-2' : ''}>
              <label htmlFor={id} className={labelCls}>
                {label}
              </label>
              {f.type === 'textarea' ? (
                <textarea
                  id={id}
                  rows={3}
                  value={values[f.name] ?? ''}
                  placeholder={f.placeholder}
                  onChange={(e) => set(f.name, e.target.value)}
                  className={inputCls}
                />
              ) : f.type === 'select' ? (
                <select
                  id={id}
                  value={values[f.name] ?? f.options![0].value}
                  onChange={(e) => set(f.name, e.target.value)}
                  className={inputCls}
                >
                  {f.options!.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  id={id}
                  type={f.type ?? 'text'}
                  value={values[f.name] ?? ''}
                  placeholder={f.placeholder}
                  onChange={(e) => set(f.name, e.target.value)}
                  className={inputCls}
                  autoComplete="off"
                />
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
