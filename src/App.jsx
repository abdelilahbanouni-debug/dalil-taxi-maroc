import { HashRouter, NavLink, Route, Routes, useParams } from 'react-router-dom'
import { Building2, PlusCircle, Search as SearchIcon, ShieldCheck } from 'lucide-react'
import { LangProvider, useLang } from './i18n'
import Logo from './components/Logo'
import Home from './pages/Home'
import CityStations from './pages/CityStations'
import StationDetail from './pages/StationDetail'
import Search from './pages/Search'
import Suggest from './pages/Suggest'
import Admin from './pages/Admin'

function CityRoute() {
  const { cityId } = useParams()
  return <CityStations cityId={cityId} />
}

function StationRoute() {
  const { stationId } = useParams()
  return <StationDetail stationId={stationId} />
}

function navItems(t) {
  return [
    { to: '/', label: t.tabHome, icon: Building2, end: true },
    { to: '/search', label: t.tabSearch, icon: SearchIcon, end: false },
    { to: '/suggest', label: t.tabAdd, icon: PlusCircle, end: false },
    { to: '/admin', label: t.tabAdmin, icon: ShieldCheck, end: false },
  ]
}

function SideNav() {
  const { t } = useLang()
  const items = navItems(t)

  return (
    <aside className="hidden w-60 shrink-0 flex-col border-e border-black/10 bg-white p-4 md:flex">
      <div className="flex items-center gap-2.5 px-1 py-2">
        <Logo size={40} />
        <div className="min-w-0 leading-tight">
          <div className="text-[13px] font-extrabold leading-snug text-neutral-900">{t.appName}</div>
          <div
            dir="auto"
            className="font-latin text-[8.5px] font-semibold uppercase leading-tight tracking-[0.07em] text-neutral-400"
          >
            {t.brandLatin}
          </div>
        </div>
      </div>

      <nav className="mt-5 flex flex-col gap-1.5">
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              `flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-[13px] font-bold transition ${
                isActive
                  ? 'bg-[#c1272d]/10 text-[#c1272d]'
                  : 'text-neutral-500 hover:bg-neutral-50 hover:text-neutral-800'
              }`
            }
          >
            <item.icon size={17} />
            {item.label}
          </NavLink>
        ))}
      </nav>

      <p className="mt-auto rounded-xl bg-neutral-50 p-3 text-[10.5px] leading-relaxed text-neutral-400">
        {t.dataNote}
      </p>
    </aside>
  )
}

function BottomNav() {
  const { t } = useLang()
  const items = navItems(t)

  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-black/10 bg-white/95 pb-[env(safe-area-inset-bottom,0px)] backdrop-blur md:hidden">
      <div className="mx-auto flex w-full max-w-md items-stretch justify-around px-1">
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              `flex min-h-[54px] flex-1 flex-col items-center justify-center gap-0.5 text-[10px] font-extrabold transition ${
                isActive ? 'text-[#c1272d]' : 'text-neutral-400'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <item.icon size={19} strokeWidth={isActive ? 2.6 : 2} />
                {item.label}
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}

function Shell() {
  return (
    <div className="flex h-full w-full overflow-hidden bg-[rgb(var(--color-bg))]">
      <SideNav />
      <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/city/:cityId" element={<CityRoute />} />
          <Route path="/station/:stationId" element={<StationRoute />} />
          <Route path="/search" element={<Search />} />
          <Route path="/suggest" element={<Suggest />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </div>
      <BottomNav />
    </div>
  )
}

export default function App() {
  return (
    <LangProvider>
      <HashRouter>
        <Shell />
      </HashRouter>
    </LangProvider>
  )
}
