import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Info, MapPin, PlusCircle, Search, ShieldCheck } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import { CITIES, REGIONS, cityName, regionName } from '../data/cities'
import { countsByCity, destinationsCount } from '../data/stations'
import { useStations } from '../hooks/useStations'
import { useLang } from '../i18n'

const ACCENT_BAR = {
  'casablanca-settat': 'from-[#c1272d] to-[#8d141c]',
  'rabat-sale-kenitra': 'from-[#006233] to-[#004a26]',
  'marrakech-safi': 'from-[#c1272d] to-[#e0872a]',
  'fes-meknes': 'from-[#1d4e89] to-[#12345c]',
  'tanger-tetouan-alhoceima': 'from-[#1d4e89] to-[#006233]',
  'souss-massa': 'from-[#0f7a6c] to-[#0a4d44]',
  oriental: 'from-[#8d141c] to-[#c1272d]',
  'beni-mellal-khenifra': 'from-[#006233] to-[#7a8f2a]',
  'draa-tafilalet': 'from-[#b06a1a] to-[#7a4410]',
  'laayoune-sakia-elhamra': 'from-[#8a5a2b] to-[#5c3a19]',
  'dakhla-oued-eddahab': 'from-[#1d4e89] to-[#0d2b4a]',
  'guelmim-oued-noun': 'from-[#7a5c2e] to-[#4a3619]',
}

