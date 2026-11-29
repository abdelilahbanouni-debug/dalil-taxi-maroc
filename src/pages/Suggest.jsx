import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { CheckCircle2, Info, PlusCircle, Send, TriangleAlert } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import DestinationsEditor, { emptyLine } from '../components/DestinationsEditor'
import { CITIES, REGIONS, cityById, cityName } from '../data/cities'
import { db } from '../lib/db'
import { useLang } from '../i18n'

const SUGGEST_GROUP = 'key:taxi-directory'

const EMPTY = { cityId: '', name: '', area: '', hours: '', mapsQuery: '', note: '' }

export default function Suggest() {
  const { lang, t } = useLang()
  const [params] = useSearchParams()
  const preset = params.get('city') || ''

  const [form, setForm] = useState({ ...EMPTY, cityId: cityById(preset) ? preset : '' })
  const [lines, setLines] = useState([emptyLine()])
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  const grouped = useMemo(
    () =>
      REGIONS.map((region) => ({
        region,
        cities: CITIES.filter((c) => c.region === region.id),
      })),
    [],
  )

  const set = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }))
    setError('')
  }

  const reset = (keepCity) => {
    setForm({ ...EMPTY, cityId: keepCity })
    setLines([emptyLine()])
    setError('')
  }

  const submit = async (e) => {
    e.preventDefault()
    if (sending) return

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
    setSending(true)
    try {
      await db.insertShared(
        'station_suggestions',
        {
          cityId: form.cityId,
          cityAr: city?.ar || '',
          cityFr: city?.fr || '',
          name: form.name.trim().slice(0, 120),
          area: form.area.trim().slice(0, 300),
          hours: form.hours.trim().slice(0, 60),
          mapsQuery: form.mapsQuery.trim().slice(0, 400),
          lines: clean.slice(0, 25),
          note: form.note.trim().slice(0, 500),
          status: 'pending',
          lang,
        },
        undefined,
        { groupId: SUGGEST_GROUP, visibleTo: 'creator-and-admin' },
      )
      setSent(true)
      reset(form.cityId)
    } catch {
      setError(t.errSend)
    } finally {
      setSending(false)
    }
  }

  const field =
    'w-full rounded-xl border border-neutral-200 bg-white px-3.5 py-3 text-[13.5px] font-semibold text-neutral-900 placeholder:font-normal placeholder:text-neutral-400 focus:border-[#c1272d]/50 focus:ring-2 focus:ring-[#c1272d]/15'
  const label = 'mb-1.5 block text-[12px] font-extrabold text-neutral-700'
  const hint = 'mt-1 text-[11px] font-semibold text-neutral-400'

  return (
    <div className="h-full overflow-y-auto pb-28 md:pb-10">
      <PageHeader title={t.suggestTitle} subtitle={t.suggestSub} back={{ to: '/' }} />

      <div className="mx-auto w-full max-w-2xl px-4 pt-4 md:pt-6">
        {sent ? (
          <div className="card fade-in p-6 text-center">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#006233]/10 text-[#006233]">
              <CheckCircle2 size={26} />
            </span>
            <h2 className="mt-3 text-[16px] font-extrabold text-neutral-900">{t.okTitle}</h2>
            <p className="mx-auto mt-1.5 max-w-sm text-[12.5px] leading-relaxed text-neutral-500">{t.okText}</p>

            <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:justify-center">
              <button
                type="button"
                onClick={() => setSent(false)}
                className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#c1272d] px-4 text-[12.5px] font-extrabold text-white transition active:scale-[0.98]"
              >
                <PlusCircle size={16} />
                {t.another}
              </button>
              <Link
                to="/"
                className="flex min-h-[44px] items-center justify-center rounded-xl border border-neutral-200 bg-white px-4 text-[12.5px] font-extrabold text-neutral-700 transition hover:border-[#c1272d]/30"
              >
                {t.tabHome}
              </Link>
            </div>
          </div>
        ) : (
          <>
            <div className="flex items-start gap-2.5 rounded-2xl border border-[#006233]/15 bg-[#006233]/[0.05] p-3.5">
              <Info size={16} className="mt-0.5 shrink-0 text-[#006233]" />
              <p className="text-[11.5px] leading-relaxed text-neutral-600">{t.suggestIntro}</p>
            </div>

            <form onSubmit={submit} className="mt-4 space-y-4">
              <div>
                <label className={label} htmlFor="city">
                  {t.fCity}
                </label>
                <select id="city" value={form.cityId} onChange={set('cityId')} className={field}>
                  <option value="">{t.fCityPick}</option>
                  {grouped.map(({ region, cities }) => (
                    <optgroup key={region.id} label={lang === 'fr' ? region.fr : region.ar}>
                      {cities.map((c) => (
                        <option key={c.id} value={c.id}>
                          {cityName(c, lang)}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </div>

              <div>
                <label className={label} htmlFor="name">
                  {t.fName}
                </label>
                <input id="name" value={form.name} onChange={set('name')} placeholder={t.fNameHint} className={field} maxLength={120} />
              </div>

              <div>
                <label className={label} htmlFor="area">
                  {t.fArea}
                </label>
                <input id="area" value={form.area} onChange={set('area')} placeholder={t.fAreaHint} className={field} maxLength={300} />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className={label} htmlFor="hours">
                    {t.fHours} <span className="font-semibold text-neutral-400">({t.optional})</span>
                  </label>
                  <input id="hours" value={form.hours} onChange={set('hours')} placeholder={t.fHoursHint} className={`${field} tabnum`} maxLength={60} dir="ltr" />
                </div>
                <div>
                  <label className={label} htmlFor="maps">
                    {t.fMaps}
                  </label>
                  <input id="maps" value={form.mapsQuery} onChange={set('mapsQuery')} placeholder="https://maps.app.goo.gl/…" className={field} maxLength={400} dir="ltr" />
                  <p className={hint}>{t.fMapsHint}</p>
                </div>
              </div>

              <div>
                <label className={label}>{t.fDestinations}</label>
                <DestinationsEditor lines={lines} onChange={setLines} lang={lang} t={t} />
                <p className={hint}>{t.fDestHint}</p>
              </div>

              <div>
                <label className={label} htmlFor="note">
                  {t.fNote}
                </label>
                <textarea
                  id="note"
                  value={form.note}
                  onChange={set('note')}
                  placeholder={t.fNoteHint}
                  rows={2}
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

              <button
                type="submit"
                disabled={sending}
                className="flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-[#c1272d] text-[13.5px] font-extrabold text-white shadow-lg shadow-[#c1272d]/20 transition active:scale-[0.99] disabled:opacity-60"
              >
                {sending ? (
                  t.sending
                ) : (
                  <>
                    <Send size={16} />
                    {t.submitSuggestion}
                  </>
                )}
              </button>

              <p className="pb-2 text-center text-[11px] leading-relaxed text-neutral-400">{t.footerNote}</p>
            </form>
          </>
        )}
      </div>
    </div>
  )
}
