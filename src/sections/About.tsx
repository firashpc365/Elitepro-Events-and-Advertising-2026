import { motion } from 'framer-motion'
import { MapPin } from 'lucide-react'
import { useI18n, type DictKey } from '@/i18n'

export default function About() {
  const { t } = useI18n()

  const hubs: DictKey[] = ['about.foot1', 'about.foot2', 'about.foot3', 'about.foot4']

  return (
    <section id="about" className="relative scroll-mt-20 py-16 sm:py-24 lg:py-28">
      <div className="pointer-events-none absolute -start-32 top-20 h-72 w-72 rounded-full bg-[#00e6a1]/6 blur-[100px]" />
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-5 lg:grid-cols-2 lg:gap-16 lg:px-8">
        {/* Copy */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
        >
          <span className="mb-4 inline-block rounded-full border border-[#d4af37]/40 bg-[#d4af37]/12 px-4 py-1.5 text-[11px] font-bold tracking-[0.24em] text-[var(--gold-ink)]">
            {t('about.kicker')}
          </span>
          <h2 className="font-display text-3xl font-extrabold text-foreground sm:text-5xl">{t('about.title')}</h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">{t('about.p1')}</p>
          <p className="mt-4 leading-relaxed text-muted-foreground">{t('about.p2')}</p>
          <div className="mt-7 flex flex-wrap gap-2.5">
            {hubs.map((h, i) => (
              <span
                key={h}
                className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold ${
                  i === 0
                    ? 'bg-[#d4af37] text-black'
                    : 'border border-border bg-card text-foreground'
                }`}
              >
                <MapPin size={12} />
                {t(h)}
              </span>
            ))}
          </div>

          {/* Mission & Vision */}
          <div className="mt-9 grid gap-4 sm:grid-cols-2">
            <div className="relative overflow-hidden rounded-2xl border border-[#d4af37]/35 bg-[#d4af37]/[0.08] p-5">
              <span className="mb-3 block text-[10px] font-bold tracking-[0.26em] text-[var(--gold-ink)]">
                {t('about.mission.t')}
              </span>
              <p className="text-[13px] leading-relaxed text-muted-foreground">{t('about.mission.d')}</p>
            </div>
            <div className="relative overflow-hidden rounded-2xl border border-[#0d9668]/30 bg-[#0d9668]/[0.07] p-5">
              <span className="mb-3 block text-[10px] font-bold tracking-[0.26em] text-[var(--emerald-ink)]">
                {t('about.vision.t')}
              </span>
              <p className="text-[13px] leading-relaxed text-muted-foreground">{t('about.vision.d')}</p>
            </div>
          </div>
        </motion.div>

        {/* Media collage */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8 }}
          className="relative mx-auto grid w-full max-w-lg grid-cols-2 gap-3 sm:gap-4"
        >
          <img
            src="/media/case-ballroom.webp"
            alt="ElitePro gala production"
            className="col-span-2 aspect-[16/10] w-full rounded-2xl border border-border object-cover object-[center_68%] shadow-lg"
          />
          <img
            src="/media/case-svp-portrait.webp"
            alt="Executive portrait installation"
            className="aspect-[3/4] w-full rounded-2xl border border-border object-cover shadow-lg"
          />
          <img
            src="/media/case-golden-sculpture.webp"
            alt="Golden structural sculpture"
            className="aspect-[3/4] w-full rounded-2xl border border-border object-cover shadow-lg"
          />
          <div className="glass-gold absolute -bottom-4 start-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full px-5 py-2.5">
            <span className="anim-pulse-dot h-2 w-2 rounded-full bg-[#00e6a1]" />
            <span className="text-[10px] font-bold tracking-[0.2em] text-[var(--gold-ink)]">
              {t('loc.dammam')} · {t('loc.riyadh')} · {t('loc.jeddah')} · {t('loc.dubai')}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
