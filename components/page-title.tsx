'use client'

import { motion } from 'framer-motion'
import { useApp } from '@/components/app-provider'
import { MaskWords } from '@/components/reveal'
import { cn } from '@/lib/utils'

export function PageTitle({
  eyebrow,
  title,
  description,
  className,
  titleClassName = 'type-display-180',
  children,
}: {
  eyebrow: string
  title: string
  description?: string
  className?: string
  /** Replaces the default type preset. */
  titleClassName?: string
  children?: React.ReactNode
}) {
  const { loaded } = useApp()
  const fade = {
    initial: { opacity: 0, y: 40 },
    animate: loaded ? { opacity: 1, y: 0 } : {},
  }
  const ease = [0.76, 0, 0.24, 1] as const

  return (
    <section className={cn('gutter pb-10 pt-[160px] tablet:pb-16 tablet:pt-[224px]', className)}>
      <motion.p {...fade} transition={{ duration: 0.8, ease }} className="type-eyebrow mb-6">
        {eyebrow}
      </motion.p>
      <h1 className={titleClassName}>
        <MaskWords text={title} when={loaded} delay={0.2} />
      </h1>
      {description && (
        <motion.p
          {...fade}
          transition={{ duration: 0.8, ease, delay: 0.5 }}
          className="type-text-24 mt-8 max-w-[672px]"
        >
          {description}
        </motion.p>
      )}
      {children}
    </section>
  )
}
