import { useEffect, useMemo, useRef } from 'react'

export default function Lightbox({ open, items, index, onClose, onPrev, onNext, label }) {
  const closeBtnRef = useRef(null)
  const current = useMemo(() => items?.[index] ?? null, [items, index])

  useEffect(() => {
    if (!open) return

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose?.()
      if (e.key === 'ArrowLeft') onPrev?.()
      if (e.key === 'ArrowRight') onNext?.()
    }

    window.addEventListener('keydown', onKeyDown)
    closeBtnRef.current?.focus?.()

    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = prevOverflow
    }
  }, [open, onClose, onPrev, onNext])

  if (!open || !current) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={label ?? 'Просмотр изображения'}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose?.()
      }}
    >
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />

      <div className="relative w-full max-w-5xl">
        <div className="relative overflow-hidden rounded-3xl border border-white/12 bg-white/5 shadow-[var(--shadow-xl)] backdrop-blur-md">
          <div className="relative max-h-[72svh] bg-black/20">
            <img
              src={current.src}
              alt={current.title}
              className="h-full w-full max-h-[72svh] object-contain"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="border-t border-white/10 px-5 py-4 md:px-6">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="text-pretty text-base font-semibold tracking-[-0.01em] text-white">
                  {current.title}
                </p>
                <p className="mt-1 text-pretty text-sm leading-6 text-white/70">{current.caption}</p>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                className="focus-ring inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/12 bg-white/5 text-white/80 hover:bg-white/8 hover:text-white"
                onClick={onClose}
                aria-label="Закрыть"
              >
                <span className="text-lg leading-none">×</span>
              </button>
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute inset-y-0 left-0 right-0 flex items-center justify-between px-1 md:px-2">
          <button
            type="button"
            className="pointer-events-auto focus-ring inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/5 text-white/80 hover:bg-white/8 hover:text-white"
            onClick={onPrev}
            aria-label="Предыдущее"
          >
            <span className="text-xl leading-none">‹</span>
          </button>
          <button
            type="button"
            className="pointer-events-auto focus-ring inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/5 text-white/80 hover:bg-white/8 hover:text-white"
            onClick={onNext}
            aria-label="Следующее"
          >
            <span className="text-xl leading-none">›</span>
          </button>
        </div>
      </div>
    </div>
  )
}

