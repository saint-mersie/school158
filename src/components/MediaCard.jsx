export default function MediaCard({ src, title, caption, onOpen }) {
  return (
    <button
      type="button"
      className="group w-full overflow-hidden rounded-2xl border border-white/10 bg-white/4 text-left shadow-[var(--shadow-md)] backdrop-blur-md transition-colors hover:bg-white/5"
      onClick={onOpen}
    >
      <div className="relative aspect-[4/3]">
        <img
          src={src}
          alt={title}
          className="absolute inset-0 h-full w-full object-cover opacity-92 transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-black/10 to-black/70 transition-colors duration-500 group-hover:to-black/80 motion-reduce:transition-none" />

        <div className="absolute inset-x-0 bottom-0 p-5">
          <h3 className="text-pretty text-base font-semibold tracking-[-0.01em] text-white">
            {title}
          </h3>
          <p className="mt-1 text-pretty text-sm leading-6 text-white/70">{caption}</p>
        </div>
      </div>
    </button>
  )
}