export default function Home() {
  const { lang, t } = useLang()
  const navigate = useNavigate()
  const [q, setQ] = useState('')
  const [region, setRegion] = useState('all')
  const { stations } = useStations()

  const counts = useMemo(() => countsByCity(stations), [stations])
  const Arrow = lang === 'ar' ? ArrowLeft : ArrowRight

  const cities = useMemo(() => {
    const list = region === 'all' ? CITIES : CITIES.filter((c) => c.region === region)
    return [...list].sort((a, b) => {
      const aCount = counts.get(a.id)?.stations || 0
      const bCount = counts.get(b.id)?.stations || 0
      if (aCount !== bCount) return bCount - aCount
      if (!!a.major !== !!b.major) return a.major ? -1 : 1
      return cityName(a, lang).localeCompare(cityName(b, lang), 'ar')
    })
  }, [region, counts, lang])

  const submit = (e) => {
    e.preventDefault()
    if (q.trim().length >= 2) navigate(`/search?q=${encodeURIComponent(q.trim())}`)
  }

  const isEmpty = stations.length === 0

  return (
    <div className="h-full overflow-y-auto pb-28 md:pb-10">
      <PageHeader title={t.appName}>
        <div className="mt-3.5">
          <h2 className="text-[20px] font-black leading-snug md:text-[25px]">{t.heroTitle}</h2>
          <p className="mt-1 max-w-xl text-[12px] leading-relaxed text-white/75">{t.appSub}</p>

          <form onSubmit={submit} className="mt-3.5 flex items-center gap-2 rounded-2xl bg-white p-1.5 shadow-lg shadow-black/20">
            <div className="flex flex-1 items-center gap-2 ps-2">
              <Search size={17} className="shrink-0 text-neutral-400" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="w-full min-w-0 bg-transparent py-2 text-[13.5px] font-semibold text-neutral-900 placeholder:text-neutral-400"
                inputMode="search"
              />
            </div>
            <button
              type="submit"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#c1272d] text-white transition active:scale-95"
              aria-label={t.tabSearch}
            >
              <Arrow size={18} />
            </button>
          </form>

          <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] font-bold text-white/80">
            <span className="rounded-full bg-white/15 px-2.5 py-1 tabnum ring-1 ring-white/20">
              {CITIES.length} {t.statCities}
            </span>
            <span className="rounded-full bg-white/15 px-2.5 py-1 tabnum ring-1 ring-white/20">
              {stations.length} {t.statStations}
            </span>
            <span className="rounded-full bg-white/15 px-2.5 py-1 tabnum ring-1 ring-white/20">
              {destinationsCount(stations)} {t.statDests}
            </span>
          </div>
        </div>
      </PageHeader>

      <div className="mx-auto w-full max-w-6xl px-4 pt-5 md:px-8 md:pt-8">
        {isEmpty && (
          <div className="card mb-5 flex items-start gap-3 border-[#006233]/25 bg-gradient-to-br from-[#006233]/[0.07] to-white p-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#006233] text-white">
              <ShieldCheck size={19} />
            </span>
            <div className="min-w-0">
              <p className="text-[13px] font-extrabold text-neutral-900">{t.noStations}</p>
              <p className="mt-0.5 text-[11.5px] leading-relaxed text-neutral-500">{t.dataNote}</p>
            </div>
          </div>
        )}

        <div className="flex items-baseline justify-between gap-3">
          <h2 className="text-[15px] font-extrabold text-neutral-900 md:text-[17px]">{t.chooseCity}</h2>
          <span className="text-[11px] font-semibold text-neutral-400 tabnum">{t.citiesHint(CITIES.length)}</span>
        </div>

        <div className="no-scrollbar mt-2.5 flex gap-2 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => setRegion('all')}
            className={`shrink-0 rounded-full px-3.5 py-1.5 text-[11.5px] font-extrabold transition ${
              region === 'all'
                ? 'bg-[#c1272d] text-white'
                : 'border border-neutral-200 bg-white text-neutral-600 hover:border-[#c1272d]/30'
            }`}
          >
            {t.allRegions}
          </button>
          {REGIONS.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => setRegion(r.id)}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-[11.5px] font-extrabold transition ${
                region === r.id
                  ? 'bg-[#c1272d] text-white'
                  : 'border border-neutral-200 bg-white text-neutral-600 hover:border-[#c1272d]/30'
              }`}
            >
              {lang === 'fr' ? r.fr : r.ar}
            </button>
          ))}
        </div>

        <div className="stagger mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {cities.map((city) => {
            const stat = counts.get(city.id) || { stations: 0, destinations: 0 }
            return (
              <Link
                key={city.id}
                to={`/city/${city.id}`}
                className="card group relative overflow-hidden p-4 transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-24px_rgba(26,26,26,0.5)]"
              >
                <span className={`absolute inset-y-0 start-0 w-1.5 bg-gradient-to-b ${ACCENT_BAR[city.region] || 'from-[#c1272d] to-[#8d141c]'}`} />
                <div className="flex items-center justify-between gap-3 ps-1.5">
                  <div className="min-w-0">
                    <h3 className="text-[16px] font-extrabold text-neutral-900">{cityName(city, lang)}</h3>
                    <p className="font-latin text-[11px] font-semibold tracking-wide text-neutral-400">
                      {city.fr} · {regionName(city.region, lang)}
                    </p>
                    <div className="mt-2.5 flex flex-wrap items-center gap-1.5 text-[11px] font-bold">
                      {stat.stations > 0 ? (
                        <>
                          <span className="inline-flex items-center gap-1 rounded-full bg-neutral-100 px-2 py-1 text-neutral-600">
                            <MapPin size={12} className="text-[#c1272d]" />
                            {t.countStations(stat.stations)}
                          </span>
                          <span className="rounded-full bg-neutral-100 px-2 py-1 text-neutral-600 tabnum">
                            {t.countDest(stat.destinations)}
                          </span>
                        </>
                      ) : (
                        <span className="rounded-full bg-[#006233]/10 px-2 py-1 text-[#006233]">{t.noStations}</span>
                      )}
                    </div>
                  </div>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-neutral-400 transition group-hover:bg-[#c1272d] group-hover:text-white">
                    <Arrow size={17} />
                  </span>
                </div>
              </Link>
            )
          })}
        </div>

        <Link
          to="/suggest"
          className="group mt-6 flex items-center gap-3.5 rounded-2xl border border-[#006233]/20 bg-gradient-to-br from-[#006233]/[0.07] to-white p-4 transition hover:border-[#006233]/40 hover:shadow-[0_16px_32px_-26px_rgba(0,98,51,0.7)]"
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#006233] text-white shadow-lg shadow-[#006233]/25">
            <PlusCircle size={20} />
          </span>
          <div className="min-w-0 flex-1">
            <h3 className="text-[13.5px] font-extrabold text-neutral-900">{t.suggestTitle}</h3>
            <p className="mt-0.5 text-[11.5px] leading-relaxed text-neutral-500">{t.suggestSub}</p>
          </div>
          <Arrow size={18} className="shrink-0 text-[#006233] transition group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
        </Link>

        <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-[#c1272d]/15 bg-[#c1272d]/[0.04] p-3.5">
          <Info size={16} className="mt-0.5 shrink-0 text-[#c1272d]" />
          <p className="text-[11.5px] leading-relaxed text-neutral-600">{t.footerNote}</p>
        </div>
      </div>
    </div>
  )
}
