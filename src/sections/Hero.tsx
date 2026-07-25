import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, Images, FileText, Play } from 'lucide-react'
import CountUp from '@/components/CountUp'
import MagneticButton from '@/components/MagneticButton'
import { useI18n } from '@/i18n'

export default function Hero() {
  const { t } = useI18n()
  const sectionRef = useRef<HTMLElement>(null)
  const videoWrapRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [videoSrc, setVideoSrc] = useState<string | null>(null)
  const [needsTap, setNeedsTap] = useState(false)

  // Pick video quality based on viewport width & data-saver preference
  useEffect(() => {
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
    if (saveData) {
      setNeedsTap(true)
      return
    }
    const small = window.matchMedia('(max-width: 640px)').matches
    setVideoSrc(small ? '/media/hero-640.mp4' : '/media/hero-720.mp4')
  }, [])

  // Robust autoplay + play/pause tied to viewport visibility
  useEffect(() => {
    const v = videoRef.current
    if (!v || !videoSrc) return
    v.muted = true
    const tryPlay = () => {
      v.play().catch(() => setNeedsTap(true))
    }
    if (v.readyState >= 2) tryPlay()
    else v.addEventListener('canplay', tryPlay, { once: true })

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          v.play().catch(() => {})
        } else {
          v.pause()
        }
      },
      { threshold: 0.15 }
    )
    if (sectionRef.current) io.observe(sectionRef.current)
    return () => io.disconnect()
  }, [videoSrc])

  // Multi-layer parallax: video (slow), orbs (mid), content (fast)
  const contentRef = useRef<HTMLDivElement>(null)
  const orbARef = useRef<HTMLDivElement>(null)
  const orbBRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const wrap = videoWrapRef.current
    if (!wrap) return
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const sy = window.scrollY
        const y = Math.min(sy * 0.22, 240)
        wrap.style.transform = `translate3d(0, ${y}px, 0)`
        if (contentRef.current) {
          const cy = Math.min(sy * 0.34, 320)
          contentRef.current.style.transform = `translate3d(0, ${cy}px, 0)`
          contentRef.current.style.opacity = String(Math.max(1 - sy / 700, 0))
        }
        if (orbARef.current) orbARef.current.style.transform = `translate3d(0, ${sy * 0.12}px, 0)`
        if (orbBRef.current) orbBRef.current.style.transform = `translate3d(0, ${sy * -0.08}px, 0)`
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  const manualPlay = () => {
    const v = videoRef.current
    if (v && videoSrc) {
      v.play().then(() => setNeedsTap(false)).catch(() => {})
    } else if (!videoSrc) {
      const small = window.matchMedia('(max-width: 640px)').matches
      setVideoSrc(small ? '/media/hero-640.mp4' : '/media/hero-720.mp4')
      setNeedsTap(false)
    }
  }

  return (
    <section ref={sectionRef} id="top" className="relative h-[100svh] min-h-[560px] w-full overflow-hidden">
      {/* Parallax wrapper — oversized to hide parallax edges */}
      <div ref={videoWrapRef} className="absolute inset-0 -bottom-32 will-change-transform">
        {/* Graded poster (instant paint, prevents CLS) */}
        <img
          src="/media/hero-poster.jpg"
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover"
        />
        {videoSrc && (
          <video
            ref={videoRef}
            className="hero-zoom absolute inset-0 h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            disablePictureInPicture
            preload="auto"
            poster="/media/hero-poster.jpg"
            onLoadedData={() => videoRef.current?.play().catch(() => {})}
            src={videoSrc}
          />
        )}
      </div>

      {/* Gradient overlay — royal blue atmosphere */}
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(180deg, rgba(10,25,47,0.35) 0%, rgba(8,18,34,0.88) 100%)' }}
      />
      {/* Parallax atmosphere orbs (subtle) */}
      <div ref={orbARef} className="absolute -start-40 top-1/3 h-96 w-96 rounded-full bg-[#2f6bff]/8 blur-[120px] will-change-transform" />
      <div ref={orbBRef} className="absolute -end-40 top-1/2 h-96 w-96 rounded-full bg-[#d4af37]/6 blur-[120px] will-change-transform" />

      {/* Tap-to-play fallback (low-power mode / data saver / autoplay block) */}
      {needsTap && (
        <button
          onClick={manualPlay}
          className="glass-dark absolute start-1/2 top-1/2 z-20 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full transition-all hover:scale-110 hover:border-[#d4af37]/50"
          aria-label="Play video"
        >
          <Play size={28} className="ms-1 fill-[#d4af37] text-[#d4af37]" />
        </button>
      )}

      {/* Content (parallax layer) */}
      <div ref={contentRef} className="relative z-10 flex h-full flex-col items-center justify-center px-5 text-center will-change-transform">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-6 flex items-center gap-2.5 rounded-full border border-white/10 px-4 py-2 sm:mb-8"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#d4af37]" />
          <span className="text-[10px] font-semibold tracking-[0.22em] text-white/70 sm:text-[11px]">
            {t('hero.badge')}
          </span>
        </motion.div>

        <h1 className="max-w-6xl font-display text-[clamp(1.55rem,6.4vw,4.4rem)] font-extrabold leading-[1.1] tracking-tight text-white">
          {[t('hero.h1a'), t('hero.h1b'), t('hero.h1c')].map((line, i) => (
            <motion.span
              key={line}
              className="block sm:whitespace-nowrap"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15 + i * 0.15 }}
            >
              {i === 1 ? <span className="text-gold-gradient">{line}</span> : line}
            </motion.span>
          ))}
          <motion.span
            className="mt-2 block text-lg font-bold tracking-[0.12em] text-[#00e6a1] text-emerald-glow sm:text-2xl sm:tracking-[0.14em] lg:text-3xl"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            {t('hero.h1d')}
          </motion.span>
        </h1>

        <motion.p
          className="mt-5 max-w-2xl px-2 text-sm font-light text-white/70 sm:mt-6 sm:text-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          {t('hero.sub')}
        </motion.p>

        <motion.div
          className="mt-8 flex w-full flex-col items-center gap-3 px-6 sm:mt-10 sm:w-auto sm:flex-row sm:gap-4 sm:px-0"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <MagneticButton
            href="#rfp"
            className="group flex w-full items-center justify-center gap-2 rounded-full bg-[#d4af37] px-8 py-4 text-sm font-bold text-black hover:bg-[#f5e6b8] sm:w-auto"
          >
            <FileText size={16} />
            {t('hero.cta1')}
          </MagneticButton>
          <MagneticButton
            href="#work"
            className="glass-dark flex w-full items-center justify-center gap-2 rounded-full px-8 py-4 text-sm font-bold text-white hover:border-[#00e6a1]/40 hover:bg-white/10 sm:w-auto"
          >
            <Images size={16} className="text-[#00e6a1]" />
            {t('hero.cta2')}
          </MagneticButton>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        className="absolute bottom-8 start-1/2 z-10 hidden -translate-x-1/2 lg:block"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <ArrowDown size={18} className="text-white/40" />
      </motion.div>
    </section>
  )
}

/** Floating glass metrics strip — sits below the full-screen hero. */
export function HeroMetrics() {
  const { t } = useI18n()
  const metrics = [
    { value: 26, suffix: '+', label: t('hero.metric1') },
    { value: 4, suffix: '', label: t('hero.metric2') },
    { value: 100, suffix: '+', label: t('hero.metric3') },
    { value: 12000, suffix: '+', label: t('hero.metric4') },
  ]
  return (
    <motion.div
      className="relative z-20 -mt-16 px-4 sm:px-5"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 1.2 }}
    >
      <div className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-border rounded-2xl border border-border bg-card shadow-[0_30px_70px_-40px_rgba(19,32,51,0.45)] lg:grid-cols-4">
        {metrics.map((m) => (
          <div key={m.label} className="flex flex-col items-center gap-1 px-2 py-4 sm:px-4 sm:py-5">
            <span className="font-display text-xl font-extrabold sm:text-3xl">
              <CountUp end={m.value} suffix={m.suffix} className="text-gold-gradient" />
            </span>
            <span className="text-center text-[9px] font-semibold uppercase leading-tight tracking-[0.1em] text-muted-foreground sm:text-xs sm:tracking-[0.18em]">
              {m.label}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  )
}
