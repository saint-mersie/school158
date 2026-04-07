import { useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { card } from './motion.js'

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00'
  const s = Math.floor(seconds)
  const m = Math.floor(s / 60)
  const r = s % 60
  return `${m}:${String(r).padStart(2, '0')}`
}

export default function AudioPlayer({ src, title = 'Голос Юрия Гагарина', subtitle, className = '' }) {
  const audioRef = useRef(null)
  const [ready, setReady] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)

  const progress = useMemo(() => {
    if (!duration) return 0
    return Math.min(1, Math.max(0, time / duration))
  }, [time, duration])

  useEffect(() => {
    const a = audioRef.current
    if (!a) return

    a.volume = 0.6

    const onLoaded = () => {
      setDuration(a.duration || 0)
      setReady(true)
    }
    const onTime = () => setTime(a.currentTime || 0)
    const onPlay = () => setPlaying(true)
    const onPause = () => setPlaying(false)
    const onEnded = () => setPlaying(false)

    a.addEventListener('loadedmetadata', onLoaded)
    a.addEventListener('timeupdate', onTime)
    a.addEventListener('play', onPlay)
    a.addEventListener('pause', onPause)
    a.addEventListener('ended', onEnded)

    return () => {
      a.removeEventListener('loadedmetadata', onLoaded)
      a.removeEventListener('timeupdate', onTime)
      a.removeEventListener('play', onPlay)
      a.removeEventListener('pause', onPause)
      a.removeEventListener('ended', onEnded)
    }
  }, [])

  const toggle = async () => {
    const a = audioRef.current
    if (!a) return
    try {
      if (a.paused) await a.play()
      else a.pause()
    } catch {
      // ignore play rejection
    }
  }

  const seek = (value01) => {
    const a = audioRef.current
    if (!a || !duration) return
    a.currentTime = Math.max(0, Math.min(duration, value01 * duration))
  }

  return (
    <motion.section
      variants={card}
      className={[
        'rounded-3xl border border-white/10 bg-white/4 p-5 shadow-[var(--shadow-lg)] backdrop-blur-md md:p-6',
        className,
      ].join(' ')}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-[11px] font-medium tracking-[0.22em] text-white/55">АУДИО</p>
          <h3 className="mt-2 text-pretty text-lg font-semibold tracking-[-0.01em] text-white md:text-xl">
            {title}
          </h3>
          {subtitle ? (
            <p className="mt-2 text-pretty text-sm leading-6 text-white/70">{subtitle}</p>
          ) : null}
        </div>

        <button
          type="button"
          className="focus-ring inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/12 bg-white/6 text-white/90 shadow-[var(--shadow-sm)] transition-colors hover:bg-white/9 hover:text-white motion-reduce:transition-none"
          onClick={toggle}
          aria-label={playing ? 'Пауза' : 'Воспроизвести'}
        >
          <span className="text-[18px] leading-none">{playing ? '❚❚' : '▶'}</span>
        </button>
      </div>

      <div className="mt-5">
        <div className="relative h-2 rounded-full bg-white/10">
          <div
            className="absolute inset-y-0 left-0 rounded-full bg-[linear-gradient(90deg,rgba(120,210,255,0.85),rgba(255,255,255,0.60))]"
            style={{ width: `${progress * 100}%` }}
          />
        </div>

        <input
          type="range"
          min={0}
          max={1000}
          value={Math.round(progress * 1000)}
          onChange={(e) => seek(Number(e.target.value) / 1000)}
          className="mt-3 w-full accent-white/90"
          aria-label="Прогресс воспроизведения"
          disabled={!ready}
        />

        <div className="mt-2 flex items-center justify-between text-[11px] tracking-[0.12em] text-white/55">
          <span>{formatTime(time)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      <audio ref={audioRef} preload="metadata">
        <source src={src} type="audio/ogg" />
      </audio>
    </motion.section>
  )
}

