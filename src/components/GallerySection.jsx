import FadeIn from './FadeIn.jsx'
import MediaCard from './MediaCard.jsx'
import SectionHeader from './SectionHeader.jsx'
import Lightbox from './Lightbox.jsx'
import { useCallback, useMemo, useState } from 'react'

const gallery = [
  {
    src: '/exhibits/gagarin.jpg',
    title: 'Портрет Юрия Гагарина',
    caption: 'Официальный образ, ставший визуальным кодом космической эры.',
  },
  {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2b/Yuri_Gagarin_%281961%29.jpg/960px-Yuri_Gagarin_%281961%29.jpg',
    title: 'После полёта',
    caption: 'Пресс‑конференции и поездки 1961 года: момент становится мировой новостью.',
  },
  {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Baikonur_Cosmodrome_Soyuz_launch_pad.jpg/1280px-Baikonur_Cosmodrome_Soyuz_launch_pad.jpg',
    title: 'Байконур: площадка №1',
    caption: 'Инфраструктура старта: процедуры, ритм и точность.',
  },
  {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Baikonur_cosmodrome_at_dawn.jpg/1280px-Baikonur_cosmodrome_at_dawn.jpg',
    title: 'Космодром на рассвете',
    caption: 'Ночь и свет перед вывозом ракеты на старт.',
  },
  {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/Vostok_1_after_landing.jpg/960px-Vostok_1_after_landing.jpg',
    title: 'После посадки',
    caption: 'Следы возвращения: корпус, который прошёл атмосферу.',
  },
  {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/Soyuz_TMA-4_at_the_Gagarin%27s_Start.jpg/960px-Soyuz_TMA-4_at_the_Gagarin%27s_Start.jpg',
    title: '«Гагаринский старт»',
    caption: 'Площадка №1 как часть хроники: место, где начинается полёт.',
  },
  {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/79/Baikonur_Cosmodrome_-_Baikonur-Kosmodrom.jpg/1280px-Baikonur_Cosmodrome_-_Baikonur-Kosmodrom.jpg',
    title: 'Байконур сверху',
    caption: 'Космодром как география события: точка на карте, которая изменила век.',
  },
  {
    src: 'https://upload.wikimedia.org/wikipedia/commons/4/41/Vostok_rocket_drawing.png',
    title: 'Технический чертёж ракеты',
    caption: 'Линии и пропорции: космос начинается с бумаги и расчётов.',
  },
  {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/RIAN_archive_708414_Front_pages_of_Pravda_newspaper_issues.jpg/960px-RIAN_archive_708414_Front_pages_of_Pravda_newspaper_issues.jpg',
    title: 'Газеты и реакция эпохи',
    caption: 'Первые полосы как документ времени: событие становится общим знанием.',
  },
]

export default function GallerySection() {
  const items = useMemo(() => gallery, [])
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
    <section id="gallery" className="mx-auto max-w-6xl scroll-mt-28 px-4 pb-16 md:pb-20">
      <SectionHeader
        title="Галерея миссии"
        description="Кадры, которые передают масштаб эпохи — от подготовки и старта до деталей корабля и следов исторического полёта."
      />

      <FadeIn className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, i) => (
          <MediaCard key={item.title} {...item} onOpen={() => openAt(i)} />
        ))}
      </FadeIn>

      <Lightbox
        open={open}
        items={items}
        index={idx}
        onClose={onClose}
        onPrev={onPrev}
        onNext={onNext}
        label="Галерея миссии"
      />
    </section>
  )
}

