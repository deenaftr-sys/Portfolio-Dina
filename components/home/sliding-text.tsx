'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { homeContent } from '@/lib/site'

const words = homeContent.marquee

function Row({ reverse }: { reverse?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const x = useTransform(scrollYProgress, [0, 1], reverse ? ['-30%', '0%'] : ['0%', '-30%'])

  return (
    <div ref={ref} className="overflow-hidden pb-4">
      <motion.div
        style={{ x }}
        className="type-display-132 flex w-max gap-6 whitespace-nowrap py-2 tablet:gap-9 desktop:gap-12"
      >
        {[...words, ...words].map((word, i) => (
          <span key={i}>{word}</span>
        ))}
      </motion.div>
    </div>
  )
}

export function SlidingText() {
  return (
    <section className="overflow-hidden py-16 tablet:py-28">
      <p className="sr-only">{words.join(', ')}</p>
      <div aria-hidden>
        <Row />
        <Row reverse />
      </div>
    </section>
  )
}
