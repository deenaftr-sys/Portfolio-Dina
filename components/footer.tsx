'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'
import { MaskWords } from '@/components/reveal'
import { RoundButton } from '@/components/round-button'
import { TransitionLink } from '@/components/transition-link'
import { media } from '@/lib/media'
import {
  footerContent,
  navItems,
  site,
  socials,
  whatsappHref,
  whatsappLabel,
} from '@/lib/site'

const pills = [
  { label: site.email, href: `mailto:${site.email}` },
  { label: whatsappLabel, href: whatsappHref },
  { label: 'LinkedIn', href: site.linkedin },
]

function Column({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="min-w-0">
      <p className="type-label mb-3">{title}</p>
      {children}
    </div>
  )
}

function LinkList({ items }: { items: { label: string; href: string }[] }) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item.label}>
          <TransitionLink href={item.href} className="type-body link">
            {item.label}
          </TransitionLink>
        </li>
      ))}
    </ul>
  )
}

export function Footer({ showCta = true }: { showCta?: boolean }) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  // Rises from below: a negative start would slide the heading under the curve.
  const y = useTransform(scrollYProgress, [0, 1], [80, 0])
  const year = new Date().getFullYear()
  const [firstLine, secondLine] = footerContent.heading

  return (
    <footer ref={ref} className="relative z-0 overflow-hidden bg-ink text-foreground">
      <svg
        aria-hidden
        className="absolute left-0 top-0 z-10 h-[8vw] max-h-24 min-h-12 w-full fill-background"
        viewBox="0 0 100 10"
        preserveAspectRatio="none"
      >
        <path d="M0 0 H100 Q50 20 0 0 Z" />
      </svg>

      <motion.div
        style={{ y }}
        className="gutter mx-auto max-w-[2560px] pb-8 pt-[85.8px] tablet:pt-[113.4px] desktop:pt-[168px]"
      >
        {showCta && (
          <div className="relative border-b pb-16 tablet:pb-24">
            <h2 className="type-footer">
              <span className="flex items-center gap-4 tablet:gap-6">
                <span className="relative size-14 shrink-0 overflow-hidden rounded-full tablet:size-24">
                  <Image
                    src={media.homeHero.src}
                    alt={footerContent.portraitAlt}
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </span>
                <MaskWords text={firstLine} />
              </span>
              <span className="block">
                <MaskWords text={secondLine} delay={0.15} />
              </span>
            </h2>

            <div className="absolute bottom-0 right-5 translate-y-1/2 desktop:right-24">
              <RoundButton {...footerContent.button} />
            </div>
          </div>
        )}

        <ul className="flex flex-wrap items-start gap-3 pt-16 tablet:pt-20">
          {pills.map((p) => (
            <li key={p.href} className="max-w-full">
              <TransitionLink
                href={p.href}
                className="block rounded-full border px-8 py-4 text-base break-words transition-colors duration-300 hover:bg-foreground hover:text-background tablet:text-lg"
              >
                {p.label}
              </TransitionLink>
            </li>
          ))}
        </ul>

        <div className="grid gap-10 pt-24 tablet:grid-cols-4 tablet:pt-32">
          <Column title="Name">
            <p className="type-body">{site.name}</p>
            <p className="type-small">{site.title}</p>
          </Column>
          <Column title="Location">
            <p className="type-body">{site.location}</p>
            <p className="type-small">{year} © Edition</p>
          </Column>
          <Column title="Navigation">
            <LinkList items={navItems} />
          </Column>
          <Column title="Socials">
            <LinkList items={socials} />
          </Column>
        </div>
      </motion.div>
    </footer>
  )
}
