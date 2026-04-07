import { useCallback, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import SectionHeader from './SectionHeader.jsx'
import Reveal from './Reveal.jsx'
import { card, stagger } from './motion.js'
import AudioPlayer from './AudioPlayer.jsx'
import Lightbox from './Lightbox.jsx'

const visuals = {
  hero: {
    src: '/uzbekistan/gagarin-tashkent-dance.png',
    alt: 'Юрий Гагарин в тюбетейке и с белбогом танцует с жителем Ташкента, послеполётный визит',
    title: 'Танец с ташкентцем',
    caption:
      'Встреча с горожанами: тюбетейка, белбог, уличная хроника визита.',
    meta: 'Ташкент • 1961 • визит Юрия Гагарина',
  },
  supportA: {
    src: '/uzbekistan/gagarin-tashkent-meeting.png',
    alt: 'Юрий Гагарин с букетом среди ташкентцев в тюбетейках, уличная встреча',
    title: 'Встреча с жителями Ташкента',
    caption: 'Аплодисменты и цветы — кадр уличной хроники.',
    meta: 'Ташкент • архивная хроника',
  },
  supportB: {
    src: '/uzbekistan/gagarin-tashkent-uniform.png',
    alt: 'Юрий Гагарин в форме с наградами и в узбекской тюбетейке',
    title: 'Форма и тюбетейка',
    caption: 'Награды и традиционная тюбетейка — знак уважения к республике.',
    meta: 'Узбекская ССР • послеполётные визиты',
  },
}

const panelSurface =
  'rounded-3xl border border-white/10 bg-white/4 shadow-[var(--shadow-lg)] backdrop-blur-md'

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
        'group relative flex h-full min-h-0 flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-[var(--shadow-lg)] backdrop-blur-md',
        'transition-colors hover:bg-white/6 motion-reduce:transition-none',
        className,
      ].join(' ')}
    >
      <button
        type="button"
        className="focus-ring flex h-full min-h-0 w-full flex-col text-left"
        onClick={onOpen}
        aria-label={`Открыть фото: ${title}`}
      >
        <div className={['relative min-h-0 w-full shrink-0', aspect].join(' ')}>
          <img
            src={src}
            alt={alt}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04] motion-reduce:transition-none"
          />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_70%_at_50%_0%,rgba(120,210,255,0.10)_0%,rgba(0,0,0,0)_62%)]" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/75 via-black/25 to-transparent sm:h-28" />
          <figcaption className="absolute inset-x-0 bottom-0 p-4 md:p-5">
            <p className="text-[11px] font-medium tracking-[0.2em] text-white/80">{meta}</p>
            <p className="mt-1.5 text-sm font-semibold leading-snug text-white">{title}</p>
            <p className="mt-1 text-xs leading-5 text-white/70 sm:text-sm sm:leading-6">{caption}</p>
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
          description="Послеполётный визит в Ташкент: архивные кадры встреч и национального костюма рядом с образом космонавта."
        />

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-8">
          {/* Левая колонка: плотная справка по высоте контента (без растягивания на весь ряд) */}
          <div className="w-full lg:col-span-4">
            <Reveal className="block w-full">
              <div className={[panelSurface, 'p-5 md:p-6'].join(' ')}>
                <p className="text-[11px] font-medium tracking-[0.25em] text-white/55">АРХИВ</p>
                <h3 className="mt-2.5 text-balance text-xl font-semibold tracking-[-0.02em] text-white md:text-2xl">
                  Ташкент в орбите большой истории
                </h3>
                <p className="mt-3 text-pretty text-sm leading-relaxed text-white/72">
                  Вскоре после полёта Гагарин посетил Узбекистан: Ташкент встретил первого космонавта
                  митингами и улицей — космос стал разговором здесь, а не только в новостях.
                </p>
                <p className="mt-3 text-pretty text-sm leading-relaxed text-white/65">
                  Снимки справа — <span className="text-white/78">архив визита</span> с тюбетейкой и
                  встречами; часть кадров — «Ташкент Ретроспектива».
                </p>

                <div className="mt-5">
                  <p className="text-[10px] font-semibold tracking-[0.22em] text-white/52">ФАКТЫ</p>
                  <ul className="mt-2.5 space-y-2.5 border-l border-white/15 pl-3.5">
                    <li className="text-xs leading-snug text-white/68 sm:text-sm">
                      <span className="font-medium text-white/78">12 апреля 1961</span> — полёт
                      «Восток-1», первый человек в космосе.
                    </li>
                    <li className="text-xs leading-snug text-white/68 sm:text-sm">
                      <span className="font-medium text-white/78">1961 год</span> — послеполётные
                      поездки по СССР и союзным республикам, в том числе в Среднюю Азию.
                    </li>
                    <li className="text-xs leading-snug text-white/68 sm:text-sm">
                      <span className="font-medium text-white/78">Ташкент</span> — митинги, приём у
                      горожан, кадры с национальным костюмом в хронике визита.
                    </li>
                  </ul>
                </div>

                <div className="mt-5 grid gap-3">
                  <div className="rounded-2xl border border-white/10 bg-white/4 p-3.5">
                    <p className="text-[10px] font-semibold tracking-[0.22em] text-white/58">
                      СМЫСЛ ВИЗИТА
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-white/70 sm:text-sm">
                      Живой контакт эпохи космического рывка с жителями республики.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/4 p-3.5">
                    <p className="text-[10px] font-semibold tracking-[0.22em] text-white/58">
                      ЭФФЕКТ
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-white/70 sm:text-sm">
                      Усиление интереса к науке, технике и инженерным специальностям.
                    </p>
                  </div>
                </div>

                <p className="mt-5 border-t border-white/10 pt-4 text-[10px] font-medium tracking-[0.18em] text-white/48 sm:text-[11px] sm:tracking-[0.2em]">
                  Ташкент, 1961 • архив • «Ташкент Ретроспектива»
                </p>
              </div>
            </Reveal>
          </div>

          {/* Правая колонка: герой → две карточки → аудио */}
          <motion.div
            className="flex min-h-0 flex-col gap-4 lg:col-span-8"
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

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:items-stretch">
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

            <div className="w-full shrink-0">
              <AudioPlayer
                className="w-full"
                src="/audio/gagarin-poyekhali.ogg"
                title="Голос Юрия Гагарина"
                subtitle="Фрагмент «Поехали!» — звуковой маркер старта космической эры."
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
          label="Юрий Гагарин в Ташкенте — архивные фотографии"
        />
      </div>
    </section>
  )
}
