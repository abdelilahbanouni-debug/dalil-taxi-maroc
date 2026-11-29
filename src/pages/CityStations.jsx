import { Link } from 'react-router-dom'
import { Inbox, PlusCircle, Search } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import StationCard from '../components/StationCard'
import { cityById, cityName, regionName } from '../data/cities'
import { destinationsCount, stationsOfCity } from '../data/stations'
import { useStations } from '../hooks/useStations'
import { useLang } from '../i18n'

export default function CityStations({ cityId }) {
  const { lang, t } = useLang()
  const city = cityById(cityId)
  const { stations, loading } = useStations()

  if (!city) {
    return (
      <div className="flex h-full flex-col">
        <PageHeader title={t.appName} back={{ to: '/' }} />
        <div className="flex flex-1 items-center justify-center p-6 text-center text-[13px] font-semibold text-neutral-500">
          {t.noResults}
        </div>
      </div>
    )
  }

  const cityStations = stationsOfCity(stations, city.id).sort((a, b) => String(a.name).localeCompare(String(b.name), 'ar'))
  const name = cityName(city, lang)

  return (
    <div className="h-full overflow-y-auto pb-28 md:pb-10">
      <PageHeader
        title={name}
        subtitle={`${regionName(city.region, lang)} · ${t.countStations(cityStations.length)}`}
        back={{ to: '/' }}
      >
        <div className="mt-3 flex items-center justify-between gap-3">
          <p className="text-[12px] font-semibold text-white/75">
            {lang === 'fr' ? 'Stations de grand taxi à' : 'محطات الطاكسي الكبير في'} {name}
          </p>
          <Link
            to={`/search?q=${encodeURIComponent(name)}`}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-[11.5px] font-bold text-white transition hover:bg-white/20"
          >
            <Search size={13} />
            {t.tabSearch}
          </Link>
        </div>
      </PageHeader>

      <div className="mx-auto w-full max-w-6xl px-4 pt-4 md:px-8 md:pt-6">
        {loading && cityStations.length === 0 ? (
          <p className="py-10 text-center text-[12.5px] font-semibold text-neutral-400">{t.loading}</p>
        ) : cityStations.length > 0 ? (
          <>
            <div className="flex items-center justify-between gap-3">
              <p className="text-[11.5px] font-bold text-neutral-400">
                {t.countStations(cityStations.length)} · {t.countDest(destinationsCount(cityStations))}
              </p>
              <Link
                to={`/suggest?city=${city.id}`}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#006233]/10 px-3 py-1.5 text-[11.5px] font-extrabold text-[#006233] transition hover:bg-[#006233]/15"
              >
                <PlusCircle size={13} />
                {t.addStationShort}
              </Link>
            </div>

            <div className="stagger mt-2.5 grid grid-cols-1 items-start gap-3 lg:grid-cols-2">
              {cityStations.map((station) => (
                <StationCard key={station.id} station={station} city={city} />
              ))}
            </div>
          </>
        ) : (
          <div className="card flex flex-col items-center gap-3 p-8 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#006233]/10 text-[#006233]">
              <Inbox size={24} />
            </span>
            <h2 className="text-[15px] font-extrabold text-neutral-900">{t.noStations}</h2>
            <p className="max-w-sm text-[12.5px] leading-relaxed text-neutral-500">{t.noStationsHint}</p>
            <Link
              to={`/suggest?city=${city.id}`}
              className="mt-1 inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#006233] px-4 text-[12.5px] font-extrabold text-white shadow-lg shadow-[#006233]/20 transition active:scale-[0.98]"
            >
              <PlusCircle size={16} />
              {t.addStation}
            </Link>
          </div>
        )}

        <p className="mt-5 text-[11px] leading-relaxed text-neutral-400">{t.footerNote}</p>
      </div>
    </div>
  )
}
