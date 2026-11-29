import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  BadgeCheck,
  Check,
  Lock,
  Pencil,
  PlusCircle,
  Trash2,
  TriangleAlert,
  X,
} from 'lucide-react'
import PageHeader from '../components/PageHeader'
import StationForm from '../components/StationForm'
import { cityById, cityName } from '../data/cities'
import { TRIP_META, linesOf } from '../data/stations'
import { useStations } from '../hooks/useStations'
import { useAuthUser } from '../hooks/useAuthUser'
import { db } from '../lib/db'
import { useLiveShared } from '../lib/useLive'
import { useLang } from '../i18n'

export default function Admin() {
  const { lang, t } = useLang()
  const { user, isOwner, signIn } = useAuthUser()
  const { stations } = useStations()
  const { data: suggestions } = useLiveShared('station_suggestions', { order: '-createdAt' })

  const [mode, setMode] = useState({ kind: 'list' })
  const [busy, setBusy] = useState('')
  const [error, setError] = useState('')

  const rows = useMemo(() => (Array.isArray(suggestions) ? suggestions : []), [suggestions])
  const pending = useMemo(() => rows.filter((r) => r.status === 'pending'), [rows])

  if (!isOwner) {
    return (
      <div className="h-full overflow-y-auto pb-28 md:pb-10">
        <PageHeader title={t.adminTitle} subtitle={t.adminSub} />
        <div className="mx-auto w-full max-w-md px-4 pt-6">
          <div className="card flex flex-col items-center gap-3 p-7 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#c1272d]/10 text-[#c1272d]">
              <Lock size={24} />
            </span>
            <h2 className="text-[15px] font-extrabold text-neutral-900">{t.adminOnlyTitle}</h2>
            <p className="text-[12.5px] leading-relaxed text-neutral-500">{t.adminOnlyText}</p>
            <button
              type="button"
              onClick={() => signIn()}
              className="mt-1 flex min-h-[46px] w-full items-center justify-center rounded-xl bg-[#c1272d] px-4 text-[12.5px] font-extrabold text-white transition active:scale-[0.98]"
            >
              {user ? t.account : t.adminSignIn}
            </button>
            <Link to="/suggest" className="text-[11.5px] font-bold text-[#006233]">
              {t.joinDirectory}
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const publishSuggestion = async (suggestion) => {
    setBusy(suggestion.id)
    setError('')
    const id = `st-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`
    const city = cityById(suggestion.cityId)
    try {
      await db.batch([
        {
          action: 'insertShared',
          collection: 'stations',
          id,
          visibleTo: 'public',
          data: {
            cityId: suggestion.cityId,
            cityAr: suggestion.cityAr || city?.ar || '',
            cityFr: suggestion.cityFr || city?.fr || '',
            name: suggestion.name || '',
            area: suggestion.area || '',
            hours: suggestion.hours || '',
            mapsQuery: suggestion.mapsQuery || '',
            note: suggestion.note || '',
            lines: Array.isArray(suggestion.lines) ? suggestion.lines : [],
            verified: true,
            publishedAt: new Date().toISOString(),
            sourceSuggestionId: suggestion.id,
          },
        },
        {
          action: 'updateShared',
          collection: 'station_suggestions',
          id: suggestion.id,
          data: { status: 'approved', stationId: id },
        },
      ])
    } catch {
      setError(t.adminError)
    } finally {
      setBusy('')
    }
  }

  const rejectSuggestion = async (suggestion) => {
    setBusy(suggestion.id)
    setError('')
    try {
      await db.updateShared('station_suggestions', suggestion.id, { status: 'rejected' })
    } catch {
      setError(t.adminError)
    } finally {
      setBusy('')
    }
  }

  const removeStation = async (station) => {
    if (!window.confirm(t.adminConfirmDelete)) return
    setBusy(station.id)
    setError('')
    try {
      await db.deleteShared('stations', station.id)
      if (mode.kind === 'edit' && mode.id === station.id) setMode({ kind: 'list' })
    } catch {
      setError(t.adminError)
    } finally {
      setBusy('')
    }
  }

  const editing = mode.kind === 'edit' ? stations.find((s) => s.id === mode.id) : null

  return (
    <div className="h-full overflow-y-auto pb-28 md:pb-10">
      <PageHeader title={t.adminTitle} subtitle={t.adminSub}>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-bold ring-1 ring-white/20 tabnum">
            {stations.length} {t.statStations}
          </span>
          <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-extrabold text-[#c1272d] tabnum">
            {t.adminCountPending(pending.length)}
          </span>
        </div>
      </PageHeader>

      <div className="mx-auto w-full max-w-4xl px-4 pt-4 md:px-8 md:pt-6">
        {error && (
          <div className="mb-3 flex items-start gap-2 rounded-xl border border-[#c1272d]/25 bg-[#c1272d]/[0.06] p-3">
            <TriangleAlert size={15} className="mt-0.5 shrink-0 text-[#c1272d]" />
            <p className="text-[11.5px] font-semibold text-[#a51c25]">{error}</p>
          </div>
        )}

        {mode.kind === 'new' ? (
          <section className="card p-4 md:p-5">
            <div className="mb-3 flex items-center justify-between gap-3">
              <h2 className="text-[14px] font-extrabold text-neutral-900">{t.adminNewStation}</h2>
              <button
                type="button"
                onClick={() => setMode({ kind: 'list' })}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-100 text-neutral-500"
              >
                <X size={15} />
              </button>
            </div>
            <StationForm onSaved={() => setMode({ kind: 'list' })} onCancel={() => setMode({ kind: 'list' })} />
          </section>
        ) : mode.kind === 'edit' && editing ? (
          <section className="card p-4 md:p-5">
            <div className="mb-3 flex items-center justify-between gap-3">
              <h2 className="truncate text-[14px] font-extrabold text-neutral-900">{editing.name}</h2>
              <button
                type="button"
                onClick={() => setMode({ kind: 'list' })}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-neutral-500"
              >
                <X size={15} />
              </button>
            </div>
            <StationForm initial={editing} onSaved={() => setMode({ kind: 'list' })} onCancel={() => setMode({ kind: 'list' })} />
          </section>
        ) : (
          <>
            {/* المقترحات */}
            <section>
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-[13.5px] font-extrabold text-neutral-900">{t.adminPending}</h2>
                <span className="rounded-full bg-[#c1272d]/10 px-2.5 py-0.5 text-[11px] font-extrabold text-[#a51c25] tabnum">
                  {pending.length}
                </span>
              </div>

              {pending.length === 0 ? (
                <p className="mt-2 rounded-xl bg-white p-4 text-center text-[12px] font-semibold text-neutral-400">
                  {t.adminNoPending}
                </p>
              ) : (
                <div className="mt-2 space-y-2.5">
                  {pending.map((suggestion) => {
                    const city = cityById(suggestion.cityId)
                    const lines = linesOf(suggestion)
                    return (
                      <article key={suggestion.id} className="card p-3.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-full bg-[#c1272d]/10 px-2 py-0.5 text-[10.5px] font-extrabold text-[#a51c25]">
                            {t.pendingLabel}
                          </span>
                          <h3 className="text-[14px] font-extrabold text-neutral-900">{suggestion.name}</h3>
                          <span className="text-[11px] font-bold text-neutral-400">
                            · {cityName(city, lang) || suggestion.cityAr}
                          </span>
                        </div>

                        {suggestion.area && (
                          <p className="mt-1 text-[12px] leading-relaxed text-neutral-500">{suggestion.area}</p>
                        )}
                        {suggestion.hours && (
                          <p className="mt-1 text-[11px] font-semibold text-neutral-400 tabnum" dir="ltr">
                            {suggestion.hours}
                          </p>
                        )}
                        {suggestion.mapsQuery && (
                          <p className="mt-1 truncate text-[11px] font-semibold text-[#1d4e89]" dir="ltr">
                            {suggestion.mapsQuery}
                          </p>
                        )}

                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {lines.map((line, i) => (
                            <span
                              key={`${line.to}-${i}`}
                              className={`rounded-full px-2 py-0.5 text-[10.5px] font-extrabold ring-1 ${TRIP_META[line.type].chip}`}
                            >
                              {line.to} · {line.price != null ? `${line.price} ${t.currency}` : t.priceUnknown}
                            </span>
                          ))}
                        </div>

                        {suggestion.note && (
                          <p className="mt-2 rounded-xl bg-neutral-50 px-3 py-2 text-[11px] leading-relaxed text-neutral-500">
                            {suggestion.note}
                          </p>
                        )}

                        {suggestion._createdBy && (
                          <p className="mt-2 truncate text-[10px] font-semibold text-neutral-300" dir="ltr">
                            {t.suggestedBy}: {suggestion._createdBy}
                          </p>
                        )}

                        <div className="mt-3 flex flex-wrap gap-2">
                          <button
                            type="button"
                            disabled={busy === suggestion.id}
                            onClick={() => publishSuggestion(suggestion)}
                            className="flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#006233] px-3.5 text-[12px] font-extrabold text-white transition active:scale-[0.98] disabled:opacity-60"
                          >
                            <Check size={15} />
                            {t.adminApprove}
                          </button>
                          <button
                            type="button"
                            disabled={busy === suggestion.id}
                            onClick={() => rejectSuggestion(suggestion)}
                            className="flex min-h-[40px] items-center gap-1.5 rounded-xl border border-neutral-200 bg-white px-3.5 text-[12px] font-extrabold text-neutral-600 transition disabled:opacity-60"
                          >
                            <X size={15} />
                            {t.adminReject}
                          </button>
                        </div>
                      </article>
                    )
                  })}
                </div>
              )}
            </section>

            {/* المحطات المنشورة */}
            <section className="mt-6">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-[13.5px] font-extrabold text-neutral-900">{t.adminPublished}</h2>
                <button
                  type="button"
                  onClick={() => setMode({ kind: 'new' })}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#006233] px-3 py-1.5 text-[11.5px] font-extrabold text-white transition active:scale-[0.98]"
                >
                  <PlusCircle size={13} />
                  {t.adminNewStation}
                </button>
              </div>

              {stations.length === 0 ? (
                <p className="mt-2 rounded-xl bg-white p-4 text-center text-[12px] font-semibold text-neutral-400">
                  {t.adminNoPublished}
                </p>
              ) : (
                <div className="mt-2 space-y-2">
                  {stations.map((station) => {
                    const city = cityById(station.cityId)
                    const lines = linesOf(station)
                    return (
                      <article key={station.id} className="card-flat flex items-start justify-between gap-3 p-3.5">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <h3 className="truncate text-[13.5px] font-extrabold text-neutral-900">{station.name}</h3>
                            <BadgeCheck size={13} className="shrink-0 text-[#006233]" />
                          </div>
                          <p className="mt-0.5 truncate text-[11px] font-semibold text-neutral-400">
                            {cityName(city, lang)} · {t.countDest(lines.length)}
                          </p>
                        </div>

                        <div className="flex shrink-0 items-center gap-1.5">
                          <Link
                            to={`/station/${station.id}`}
                            className="flex h-9 w-9 items-center justify-center rounded-xl bg-neutral-100 text-neutral-500"
                            aria-label={t.seeInMaps}
                          >
                            <BadgeCheck size={15} />
                          </Link>
                          <button
                            type="button"
                            onClick={() => setMode({ kind: 'edit', id: station.id })}
                            className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1d4e89]/10 text-[#1d4e89]"
                            aria-label={t.adminEdit}
                          >
                            <Pencil size={15} />
                          </button>
                          <button
                            type="button"
                            disabled={busy === station.id}
                            onClick={() => removeStation(station)}
                            className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#c1272d]/10 text-[#c1272d] disabled:opacity-60"
                            aria-label={t.adminDelete}
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </article>
                    )
                  })}
                </div>
              )}
            </section>

            <p className="mt-5 rounded-xl bg-white p-3 text-[11px] leading-relaxed text-neutral-400">
              {t.dataNote}
            </p>
          </>
        )}
      </div>
    </div>
  )
}
