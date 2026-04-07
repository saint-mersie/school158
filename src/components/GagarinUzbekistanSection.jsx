import { useCallback, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import SectionHeader from './SectionHeader.jsx'
import Reveal from './Reveal.jsx'
import { card, stagger } from './motion.js'
import AudioPlayer from './AudioPlayer.jsx'
import Lightbox from './Lightbox.jsx'

const visuals = {
  hero: {
    src: '/uzbekistan/tashkent-archive.jpg',
    alt: 'Ташкент: архивный кадр городской жизни, 1960-е',
    title: 'Ташкент — документ эпохи',
    caption: 'Городская хроника Центральной Азии в объективе времени.',
    meta: 'Ташкент • 1964',
  },
  supportA: {
    src: '/uzbekistan/tashkent-street.jpg',
    alt: 'Ташкент: улица Карла Маркса, начало 1930-х годов',
    title: 'Город до космической эры',
    caption: 'Фон, на котором визит Гагарина стал символом будущего.',
    meta: 'Ташкент • начало 1930-х',
  },
  supportB: {
    src: '/uzbekistan/gagarin-portrait.jpg',
    alt: 'Юрий Гагарин с наградами: парадный портрет',
    title: 'Имя, ставшее ориентиром',
    caption: 'Образ прогресса, который объединял людей и города.',
    meta: 'Юрий Гагарин • 1963',
  },
}

function VisualCard({
  src,
  alt,
  title,
  caption,
  meta,
  className,
  aspect = 'aspect-[4/3]',
  onOpen,
}) {
  return (
    <motion.figure
      variants={card}
      className={[
        'group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-[var(--shadow-lg)] backdrop-blur-md',
        'transition-colors hover:bg-white/6 motion-reduce:transition-none',
        className,
      ].join(' ')}
    >
      <button
        type="button"
        className="focus-ring block w-full text-left"
        onClick={onOpen}
        aria-label={`Открыть фото: ${title}`}
      >
        <div className={['relative', aspect].join(' ')}>
          <img
            src={src}
            alt={alt}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04] motion-reduce:transition-none"
          />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_70%_at_50%_0%,rgba(120,210,255,0.10)_0%,rgba(0,0,0,0)_62%)]" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
          <figcaption className="absolute inset-x-0 bottom-0 p-4 md:p-5">
            <p className="text-[11px] font-medium tracking-[0.2em] text-white/80">{meta}</p>
            <p className="mt-2 text-sm font-semibold leading-6 text-white">{title}</p>
            <p className="mt-1 text-sm leading-6 text-white/72">{caption}</p>
          </figcaption>
        </div>
      </button>
    </motion.figure>
  )
}

