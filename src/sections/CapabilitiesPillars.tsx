import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  PartyPopper, TentTree, UtensilsCrossed, ShieldCheck, Sparkles,
  Plus, Minus, Check,
} from 'lucide-react'
import { useI18n, type DictKey } from '@/i18n'

interface Pillar {
  icon: typeof PartyPopper
  title: DictKey
  desc: DictKey
  img: string
  accent: string
  m1v: DictKey; m1l: DictKey; m2v: DictKey; m2l: DictKey
  s1: DictKey; s2: DictKey; s3: DictKey
}

const PILLARS: Pillar[] = [
  {
    icon: PartyPopper, title: 'cap.p1.t', desc: 'cap.p1.d',
    img: '/media/case-ballroom.webp', accent: '#d4af37',
    m1v: 'cap.p1.m1v', m1l: 'cap.p1.m1l', m2v: 'cap.p1.m2v', m2l: 'cap.p1.m2l',
    s1: 'cap.p1.s1', s2: 'cap.p1.s2', s3: 'cap.p1.s3',
  },
  {
    icon: TentTree, title: 'cap.p2.t', desc: 'cap.p2.d',
    img: '/media/booth-render.webp', accent: '#00e6a1',
    m1v: 'cap.p2.m1v', m1l: 'cap.p2.m1l', m2v: 'cap.p2.m2v', m2l: 'cap.p2.m2l',
    s1: 'cap.p2.s1', s2: 'cap.p2.s2', s3: 'cap.p2.s3',
  },
  {
    icon: UtensilsCrossed, title: 'cap.p3.t', desc: 'cap.p3.d',
    img: '/media/catering-poster.jpg', accent: '#d4af37',
    m1v: 'cap.p3.m1v', m1l: 'cap.p3.m1l', m2v: 'cap.p3.m2v', m2l: 'cap.p3.m2l',
    s1: 'cap.p3.s1', s2: 'cap.p3.s2', s3: 'cap.p3.s3',
  },
  {
    icon: ShieldCheck, title: 'cap.p4.t', desc: 'cap.p4.d',
    img: '/media/case-flags.webp', accent: '#00e6a1',
    m1v: 'cap.p4.m1v', m1l: 'cap.p4.m1l', m2v: 'cap.p4.m2v', m2l: 'cap.p4.m2l',
    s1: 'cap.p4.s1', s2: 'cap.p4.s2', s3: 'cap.p4.s3',
  },
  {
    icon: Sparkles, title: 'cap.p5.t', desc: 'cap.p5.d',
    img: '/media/case-graphus-live.webp', accent: '#d4af37',
    m1v: 'cap.p5.m1v', m1l: 'cap.p5.m1l', m2v: 'cap.p5.m2v', m2l: 'cap.p5.m2l',
    s1: 'cap.p5.s1', s2: 'cap.p5.s2', s3: 'cap.p5.s3',
  },
]

