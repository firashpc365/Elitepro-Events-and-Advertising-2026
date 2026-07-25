import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  X, ChevronDown, PartyPopper, TentTree, UtensilsCrossed, ShieldCheck,
  Sparkles, Phone, Mail, MapPin, ArrowUpRight,
} from 'lucide-react'
import { useI18n, type DictKey } from '@/i18n'

const PILLARS: { icon: typeof PartyPopper; label: DictKey }[] = [
  { icon: PartyPopper, label: 'nav.cap1' },
  { icon: TentTree, label: 'nav.cap2' },
  { icon: UtensilsCrossed, label: 'nav.cap3' },
  { icon: ShieldCheck, label: 'nav.cap4' },
  { icon: Sparkles, label: 'nav.cap5' },
]

const MAIN_LINKS: { href: string; label: DictKey; num: string }[] = [
  { href: '#top', label: 'nav.home', num: '01' },
  { href: '#about', label: 'nav.about', num: '02' },
  { href: '#work', label: 'nav.work', num: '03' },
  { href: '#locations', label: 'nav.locations', num: '04' },
  { href: '#contact', label: 'nav.contact', num: '05' },
]

export default function Navbar() {
  const { t, lang, setLang } = useI18n()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [capOpen, setCapOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock page scroll while overlay is open
  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : ''
    return () => { document.documentElement.style.overflow = '' }
  }, [open])

  // Close on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const go = () => setOpen(false)

  const onLight = scrolled && !open

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          onLight ? 'glass border-b border-border py-2' : 'bg-transparent py-4'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 lg:px-8">
          <a href="#top" className="flex items-center gap-3" onClick={go}>
            <img src="/media/logo.png" alt="ElitePro Events & Advertising" className="h-10 w-auto" />
            <div className="hidden leading-tight sm:block">
              <span className={`font-display text-sm font-bold tracking-[0.22em] transition-colors ${onLight ? 'text-foreground' : 'text-white'}`}>ELITEPRO</span>
              <span className={`block text-[10px] font-medium tracking-[0.18em] transition-colors ${onLight ? 'text-muted-foreground' : 'text-white/50'}`}>
                {lang === 'ar' ? 'للفعاليات والإعلان' : 'EVENTS & ADVERTISING'}
              </span>
            </div>
          </a>

          <div className="flex items-center gap-3">
            {/* EN | AR switcher */}
            <div className={`flex items-center rounded-full p-1 text-xs font-semibold ${onLight ? 'glass' : 'glass-dark'}`}>
              <button
                onClick={() => setLang('en')}
                className={`rounded-full px-3 py-1.5 transition-all ${
                  lang === 'en' ? 'bg-[#d4af37] text-black' : onLight ? 'text-muted-foreground hover:text-foreground' : 'text-white/60 hover:text-white'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLang('ar')}
                className={`rounded-full px-3 py-1.5 transition-all ${
                  lang === 'ar' ? 'bg-[#d4af37] text-black' : onLight ? 'text-muted-foreground hover:text-foreground' : 'text-white/60 hover:text-white'
                }`}
              >
                AR
              </button>
            </div>

            {/* Sandwich trigger */}
            <button
              onClick={() => setOpen(true)}
              className={`group flex items-center gap-2.5 rounded-full px-4 py-2.5 transition-all hover:border-[#d4af37]/40 ${onLight ? 'glass text-foreground' : 'glass-dark text-white'}`}
              aria-label={t('nav.menu')}
            >
              <span className={`hidden text-xs font-bold tracking-[0.18em] transition-colors sm:block ${onLight ? 'text-muted-foreground group-hover:text-foreground' : 'text-white/70 group-hover:text-white'}`}>
                {t('nav.menu')}
              </span>
              <span className="flex flex-col items-end gap-[5px]">
                <span className={`h-[2px] w-5 rounded-full transition-all duration-300 group-hover:w-6 group-hover:bg-[#d4af37] ${onLight ? 'bg-foreground' : 'bg-white'}`} />
                <span className="h-[2px] w-6 rounded-full bg-[#d4af37]" />
                <span className={`h-[2px] w-3.5 rounded-full transition-all duration-300 group-hover:w-6 group-hover:bg-[#d4af37] ${onLight ? 'bg-foreground' : 'bg-white'}`} />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* ---- Sandwich overlay ---- */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[80] flex flex-col overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            role="dialog"
            aria-modal="true"
            aria-label={t('nav.menu')}
          >
            {/* Royal gradient backdrop */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse 90% 60% at 80% 0%, rgba(47,107,255,0.22), transparent 55%), linear-gradient(160deg, #0a192f 0%, #002b49 60%, #081222 100%)',
              }}
            />
            <div className="bg-grid-tech absolute inset-0 opacity-40" />

            {/* Overlay top bar */}
            <div className="relative z-10 flex items-center justify-between px-5 py-4 lg:px-10">
              <div className="flex items-center gap-3">
                <img src="/media/logo.png" alt="ElitePro" className="h-10 w-auto" />
                <span className="hidden font-display text-sm font-bold tracking-[0.22em] text-white sm:block">
                  ELITEPRO
                </span>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="glass flex items-center gap-2 rounded-full px-4 py-2.5 text-white transition-all hover:border-[#d4af37]/40 hover:text-[#d4af37]"
                aria-label={t('nav.close')}
              >
                <span className="hidden text-xs font-bold tracking-[0.18em] sm:block">{t('nav.close')}</span>
                <X size={18} />
              </button>
            </div>

            {/* Links grid */}
            <div className="relative z-10 mx-auto grid w-full max-w-6xl flex-1 items-center gap-8 overflow-y-auto px-6 py-6 lg:grid-cols-[1.2fr_1fr] lg:gap-14 lg:px-10">
              {/* Main links */}
              <nav className="flex flex-col gap-1 sm:gap-2">
                {MAIN_LINKS.map((l, i) => (
                  <motion.a
                    key={l.href}
                    href={l.href}
                    onClick={go}
                    className="group flex items-baseline gap-4 py-1.5 sm:py-2"
                    initial={{ opacity: 0, x: lang === 'ar' ? 40 : -40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.45, delay: 0.08 + i * 0.07 }}
                  >
                    <span className="font-display text-xs font-bold text-[#2f6bff] transition-colors group-hover:text-[#d4af37]">
                      {l.num}
                    </span>
                    <span className="link-lux font-display text-3xl font-extrabold text-white transition-transform duration-300 group-hover:translate-x-2 sm:text-4xl lg:text-5xl rtl:group-hover:-translate-x-2">
                      {t(l.label)}
                    </span>
                    <ArrowUpRight
                      size={22}
                      className="ms-auto shrink-0 self-center text-white/20 transition-all duration-300 group-hover:text-[#d4af37] rtl:rotate-180"
                    />
                  </motion.a>
                ))}

                {/* Capabilities accordion */}
                <motion.div
                  initial={{ opacity: 0, x: lang === 'ar' ? 40 : -40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.45, delay: 0.48 }}
                >
                  <button
                    onClick={() => setCapOpen(!capOpen)}
                    className="group flex w-full items-baseline gap-4 py-1.5 text-start sm:py-2"
                    aria-expanded={capOpen}
                  >
                    <span className="font-display text-xs font-bold text-[#2f6bff] transition-colors group-hover:text-[#d4af37]">
                      06
                    </span>
                    <span className="link-lux font-display text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
                      {t('nav.capabilities')}
                    </span>
                    <ChevronDown
                      size={20}
                      className={`ms-auto shrink-0 self-center text-[#d4af37] transition-transform duration-300 ${capOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {capOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35 }}
                        className="overflow-hidden"
                      >
                        <div className="ms-9 mt-2 flex flex-col gap-1 border-s border-[#2f6bff]/30 ps-4 sm:ms-11">
                          {PILLARS.map((p) => (
                            <a
                              key={p.label}
                              href="#capabilities"
                              onClick={go}
                              className="group/item flex items-center gap-2.5 rounded-lg px-2 py-2 text-sm font-semibold text-white/65 transition-all hover:bg-white/5 hover:text-white"
                            >
                              <p.icon size={15} className="shrink-0 text-[#d4af37]" />
                              {t(p.label)}
                            </a>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </nav>

              {/* Side panel: CTA + contact + hubs */}
              <motion.div
                className="flex flex-col gap-6"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <a
                  href="#rfp"
                  onClick={go}
                  className="magnetic-btn group flex items-center justify-between rounded-2xl bg-[#d4af37] px-6 py-5 font-display text-lg font-extrabold text-black transition-all hover:bg-[#f5e6b8]"
                >
                  {t('nav.cta')}
                  <ArrowUpRight size={20} className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 rtl:rotate-180" />
                </a>

                <div className="glass-dark rounded-2xl p-5">
                  <span className="mb-3 block text-[10px] font-bold uppercase tracking-[0.24em] text-[#00e6a1]">
                    {t('footer.contact')}
                  </span>
                  <a href="tel:+966537060245" className="link-lux flex items-center gap-2.5 py-1 text-sm text-white/80">
                    <Phone size={14} className="text-[#d4af37]" />
                    <span dir="ltr">+966 53 706 0245</span>
                  </a>
                  <a href="mailto:firash@eliteproeventsksa.com" className="link-lux flex items-center gap-2.5 py-1 text-sm text-white/80">
                    <Mail size={14} className="text-[#d4af37]" />
                    firash@eliteproeventsksa.com
                  </a>
                </div>

                <div className="glass-dark rounded-2xl p-5">
                  <span className="mb-3 block text-[10px] font-bold uppercase tracking-[0.24em] text-[#00e6a1]">
                    {t('footer.hubs')}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {[t('loc.dammam'), t('loc.riyadh'), t('loc.jeddah'), t('loc.dubai')].map((c) => (
                      <span key={c} className="flex items-center gap-1.5 rounded-full bg-white/6 px-3 py-1.5 text-xs font-semibold text-white/70">
                        <MapPin size={11} className="text-[#2f6bff]" />
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Gold hairline bottom */}
            <div className="relative z-10 h-px bg-gradient-to-r from-transparent via-[#d4af37]/50 to-transparent" />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
