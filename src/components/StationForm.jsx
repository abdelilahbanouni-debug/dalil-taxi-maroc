import { useState } from 'react'
import { Save, TriangleAlert } from 'lucide-react'
import DestinationsEditor, { emptyLine } from './DestinationsEditor'
import { CITIES, REGIONS, cityById, cityName } from '../data/cities'
import { linesOf } from '../data/stations'
import { db } from '../lib/db'
import { useLang } from '../i18n'

function toFormLines(station) {
  const lines = linesOf(station).map((l) => ({
    to: l.to,
    type: l.type,
    price: l.price != null ? String(l.price) : '',
    minutes: l.minutes != null ? String(l.minutes) : '',
    via: l.via || '',
  }))
  return lines.length ? lines : [emptyLine()]
}

/** استمارة محطة كاملة — كتبان غير للمالك فصفحة الإدارة */
export default function StationForm({ initial, onSaved, onCancel }) {
  const { lang, t } = useLang()
  const [form, setForm] = useState({
    cityId: initial?.cityId || '',
    name: initial?.name || '',
    area: initial?.area || '',
    hours: initial?.hours || '',
    mapsQuery: initial?.mapsQuery || '',
    note: initial?.note || '',
  })
  const [lines, setLines] = useState(() => toFormLines(initial))
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const set = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }))
    setError('')
  }

  const submit = async (e) => {
    e.preventDefault()
    if (saving) return

    if (!form.cityId || !form.name.trim() || !form.area.trim()) {
      setError(t.errRequired)
      return
    }

    const clean = []
    for (const line of lines) {
      if (!line.to.trim()) continue
      const rawPrice = String(line.price ?? '').trim()
      let price = null
      if (rawPrice) {
        price = Number(rawPrice.replace(',', '.'))
        if (!Number.isFinite(price) || price <= 0 || price > 500) {
          setError(t.errPrice)
          return
        }
        price = Math.round(price)
      }
      const minutes = Number(line.minutes)
      clean.push({
        to: line.to.trim().slice(0, 90),
        type: line.type,
        price,
        minutes: Number.isFinite(minutes) && minutes > 0 ? Math.round(minutes) : null,
        via: String(line.via || '').trim().slice(0, 120),
      })
    }
    if (clean.length === 0) {
      setError(t.errDest)
      return
    }

    const city = cityById(form.cityId)
    const payload = {
      cityId: form.cityId,
      cityAr: city?.ar || '',
      cityFr: city?.fr || '',
      name: form.name.trim().slice(0, 120),
      area: form.area.trim().slice(0, 300),
      hours: form.hours.trim().slice(0, 60),
      mapsQuery: form.mapsQuery.trim().slice(0, 400),
      note: form.note.trim().slice(0, 500),
      lines: clean.slice(0, 40),
      verified: true,
    }

    setSaving(true)
    try {
      if (initial?.id) {
        await db.updateShared('stations', initial.id, payload)
      } else {
        await db.insertShared(
          'stations',
          { ...payload, publishedAt: new Date().toISOString() },
          `st-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
          { visibleTo: 'public' },
        )
      }
      onSaved?.()
    } catch {
      setError(t.adminError)
    } finally {
      setSaving(false)
    }
  }

  const field =
    'w-full rounded-xl border border-neutral-200 bg-white px-3.5 py-3 text-[13px] font-semibold text-neutral-900 placeholder:font-normal placeholder:text-neutral-400 focus:border-[#c1272d]/50 focus:ring-2 focus:ring-[#c1272d]/15'
  const label = 'mb-1.5 block text-[11.5px] font-extrabold text-neutral-700'

  return (
    <form onSubmit={submit} className="space-y-3.5">
      <div>
        <label className={label} htmlFor="a-city">
          {t.fCity}
        </label>
        <select id="a-city" value={form.cityId} onChange={set('cityId')} className={field}>
          <option value="">{t.fCityPick}</option>
          {REGIONS.map((region) => (
            <optgroup key={region.id} label={lang === 'fr' ? region.fr : region.ar}>
              {CITIES.filter((c) => c.region === region.id).map((c) => (
                <option key={c.id} value={c.id}>
                  {cityName(c, lang)}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </div>

      <div>
        <label className={label} htmlFor="a-name">
          {t.fName}
        </label>
        <input id="a-name" value={form.name} onChange={set('name')} placeholder={t.fNameHint} className={field} maxLength={120} />
      </div>

      <div>
        <label className={label} htmlFor="a-area">
          {t.fArea}
        </label>
        <input id="a-area" value={form.area} onChange={set('area')} placeholder={t.fAreaHint} className={field} maxLength={300} />
      </div>

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="a-hours">
            {t.fHours}
          </label>
          <input id="a-hours" value={form.hours} onChange={set('hours')} placeholder={t.fHoursHint} className={`${field} tabnum`} maxLength={60} dir="ltr" />
        </div>
        <div>
          <label className={label} htmlFor="a-maps">
            {t.fMaps}
          </label>
          <input id="a-maps" value={form.mapsQuery} onChange={set('mapsQuery')} placeholder="https://maps.app.goo.gl/…" className={field} maxLength={400} dir="ltr" />
        </div>
      </div>

      <div>
        <label className={label}>{t.fDestinations}</label>
        <DestinationsEditor lines={lines} onChange={setLines} lang={lang} t={t} />
      </div>

      <div>
        <label className={label} htmlFor="a-note">
          {t.fNote}
        </label>
        <textarea
          id="a-note"
          value={form.note}
          onChange={set('note')}
          rows={2}
          placeholder={t.fNoteHint}
          className={`${field} resize-none leading-relaxed`}
          maxLength={500}
        />
      </div>

      {error && (
        <div className="flex items-start gap-2 rounded-xl border border-[#c1272d]/25 bg-[#c1272d]/[0.06] p-3">
          <TriangleAlert size={15} className="mt-0.5 shrink-0 text-[#c1272d]" />
          <p className="text-[11.5px] font-semibold leading-relaxed text-[#a51c25]">{error}</p>
        </div>
      )}

      <div className="flex gap-2">
        <button
          type="submit"
          disabled={saving}
          className="flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#c1272d] text-[12.5px] font-extrabold text-white shadow-lg shadow-[#c1272d]/20 transition active:scale-[0.99] disabled:opacity-60"
        >
          <Save size={15} />
          {saving ? t.sending : initial?.id ? t.adminSave : t.adminPublish}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="flex min-h-[46px] items-center justify-center rounded-xl border border-neutral-200 bg-white px-4 text-[12.5px] font-extrabold text-neutral-600"
          >
            {t.adminCancel}
          </button>
        )}
      </div>
    </form>
  )
}
