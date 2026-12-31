'use client'

import { useApp } from '@/components/app-provider'
import { FadeUp, MaskWords } from '@/components/reveal'
import { cn } from '@/lib/utils'

/** Page opener. Without a title Framer shows only the eyebrow, so the h1 is visually hidden. */
export function Hero({
  eyebrow,
  title,
  srTitle,
  className,
  titleClassName,
}: {
  eyebrow: string
  title?: string
  srTitle: string
  className?: string
  titleClassName?: string
}) {
  const { loaded } = useApp()

  return (
    <section className={cn('gutter', className)}>
      <FadeUp className="pb-6">
        <p className="type-eyebrow">{eyebrow}</p>
      </FadeUp>
      {title ? (
        <h1 className={cn('type-display-180', titleClassName)}>
          <MaskWords text={title} when={loaded} delay={0.2} />
        </h1>
      ) : (
        <h1 className="sr-only">{srTitle}</h1>
      )}
    </section>
  )
}
