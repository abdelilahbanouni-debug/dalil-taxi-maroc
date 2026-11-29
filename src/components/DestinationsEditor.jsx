import { Plus, Trash2 } from 'lucide-react'
import { TRIP_TYPES, TRIP_META } from '../data/stations'

export const emptyLine = () => ({ to: '', type: 'local', price: '', minutes: '', via: '' })

/** محرر الوجهات: كل وجهة بوحدها، بالنوع والثمن */
export default function DestinationsEditor({ lines, onChange, lang, t }) {
  const update = (index, patch) => {
    onChange(lines.map((line, i) => (i === index ? { ...line, ...patch } : line)))
  }

  const remove = (index) => {
    if (lines.length <= 1) {
      onChange([emptyLine()])
      return
    }
    onChange(lines.filter((_, i) => i !== index))
  }

  const field =
    'w-full rounded-xl border border-neutral-200 bg-white px-3 py-2.5 text-[12.5px] font-semibold text-neutral-900 placeholder:font-normal placeholder:text-neutral-400 focus:border-[#c1272d]/50 focus:ring-2 focus:ring-[#c1272d]/15'

  return (
    <div className="space-y-2.5">
      {lines.map((line, index) => (
        <div key={index} className="rounded-xl border border-neutral-200 bg-neutral-50/60 p-2.5">
          <div className="flex items-center gap-2">
            <input
              value={line.to}
              onChange={(e) => update(index, { to: e.target.value })}
              placeholder={lang === 'fr' ? 'Ex. : Hay Mohammadi' : 'مثلاً: الحي المحمدي'}
              className={field}
              maxLength={90}
            />
            <button
              type="button"
              onClick={() => remove(index)}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-neutral-400 ring-1 ring-neutral-200 transition hover:text-[#c1272d]"
              aria-label="remove"
            >
              <Trash2 size={15} />
            </button>
          </div>

          <div className="mt-2 grid grid-cols-3 gap-2">
            <select
              value={line.type}
              onChange={(e) => update(index, { type: e.target.value })}
              className={field}
            >
              {TRIP_TYPES.map((type) => (
                <option key={type} value={type}>
                  {lang === 'fr' ? TRIP_META[type].fr : TRIP_META[type].ar}
                </option>
              ))}
            </select>
            <input
              value={line.price}
              onChange={(e) => update(index, { price: e.target.value.replace(/[^\d.,]/g, '') })}
              placeholder={lang === 'fr' ? 'Prix DH' : 'الثمن'}
              inputMode="decimal"
              className={`${field} tabnum text-center`}
              maxLength={5}
            />
            <input
              value={line.minutes}
              onChange={(e) => update(index, { minutes: e.target.value.replace(/[^\d]/g, '') })}
              placeholder={lang === 'fr' ? 'Min' : 'دقيقة'}
              inputMode="numeric"
              className={`${field} tabnum text-center`}
              maxLength={4}
            />
          </div>

          <input
            value={line.via || ''}
            onChange={(e) => update(index, { via: e.target.value })}
            placeholder={t?.fViaHint || (lang === 'fr' ? 'Ex. : Aïn Harrouda — Sidi Bernoussi' : 'مثلاً: عين حرودة — سيدي البرنوصي')}
            className={`${field} mt-2 text-[11.5px]`}
            maxLength={120}
          />
        </div>
      ))}

      <button
        type="button"
        onClick={() => onChange([...lines, emptyLine()])}
        className="flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-[#006233]/40 bg-[#006233]/[0.05] text-[12px] font-extrabold text-[#006233] transition hover:bg-[#006233]/10"
      >
        <Plus size={15} />
        {lang === 'fr' ? 'Ajouter une destination' : 'زيد وجهة'}
      </button>
    </div>
  )
}