export default function CapabilitiesPillars() {
  const { t } = useI18n()
  const [expanded, setExpanded] = useState(0)

  return (
    <section id="capabilities" className="relative scroll-mt-20 py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-5 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="mb-12 max-w-2xl"
        >
          <span className="mb-4 inline-block rounded-full border border-[#0d9668]/35 bg-[#0d9668]/10 px-4 py-1.5 text-[11px] font-bold tracking-[0.24em] text-[var(--emerald-ink)]">
            {t('cap.kicker')}
          </span>
          <h2 className="font-display text-3xl font-extrabold text-foreground sm:text-5xl">{t('cap.title')}</h2>
          <p className="mt-4 text-muted-foreground">{t('cap.sub')}</p>
        </motion.div>

        {/* Expanding cinematic cards */}
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7 }}
          className="flex flex-col gap-3 lg:h-[540px] lg:flex-row lg:gap-3.5"
        >
          {PILLARS.map((p, i) => {
            const isOpen = expanded === i
            return (
              <div
                key={p.title}
                onClick={() => setExpanded(i)}
                onMouseEnter={() => {
                  if (window.matchMedia('(pointer: fine)').matches) setExpanded(i)
                }}
                className={`group relative cursor-pointer overflow-hidden rounded-2xl border transition-all duration-700 ease-[cubic-bezier(0.25,1,0.35,1)] ${
                  isOpen
                    ? 'border-[#d4af37]/40 shadow-[0_24px_60px_-24px_rgba(47,107,255,0.5)] lg:flex-[3.4]'
                    : 'border-white/10 hover:border-white/25 lg:flex-1'
                } min-h-[92px] lg:min-h-0`}
              >
                {/* Cinematic background */}
                <img
                  src={p.img}
                  alt={t(p.title)}
                  loading="lazy"
                  className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ${
                    isOpen ? 'scale-105' : 'scale-100 grayscale-[35%] group-hover:grayscale-0'
                  }`}
                />
                {/* Dark royal gradient overlay */}
                <div
                  className="absolute inset-0 transition-opacity duration-700"
                  style={{
                    background: isOpen
                      ? 'linear-gradient(200deg, rgba(10,25,47,0.25) 0%, rgba(0,43,73,0.72) 55%, rgba(8,18,34,0.96) 100%)'
                      : 'linear-gradient(180deg, rgba(10,25,47,0.55) 0%, rgba(8,18,34,0.92) 100%)',
                  }}
                />

                {/* Collapsed state — icon + (desktop: vertical) title */}
                <div
                  className={`absolute inset-0 flex p-4 transition-opacity duration-500 sm:p-5 ${
                    isOpen ? 'opacity-0' : 'opacity-100'
                  } flex-row items-center gap-3 lg:flex-col lg:items-start lg:justify-between`}
                >
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                    style={{ background: `${p.accent}1f`, color: p.accent }}
                  >
                    <p.icon size={18} />
                  </span>
                  <div className="flex flex-1 items-center justify-between gap-2 lg:w-full lg:flex-1 lg:flex-col lg:items-start lg:justify-end">
                    <h3 className="font-display text-base font-bold leading-snug text-white lg:[writing-mode:vertical-rl] lg:rotate-180 lg:text-lg">
                      {t(p.title)}
                    </h3>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/25 text-white/70 transition-colors group-hover:border-[#d4af37] group-hover:text-[#d4af37] lg:mt-4">
                      <Plus size={15} />
                    </span>
                  </div>
                </div>

                {/* Expanded state */}
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      className="absolute inset-0 flex flex-col justify-end p-5 sm:p-6"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.45, delay: 0.15 }}
                    >
                      <div className="mb-2 flex items-center justify-between">
                        <span
                          className="flex h-10 w-10 items-center justify-center rounded-xl"
                          style={{ background: `${p.accent}26`, color: p.accent }}
                        >
                          <p.icon size={18} />
                        </span>
                        <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#d4af37]/50 text-[#d4af37]">
                          <Minus size={15} />
                        </span>
                      </div>
                      <h3 className="font-display text-xl font-extrabold leading-tight text-white sm:text-2xl">
                        {t(p.title)}
                      </h3>
                      <p className="mt-1.5 max-w-md text-[13px] leading-relaxed text-white/70">{t(p.desc)}</p>

                      {/* Metrics */}
                      <div className="mt-4 grid max-w-md grid-cols-2 gap-2.5">
                        {[
                          { v: t(p.m1v), l: t(p.m1l) },
                          { v: t(p.m2v), l: t(p.m2l) },
                        ].map((m) => (
                          <div key={m.l} className="glass rounded-xl px-3.5 py-2.5">
                            <div className="font-display text-lg font-extrabold" style={{ color: p.accent }}>
                              {m.v}
                            </div>
                            <div className="text-[10px] font-semibold uppercase tracking-wider text-white/55">
                              {m.l}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Scope includes */}
                      <div className="mt-3.5 max-w-md">
                        <span className="mb-1.5 block text-[9px] font-bold uppercase tracking-[0.22em] text-[#2f6bff]">
                          {t('pillar.includes')}
                        </span>
                        <ul className="space-y-1">
                          {[p.s1, p.s2, p.s3].map((s) => (
                            <li key={s} className="flex items-center gap-2 text-[13px] text-white/80">
                              <Check size={13} style={{ color: p.accent }} className="shrink-0" />
                              {t(s)}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Accent base line */}
                <span
                  className="absolute bottom-0 start-0 h-[3px] transition-all duration-700"
                  style={{ background: p.accent, width: isOpen ? '100%' : '0%' }}
                />
              </div>
            )
          })}
        </motion.div>

        {/* Hint */}
        <p className="mt-4 text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground/70">
          {t('pillar.expand')}
        </p>
      </div>
    </section>
  )
}
