'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useApp } from '@/components/app-provider'
import { MaskWords } from '@/components/reveal'
import { homeContent } from '@/lib/site'

const { eyebrow, title, badge, media } = homeContent.hero

export function Hero() {
  const { loaded } = useApp()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const portraitY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const titleX = useTransform(scrollYProgress, [0, 1], ['0%', '-8%'])
  const circleOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0])

  return (
    <section
      ref={ref}
      // Framer: 900px tall. Capped on short screens so the name stays in the first view.
      className="gutter relative flex h-[min(900px,max(100svh,560px))] flex-col justify-between overflow-hidden pb-10 pt-28 tablet:pb-12 tablet:pt-36"
    >
      <MaskWords
        as="p"
        text={eyebrow}
        when={loaded}
        delay={0.6}
        className="relative z-10 max-w-[256px] self-start text-[14px] uppercase leading-normal tracking-[0.18em] text-foreground/85 tablet:max-w-none tablet:text-[16px]"
      />

      <motion.div
        initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
        animate={loaded ? { clipPath: 'inset(0% 0% 0% 0%)' } : {}}
        transition={{ duration: 1.4, ease: [0.76, 0, 0.24, 1], delay: 0.3 }}
        className="absolute inset-0 z-0 overflow-hidden"
      >
        <motion.div style={{ y: portraitY }} className="absolute inset-0">
          <Image
            src={media.src}
            alt={media.alt}
            fill
            priority
            sizes="(min-width: 1350px) 100vw, 1350px"
            className="object-cover"
          />
        </motion.div>
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/25 to-background/90"
        />
      </motion.div>

      <div className="relative z-10 flex items-end justify-between gap-6">
        <motion.h1
          style={{ x: titleX }}
          className="type-hero-name w-max whitespace-nowrap text-[min(58px,14.5vw)] tablet:text-[104px] desktop:text-[160px]"
        >
          <MaskWords text={title} when={loaded} delay={0.7} />
        </motion.h1>

        <motion.div
          style={{ opacity: circleOpacity }}
          className="hidden size-28 shrink-0 tablet:block desktop:mr-16"
          aria-hidden
        >
          <svg viewBox="0 0 100 100" className="animate-spin-slow size-full">
            <defs>
              <path id="circle-text" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
            </defs>
            <text className="fill-foreground text-[10px] tracking-[0.04em]">
              {/* textLength = the circle (2 x pi x 38), so the two halves never overlap. */}
              <textPath href="#circle-text" textLength="238">
                {badge} • {badge} •
              </textPath>
            </text>
          </svg>
        </motion.div>
      </div>
    </section>
  )
}
