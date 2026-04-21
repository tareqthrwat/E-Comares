import { memo } from 'react'
import Container from './Container'

function StatusMessage({
  children,
  className = '',
  containerClassName = '',
  tone = 'error',
}) {
  const toneClassName =
    tone === 'error'
      ? 'border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-900 dark:bg-rose-950/30 dark:text-rose-200'
      : 'border-zinc-200 bg-white/80 text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900/78 dark:text-zinc-200'

  return (
    <Container className={containerClassName}>
      <div
        className={`rounded-[2rem] border px-6 py-5 text-sm ${toneClassName} ${className}`}
      >
        {children}
      </div>
    </Container>
  )
}

export default memo(StatusMessage)
