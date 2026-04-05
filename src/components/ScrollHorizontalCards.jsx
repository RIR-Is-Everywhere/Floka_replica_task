function FeedbackCard({ item, layout = 'body' }) {
  const stars = (
    <div className="flex gap-2 text-[0.92rem] text-[#ff8a00]">
      <span>*</span>
      <span>*</span>
      <span>*</span>
      <span>*</span>
      <span>*</span>
    </div>
  )

  if (layout !== 'body') {
    return (
      <article className="rounded-[1.55rem] bg-white px-6 py-4 shadow-[0_8px_20px_rgba(17,17,17,0.03)]">
        <p className="text-[0.8rem] font-semibold tracking-[-0.03em] text-black">{item.name}</p>
        <p className="mt-1 text-[0.88rem] text-black/44">{item.role}</p>
      </article>
    )
  }

  return (
    <article className="group relative overflow-hidden rounded-[1.7rem] border border-black/7 bg-white shadow-[0_16px_42px_rgba(17,17,17,0.05)]">
      <div className="absolute inset-0 z-0 translate-y-[-102%] bg-black transition-transform duration-500 ease-out group-hover:translate-y-0" />
      <div className="relative z-[1] min-h-[16.5rem] bg-white px-6 py-6 transition-colors duration-500 group-hover:bg-transparent">
        {stars}
        <p className="mt-5 max-w-[15ch] text-[0.96rem] leading-[1.65] tracking-[-0.02em] text-black/76 transition-colors duration-500 group-hover:text-white">
          "{item.quote}"
        </p>
      </div>
      <div className="relative z-[1] bg-white px-6 py-5 transition-colors duration-500 group-hover:bg-transparent">
        <p className="text-[0.76rem] font-semibold uppercase tracking-[0.15em] text-black/28 transition-colors duration-500 group-hover:text-white/36">
          Great design solutions
        </p>
      </div>
    </article>
  )
}

function ScrollHorizontalCards({ items = [] }) {
  return (
    <div className="mx-auto max-w-[1220px] px-6 pb-24 sm:px-8 lg:px-10 lg:pb-28">
      <div className="mt-11 grid gap-5 lg:grid-cols-3">
        <div className="grid gap-4 self-start">
          <FeedbackCard item={items[0]} layout="top" />
          <FeedbackCard item={items[0]} layout="body" />
        </div>

        <div className="grid gap-4 self-start pt-3">
          <FeedbackCard item={items[1]} layout="body" />
          <FeedbackCard item={items[1]} layout="bottom" />
        </div>

        <div className="grid gap-4 self-start">
          <FeedbackCard item={items[2]} layout="top" />
          <FeedbackCard item={items[2]} layout="body" />
        </div>
      </div>
    </div>
  )
}

export default ScrollHorizontalCards
