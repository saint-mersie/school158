import FadeIn from './FadeIn.jsx'
import MediaCard from './MediaCard.jsx'
import SectionHeader from './SectionHeader.jsx'
import Lightbox from './Lightbox.jsx'
import { useCallback, useMemo, useState } from 'react'

const artifacts = [
  {
    src: 'https://upload.wikimedia.org/wikipedia/commons/6/6d/Gagarin_Capsule.jpg',
    title: 'Спускаемый аппарат «Восток»',
    caption: 'Материальный след миссии: корпус, который прошёл спуск и возвращение.',
  },
  {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Vostok1_descent_module.jpg/960px-Vostok1_descent_module.jpg',
    title: 'Модуль корабля',
    caption: 'Сферическая форма и компоновка — основа устойчивости при спуске.',
  },
  {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/50/Gagarin_suit.jpg/960px-Gagarin_suit.jpg',
    title: 'Скафандр (тренировочный)',
    caption: 'Экспонат безопасности и инженерии: герметизация, связь, защита.',
  },
  {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c9/SK_1_space_suit_%28MMA_2011%29_%281%29.JPG/960px-SK_1_space_suit_%28MMA_2011%29_%281%29.JPG',
    title: 'Скафандр СК‑1 (тип)',
    caption: 'Ранняя пилотируемая эпоха: подвижность, давление, работа по регламенту.',
  },
  {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Vostokpanel.JPG/1280px-Vostokpanel.JPG',
    title: 'Приборная панель',
    caption: 'Шкалы и индикаторы, рассчитанные на читаемость в стрессовых условиях.',
  },
  {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ae/R-7-rocket_on_display_in_Moscow.jpg/960px-R-7-rocket_on_display_in_Moscow.jpg',
    title: 'Ракета‑носитель «Восток»',
    caption: 'Носитель семейства Р‑7: именно эта линия техники вывела человека на орбиту.',
  },
  {
    src: 'https://upload.wikimedia.org/wikipedia/commons/b/b6/Vostok_1_orbit_cs.png',
    title: 'Схема орбиты',
    caption: 'Траектория как документ: один виток, но исторический.',
  },
  {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/RIAN_archive_708414_Front_pages_of_Pravda_newspaper_issues.jpg/960px-RIAN_archive_708414_Front_pages_of_Pravda_newspaper_issues.jpg',
    title: 'Газеты и плакаты',
    caption: 'Архивная печать фиксирует момент, когда событие становится историей.',
  },
  {
    src: '/exhibits/vostok.jpg',
    title: 'Макет корабля',
    caption: 'Музейная реконструкция, которая возвращает масштаб и форму системы.',
  },
]

export default function ArtifactsSection() {
  const items = useMemo(() => artifacts, [])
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
    <section id="artifacts" className="mx-auto max-w-6xl scroll-mt-28 px-4 pb-16 md:pb-20">
      <SectionHeader
        title="Экспонаты миссии «Восток‑1»"
        description="Подборка ключевых объектов, через которые можно увидеть реальную материальную историю первого полёта человека в космос."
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
        label="Экспонаты миссии"
      />
    </section>
  )
}

