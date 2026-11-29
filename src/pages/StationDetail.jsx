import { Link } from 'react-router-dom'
import { BadgeCheck, Clock, Compass, MapPin, Navigation } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import { cityById, cityName, regionName } from '../data/cities'
import {
  TRIP_META,
  directionsUrl,
  formatRange,
  linesOf,
  mapsQueryOf,
  mapsUrl,
  priceRangeOf,
  publishedAtLabel,
  typesOf,
} from '../data/stations'
import { useStations } from '../hooks/useStations'
import { useLang } from '../i18n'

export default function StationDetail({ stationId }) {
  const { lang, t } = useLang()
  const { stations, loading } = useStations()
  const station = stations.find((s) => s.id === stationId) || null

  if (!station) {
    return (
      <div className="flex h-full flex-col">
        <PageHeader title={t.stationPageTitle} back={{ to: '/' }} />
        <div className="flex flex-1 items-center justify-center p-6 text-center text-[13px] font-semibold text-neutral-500">
          {loading ? t.loading : t.noResults}
        </div>
      </div>
    )
  }

  const city = cityById(station.cityId)
  const lines = linesOf(station)
  const types = typesOf(station)
  const range = formatRange(priceRangeOf(station), t.currency)
  const updated = publishedAtLabel(station.publishedAt || station.createdAt, lang)

  const grouped = types.map((type) => ({ type, lines: lines.filter((l) => l.type === type) }))

  return (
    <div className="h-full overflow-y-auto pb-28 md:pb-10">
      <PageHeader title={station.name} subtitle={cityName(city, lang)} back={{ to: city ? `/city/${city.id}` : '/' }}>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          {station.verified && (
            <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-bold ring-1 ring-white/25">
              <BadgeCheck size={12} strokeWidth={3} />
              {t.verified}
            </span>
          )}
          {station.hours && (
            <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-bold ring-1 ring-white/25 tabnum">
              <Clock size={11} />
              <span dir="ltr">{station.hours}</span>
            </span>
          )}
          {range && (
            <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-extrabold text-[#c1272d] tabnum">{range}</span>
          )}
        </div>
      </PageHeader>

      <div className="mx-auto w-full max-w-6xl px-4 pt-4 md:px-8 md:pt-6">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_1.1fr] lg:items-start">
          {/* الموقع */}
          <section className="card p-4 md:p-5">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#c1272d]/10 text-[#c1272d]">
                <MapPin size={16} />
              </span>
              <h2 className="text-[13.5px] font-extrabold text-neutral-900">{t.location}</h2>
            </div>

            <p className="mt-2.5 text-[13px] leading-relaxed text-neutral-600">
              {station.area || mapsQueryOf(station, lang)}
            </p>
            <p className="mt-1.5 text-[11px] font-semibold leading-relaxed text-neutral-400">{mapsQueryOf(station, lang)}</p>

            <div className="mt-3.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
              <a
                href={mapsUrl(station, lang)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#c1272d] px-3 text-[12.5px] font-extrabold text-white transition active:scale-[0.98]"
              >
                <Compass size={15} />
                {t.openMaps}
              </a>
              <a
                href={directionsUrl(station, lang)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#006233]/25 bg-[#006233]/8 px-3 text-[12.5px] font-extrabold text-[#006233] transition active:scale-[0.98]"
              >
                <Navigation size={15} />
                {t.directions}
              </a>
            </div>

            <div className="mt-3 flex items-center justify-between gap-3 rounded-xl bg-neutral-50 px-3 py-2.5">
              <span className="inline-flex items-center gap-1.5 text-[12px] font-bold text-neutral-500">
                <Clock size={14} className="text-neutral-400" />
                {t.hours}
              </span>
              {station.hours ? (
                <span className="text-[12.5px] font-extrabold text-neutral-800 tabnum" dir="ltr">
                  {station.hours}
                </span>
              ) : (
                <span className={`text-[11px] font-bold ${lang === 'fr' ? 'text-right' : 'text-left'} text-neutral-400`}>
                  {t.hoursUnknown}
                </span>
              )}
            </div>

            {station.note && (
              <p className="mt-3 rounded-xl border border-neutral-200 bg-white px-3 py-2.5 text-[11.5px] leading-relaxed text-neutral-500">
                {station.note}
              </p>
            )}

            {updated && (
              <p className="mt-3 text-[10.5px] font-semibold text-neutral-400">
                {t.lastUpdated}: {updated}
              </p>
            )}
          </section>

          {/* الوجهات */}
          <section>
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-[13.5px] font-extrabold text-neutral-900">{t.destinationsTitle}</h2>
              <span className="text-[11px] font-bold text-neutral-400 tabnum">{t.destinationsAll(lines.length)}</span>
            </div>

            {lines.length === 0 ? (
              <p className="mt-2.5 rounded-xl bg-white p-4 text-center text-[12px] font-semibold text-neutral-400">
                {t.noDestinations}
              </p>
            ) : (
              <div className="mt-2.5 space-y-3">
                {grouped.map(({ type, lines: groupLines }) => (
                  <div key={type}>
                    <div className="mb-1.5 flex items-center gap-1.5">
                      <span className={`h-2 w-2 rounded-full ${TRIP_META[type].dot}`} />
                      <h3 className="text-[11.5px] font-extrabold text-neutral-500">
                        {lang === 'fr' ? TRIP_META[type].fr : TRIP_META[type].ar}
                      </h3>
                      <span className="text-[10.5px] font-bold text-neutral-300 tabnum">({groupLines.length})</span>
                    </div>

                    <div className="stagger space-y-2">
                      {groupLines.map((line, i) => (
                        <div
                          key={`${line.to}-${i}`}
                          className="card-flat flex items-center justify-between gap-3 px-3.5 py-3"
                        >
                          <div className="min-w-0">
                            <h4 className="truncate text-[13.5px] font-extrabold text-neutral-900">{line.to}</h4>
                            <div className="mt-0.5 flex flex-wrap items-center gap-2 text-[11px] font-semibold text-neutral-500">
                              <span className={`rounded-full px-1.5 py-0.5 text-[10px] font-extrabold ring-1 ${TRIP_META[type].chip}`}>
                                {lang === 'fr' ? TRIP_META[type].fr : TRIP_META[type].ar}
                              </span>
                              {line.minutes != null && (
                                <span className="tabnum">
                                  ≈ {line.minutes} {t.minutes}
                                </span>
                              )}
                              {line.via && <span className="truncate text-neutral-400">· {line.via}</span>}
                            </div>
                          </div>
                          <div className="shrink-0 text-end">
                            {line.price != null ? (
                              <>
                                <div className="text-[16px] font-black leading-none text-[#c1272d] tabnum">{line.price}</div>
                                <div className="mt-0.5 text-[10px] font-bold text-neutral-400">{t.pricePerSeat}</div>
                              </>
                            ) : (
                              <div className="text-[10.5px] font-bold text-neutral-400">{t.priceUnknown}</div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        <p className="mt-4 flex items-start gap-2 rounded-2xl border border-[#c1272d]/15 bg-[#c1272d]/[0.04] p-3.5 text-[11.5px] leading-relaxed text-neutral-600">
          {t.stationNotice}
        </p>

        {city && (
          <Link
            to={`/city/${city.id}`}
            className="mt-4 flex items-center justify-between rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-[12.5px] font-extrabold text-neutral-700 transition hover:border-[#c1272d]/30"
          >
            <span className="truncate">
              {t.backToCity} · {cityName(city, lang)}
            </span>
            <span className="text-[#c1272d]">→</span>
          </Link>
        )}

        <p className="mt-2 text-[11px] font-semibold text-neutral-400">{regionName(city?.region, lang)}</p>
      </div>
    </div>
  )
}
