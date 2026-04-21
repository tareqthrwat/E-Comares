import { memo } from 'react'

function SectionTitle({
  eyebrow,
  title,
  description,
  align = 'left',
}) {
  const alignment =
    align === 'center'
      ? 'mx-auto max-w-3xl text-center'
      : 'max-w-3xl text-left'

  return (
    <div className={`${alignment} space-y-4`}>
      {eyebrow ? (
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-zinc-500 dark:text-zinc-400">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="font-serif text-4xl font-semibold tracking-tight text-zinc-950 dark:text-white sm:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="text-balance text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:text-base">
          {description}
        </p>
      ) : null}
    </div>
  )
}

export default memo(SectionTitle)
