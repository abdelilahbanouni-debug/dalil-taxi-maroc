import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Languages, LogIn, UserRound } from 'lucide-react'
import Logo from './Logo'
import { useAuthUser } from '../hooks/useAuthUser'
import { useLang } from '../i18n'

export function LangToggle({ className = '' }) {
  const { lang, toggle } = useLang()
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={lang === 'ar' ? 'Français' : 'العربية'}
      className={`inline-flex h-9 items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 text-[12px] font-extrabold text-white transition hover:bg-white/20 ${className}`}
    >
      <Languages size={14} />
      {lang === 'ar' ? 'FR' : 'ع'}
    </button>
  )
}

function AccountButton() {
  const { user, signIn } = useAuthUser()
  const { t } = useLang()
  const initial = (user?.displayName || user?.email || '').trim().charAt(0).toUpperCase()

  return (
    <button
      type="button"
      onClick={() => signIn()}
      aria-label={user ? t.account : t.signIn}
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10 text-[12px] font-extrabold text-white transition hover:bg-white/20"
    >
      {user ? initial || <UserRound size={15} /> : <LogIn size={15} />}
    </button>
  )
}

/** رأس أحمر: الشعار، العنوان، رجوع، تبديل اللغة وتسجيل الدخول. */
export default function PageHeader({ title, subtitle, back, children }) {
  const { lang, t } = useLang()
  const BackIcon = lang === 'ar' ? ChevronRight : ChevronLeft

  return (
    <header className="hero-mesh relative shrink-0 pt-[env(safe-area-inset-top)] text-white">
      <div className="mx-auto w-full max-w-6xl px-4 pb-4 pt-3 md:px-8">
        <div className="flex items-center gap-3">
          {back ? (
            <Link
              to={back.to}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10 transition hover:bg-white/20"
              aria-label={t.back}
            >
              <BackIcon size={20} />
            </Link>
          ) : (
            <Link to="/" className="shrink-0" aria-label={t.appName}>
              <Logo size={42} />
            </Link>
          )}

          <div className="min-w-0 flex-1">
            <h1
              className={`font-display font-extrabold leading-tight ${
                back ? 'truncate text-[16px] md:text-[19px]' : 'line-clamp-2 text-[13.5px] md:text-[16px]'
              }`}
            >
              {title}
            </h1>
            {back ? (
              subtitle && <p className="truncate text-[11.5px] font-semibold text-white/70">{subtitle}</p>
            ) : subtitle ? (
              <p className="truncate text-[11px] font-semibold text-white/70">{subtitle}</p>
            ) : (
              <p
                dir="auto"
                className="font-latin mt-0.5 text-[9px] leading-tight font-semibold uppercase tracking-[0.08em] text-white/60 md:text-[9.5px]"
              >
                {t.brandLatin}
              </p>
            )}
          </div>

          <LangToggle />
          <AccountButton />
        </div>

        {children}
      </div>
    </header>
  )
}