export default function GagarinUzbekistanSection() {
  const items = useMemo(
    () => [
      { src: visuals.hero.src, title: visuals.hero.title, caption: visuals.hero.caption },
      { src: visuals.supportA.src, title: visuals.supportA.title, caption: visuals.supportA.caption },
      { src: visuals.supportB.src, title: visuals.supportB.title, caption: visuals.supportB.caption },
    ],
    [],
  )

  const [open, setOpen] = useState(false)
  const [idx, setIdx] = useState(0)

  const openAt = useCallback((i) => {
    setIdx(i)
    setOpen(true)
  }, [])

  const onClose = useCallback(() => setOpen(false), [])
  const onPrev = useCallback(
    () => setIdx((i) => (i - 1 + items.length) % items.length),
    [items.length],
  )
  const onNext = useCallback(() => setIdx((i) => (i + 1) % items.length), [items.length])

  return (
    <section id="uzbekistan" className="relative py-14 md:py-18">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(100%_80%_at_50%_0%,rgba(120,210,255,0.08)_0%,rgba(0,0,0,0)_62%)]" />
        <div className="stars absolute inset-0 opacity-[0.18]" />
      </div>

      <div className="mx-auto max-w-6xl px-4">
        <SectionHeader
          title="Юрий Гагарин в Узбекистане"
          description="Визит первого космонавта в Ташкент и его значение."
        />

        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <Reveal>
              <div className="rounded-3xl border border-white/10 bg-white/4 p-5 shadow-[var(--shadow-lg)] backdrop-blur-md md:p-6">
                <p className="text-[11px] font-medium tracking-[0.25em] text-white/55">АРХИВ</p>
                <h3 className="mt-3 text-balance text-xl font-semibold tracking-[-0.02em] text-white md:text-2xl">
                  Ташкент в орбите большой истории
                </h3>
                <p className="mt-4 text-pretty text-sm leading-7 text-white/72">
                  Юрий Гагарин посетил Узбекистан вскоре после своего исторического полёта. Для
                  Ташкента это был редкий момент, когда город становился частью общесоюзного
                  космического мифа — не абстрактно, а через живые встречи и репортажи.
                </p>
                <p className="mt-4 text-pretty text-sm leading-7 text-white/72">
                  Его приезд собирал тысячи людей и работал как символ прогресса: космос переставал
                  быть далёкой идеей и превращался в разговор о науке, профессиях и будущем — здесь,
                  на улицах и площадях.
                </p>
                <p className="mt-4 text-pretty text-sm leading-7 text-white/72">
                  Этот блок — музейная открытка эпохи: факты, визуальные опоры и короткий фрагмент
                  голоса, который до сих пор звучит как стартовый сигнал новой эры.
                </p>

                <div className="mt-7 grid gap-3">
                  <div className="rounded-2xl border border-white/10 bg-white/4 p-4">
                    <p className="text-[11px] font-semibold tracking-[0.22em] text-white/60">
                      СМЫСЛ ВИЗИТА
                    </p>
                    <p className="mt-2 text-sm leading-6 text-white/70">
                      Живой контакт с эпохой космического рывка — в городе, который слышал эту
                      историю напрямую.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/4 p-4">
                    <p className="text-[11px] font-semibold tracking-[0.22em] text-white/60">
                      ЭФФЕКТ
                    </p>
                    <p className="mt-2 text-sm leading-6 text-white/70">
                      Усиление интереса к науке и инженерии — через образ человека, открывшего путь в
                      космос.
                    </p>
                  </div>
                </div>

                <p className="mt-7 text-[11px] font-medium tracking-[0.2em] text-white/50">
                  Ташкент • 1961 • исторический контекст
                </p>
              </div>
            </Reveal>
          </div>

          <motion.div
            className="lg:col-span-8"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.22 }}
            variants={stagger}
          >
            <VisualCard
              src={visuals.hero.src}
              alt={visuals.hero.alt}
              title={visuals.hero.title}
              caption={visuals.hero.caption}
              meta={visuals.hero.meta}
              aspect="aspect-[16/10]"
              onOpen={() => openAt(0)}
            />

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <VisualCard
                src={visuals.supportA.src}
                alt={visuals.supportA.alt}
                title={visuals.supportA.title}
                caption={visuals.supportA.caption}
                meta={visuals.supportA.meta}
                onOpen={() => openAt(1)}
              />
              <VisualCard
                src={visuals.supportB.src}
                alt={visuals.supportB.alt}
                title={visuals.supportB.title}
                caption={visuals.supportB.caption}
                meta={visuals.supportB.meta}
                onOpen={() => openAt(2)}
              />
            </div>

            <div className="mt-6">
              <AudioPlayer
                className="bg-white/4"
                src="/audio/gagarin-poyekhali.ogg"
                title="Голос Юрия Гагарина"
                subtitle="Короткая запись легендарного «Поехали!», ставшего звуковым символом старта космической эры."
              />
            </div>
          </motion.div>
        </div>

        <Lightbox
          open={open}
          items={items}
          index={idx}
          onClose={onClose}
          onPrev={onPrev}
          onNext={onNext}
          label="Юрий Гагарин в Узбекистане"
        />
      </div>
    </section>
  )
}

