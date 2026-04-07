import Reveal from './Reveal.jsx'

export default function SectionHeader({ title, description }) {
  return (
    <Reveal className="mx-auto max-w-3xl text-center">
      <h2 className="text-balance text-2xl font-semibold tracking-[-0.02em] text-white md:text-3xl">
        {title}
      </h2>
      <p className="mt-4 text-pretty text-sm leading-6 text-white/70 md:text-base md:leading-7">
        {description}
      </p>
    </Reveal>
  )
}

