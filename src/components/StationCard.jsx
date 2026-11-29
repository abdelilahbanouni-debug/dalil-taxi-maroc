import { Link } from 'react-router-dom'
import { BadgeCheck, ChevronLeft, ChevronRight, Clock, Compass, MapPin } from 'lucide-react'
import { cityName } from '../data/cities'
import { TRIP_META, formatRange, linesOf, mapsUrl, priceRangeOf, typesOf } from '../data/stations'
import { useLang } from '../i18n'

export default function StationCard({ station, city, showCity = false }) {
  const { lang, t } = useLang()
  const lines = linesOf(station)
  const types = typesOf(station)
  const range = formatRange(priceRangeOf(station), t.currency)
  const Arrow = lang === 'ar' ? ChevronLeft : ChevronRight
  const cityLabel = cityName(city, lang)

  return (
    <article className="card flex flex-col p-4 transition duration-200 hover:shadow-[0_18px_34px_-24px_rgba(26,26,26,0.55)]">
      <Link to={`/station/${station.id}`} className="group block min-w-0">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#c1272d]/8 text-[#c1272d] ring-1 ring-[#c1272d]/15">
            <MapPin size={20} strokeWidth={2.2} />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <h3 className="text-[15px] font-bold leading-snug text-neutral-900">{station.name}</h3>
              {station.verified && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#006233]/10 px-1.5 py-0.5 text-[10px] font-extrabold text-[#006233] ring-1 ring-[#006233]/20">
                  <BadgeCheck size={11} strokeWidth={3} />
                  {t.verified}
                </span>
              )}
            </div>

            {station.area && (
              <p className="mt-1 line-clamp-2 text-[12.5px] leading-relaxed text-neutral-500">{station.area}</p>
            )}

            <div className="mt-2 flex flex-wrap items-center gap-1.5">
              {showCity && cityLabel && (
                <span className="rounded-full bg-neutral-100 px-2 py-0.5 text-[10.5px] font-extrabold text-neutral-600">
                  {cityLabel}
                </span>
              )}
              {types.map((type) => (
                <span
                  key={type}
                  className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10.5px] font-extrabold ring-1 ${TRIP_META[type].chip}`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${TRIP_META[type].dot}`} />
                  {lang === 'fr' ? TRIP_META[type].fr : TRIP_META[type].ar}
                </span>
              ))}
              {range && (
                <span className="rounded-full bg-[#c1272d]/10 px-2 py-0.5 text-[10.5px] font-extrabold text-[#a51c25] tabnum">
                  {range}
                </span>
              )}
            </div>
          </div>

          <Arrow size={18} className="mt-2 shrink-0 text-neutral-300 transition group-hover:text-[#c1272d]" />
        </div>

        {/* الوجهات — كل وجهة حتى إلا كانت وحدة */}
        <div className="mt-3 border-t border-dashed border-neutral-200 pt-2.5">
          {lines.length === 0 ? (
            <p className="text-[11.5px] font-semibold text-neutral-400">{t.noDestinations}</p>
          ) : (
            <ul className="space-y-1">
              {lines.map((line, i) => (
                <li key={`${line.to}-${i}`} className="flex items-center justify-between gap-3">
                  <span className="flex min-w-0 items-center gap-1.5">
                    <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${TRIP_META[line.type].dot}`} />
                    <span className="min-w-0">
                      <span className="block truncate text-[12.5px] font-semibold text-neutral-700">{line.to}</span>
                      {line.via && (
                        <span className="block truncate text-[10.5px] font-medium text-neutral-400">
                          {t.viaLabel} {line.via}
                        </span>
                      )}
                    </span>
                  </span>
                  <span
                    className={
                      line.price != null
                        ? 'shrink-0 text-[12.5px] font-extrabold text-neutral-900 tabnum'
                        : 'shrink-0 text-[10.5px] font-bold text-neutral-400'
                    }
                  >
                    {line.price != null ? `${line.price} ${t.currency}` : t.priceUnknown}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </Link>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <a
          href={mapsUrl(station, lang)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#c1272d] px-3 text-[11.5px] font-extrabold text-white transition active:scale-[0.98]"
        >
          <Compass size={14} />
          {t.openMaps}
        </a>
        {station.hours ? (
          <Link
            to={`/station/${station.id}`}
            className="inline-flex min-h-[38px] items-center gap-2 rounded-xl border border-neutral-200 bg-white px-3 text-[11.5px] font-extrabold text-neutral-700 transition hover:border-[#c1272d]/30"
          >
            <span className="inline-flex items-center gap-1 text-neutral-500">
              <Clock size={13} />
            </span>
            <span dir="ltr" className="tabnum">{station.hours}</span>
          </Link>
        ) : (
          <Link
            to={`/station/${station.id}`}
            className="inline-flex min-h-[38px] items-center gap-2 rounded-xl border border-neutral-200 bg-white px-3 text-[11.5px] font-extrabold text-neutral-700 transition hover:border-[#c1272d]/30"
          >
            <Arrow size={13} className="text-neutral-400" />
            {t.detailsShort}
          </Link>
        )}
      </div>
    </article>
  )
}
