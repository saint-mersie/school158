import FadeIn from './FadeIn.jsx'

const details = [
  { k: 'Дата', v: '12 апреля 1961' },
  { k: 'Длительность', v: '108 минут' },
  { k: 'Орбита', v: '1 виток вокруг Земли' },
  { k: 'Корабль', v: '«Восток‑1»' },
  { k: 'Место запуска', v: 'Байконур, площадка №1' },
  { k: 'Возвращение', v: 'Посадка в Саратовской области' },
]

function DetailCard({ k, v }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/4 px-5 py-4 shadow-[var(--shadow-sm)] backdrop-blur-md">
      <p className="text-[11px] font-medium tracking-[0.22em] text-white/55">{k}</p>
      <p className="mt-2 text-pretty text-sm font-semibold leading-6 text-white/82 md:text-base">
        {v}
      </p>
    </div>
  )
}

export default function MissionDetails() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-14 md:pb-16">
      <FadeIn className="grid gap-4 md:grid-cols-3">
        {details.map((d) => (
          <DetailCard key={d.k} {...d} />
        ))}
      </FadeIn>
    </section>
  )
}

