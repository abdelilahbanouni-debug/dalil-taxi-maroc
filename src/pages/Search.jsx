import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Compass, MapPin, PlusCircle, Search as SearchIcon, X } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import { cityName, normalizeSearch } from '../data/cities'
import { TRIP_META, mapsUrl, searchStations } from '../data/stations'
import { useStations } from '../hooks/useStations'
import { useLang } from '../i18n'

export default function Search() {
  const { lang, t } = useLang()
  const [params, setParams] = useSearchParams()
  const q = params.get('q') || ''
  const [draft, setDraft] = useState(q)
  const { stations } = useStations()

  const results = useMemo(() => searchStations(stations, q, lang), [stations, q, lang])
  const ready = normalizeSearch(q).length >= 2

  const submit = (e) => {
    e.preventDefault()
    setParams(draft.trim().length >= 2 ? { q: draft.trim() } : {})
  }

  return (
    <div className="h-full overflow-y-auto pb-28 md:pb-10">
      <PageHeader title={t.searchTitle} subtitle={t.appSub}>
        <form onSubmit={submit} className="mt-3.5 flex items-center gap-2 rounded-2xl bg-white p-1.5 shadow-lg shadow-black/20">
          <div className="flex flex-1 items-center gap-2 ps-2">
            <SearchIcon size={17} className="shrink-0 text-neutral-400" />
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full min-w-0 bg-transparent py-2 text-[13.5px] font-semibold text-neutral-900 placeholder:text-neutral-400"
              inputMode="search"
              autoFocus
            />
            {draft && (
              <button
                type="button"
                onClick={() => {
                  setDraft('')
                  setParams({})
                }}
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-neutral-500"
                aria-label="clear"
              >
                <X size={13} />
              </button>
            )}
          </div>
          <button
            type="submit"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#c1272d] text-white transition active:scale-95"
            aria-label={t.tabSearch}
          >
            <SearchIcon size={17} />
          </button>
        </form>
      </PageHeader>

      <div className="mx-auto w-full max-w-6xl px-4 pt-4 md:px-8 md:pt-6">
        {!ready ? (
          <div className="card p-6 text-center">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#006233]/10 text-[#006233]">
              <SearchIcon size={20} />
            </span>
            <p className="mt-3 text-[12.5px] leading-relaxed text-neutral-500">{t.searchIntro}</p>
            <p className="mt-1.5 text-[11.5px] font-semibold text-neutral-400">{t.searchMin}</p>
          </div>
        ) : results.length === 0 ? (
          <div className="card p-6 text-center">
            <p className="text-[13px] font-bold text-neutral-700">{t.noResults}</p>
            <p className="mt-1 text-[11.5px] text-neutral-400" dir="ltr">
              “{q}”
            </p>
            <Link
              to="/suggest"
              className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#006233] px-4 text-[12px] font-extrabold text-white transition active:scale-[0.98]"
            >
              <PlusCircle size={15} />
              {t.joinDirectory}
            </Link>
          </div>
        ) : (
          <>
            <p className="text-[11.5px] font-bold text-neutral-400">
              {t.resultsCount(results.length)} · <span dir="ltr">{q}</span>
            </p>

            <div className="stagger mt-2.5 grid grid-cols-1 items-start gap-2.5 lg:grid-cols-2">
              {results.map(({ station, city, kind, line }, i) => (
                <div key={`${station.id}-${kind}-${i}`} className="card p-3.5">
                  <div className="flex items-start justify-between gap-3">
                    <Link to={`/station/${station.id}`} className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ring-1 ${
                            kind === 'line'
                              ? TRIP_META[line.type].chip
                              : 'bg-[#c1272d]/10 text-[#a51c25] ring-[#c1272d]/20'
                          }`}
                        >
                          {kind === 'line' ? t.resultDestination : t.resultStation}
                        </span>
                        <h3 className="truncate text-[14px] font-extrabold text-neutral-900">
                          {kind === 'line' ? line.to : station.name}
                        </h3>
                      </div>

                      <p className="mt-1 flex items-center gap-1 truncate text-[11.5px] font-semibold text-neutral-500">
                        <MapPin size={12} className="shrink-0 text-[#c1272d]" />
                        {station.name}
                        {city ? ` · ${cityName(city, lang)}` : ''}
                      </p>
                      {station.area && (
                        <p className="mt-0.5 line-clamp-1 text-[11px] font-semibold text-neutral-400">{station.area}</p>
                      )}
                    </Link>

                    <div className="flex shrink-0 flex-col items-end gap-1.5">
                      {kind === 'line' && line.price != null && (
                        <>
                          <div className="text-[15px] font-black leading-none text-[#c1272d] tabnum">{line.price}</div>
                          <div className="text-[10px] font-bold text-neutral-400">{t.currency}</div>
                        </>
                      )}
                      <a
                        href={mapsUrl(station, lang)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#c1272d]/10 text-[#c1272d] transition hover:bg-[#c1272d]/15"
                        aria-label={t.openMaps}
                      >
                        <Compass size={15} />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
