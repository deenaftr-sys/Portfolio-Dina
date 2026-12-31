'use client'

import { useState } from 'react'
import { ParallaxImage } from '@/components/parallax-image'
import { FadeUp, MaskWords } from '@/components/reveal'
import { TransitionLink } from '@/components/transition-link'
import { homeContent } from '@/lib/site'
import { cn } from '@/lib/utils'

export function ProjectList() {
  const [hovered, setHovered] = useState<string | null>(null)
  const { heading, allWork, cards } = homeContent.work

  return (
    <section className="gutter py-20 tablet:py-32">
      <div className="mb-12 flex items-end gap-6 border-b pb-6 tablet:mb-20">
        <h2 className="type-display-84">
          {heading.map((line, i) => (
            <span key={line} className="block">
              <MaskWords text={line} delay={i * 0.15} />{' '}
            </span>
          ))}
        </h2>
        <FadeUp className="hidden tablet:block">
          <TransitionLink href={allWork.href} className="type-body link whitespace-nowrap">
            {allWork.label}
          </TransitionLink>
        </FadeUp>
      </div>

      <ul className="grid gap-x-[24.3px] gap-y-20 tablet:grid-cols-2 desktop:gap-x-9">
        {cards.map((card, i) => (
          <li key={card.title} className={cn(i === 1 && 'tablet:pt-40')}>
            <TransitionLink
              href={card.href}
              onMouseEnter={() => setHovered(card.title)}
              onMouseLeave={() => setHovered(null)}
              className={cn(
                'group block transition-opacity duration-500',
                hovered && hovered !== card.title && 'opacity-40',
              )}
            >
              <ParallaxImage
                src={card.media.src}
                alt={card.media.alt}
                sizes="(min-width: 810px) 50vw, 100vw"
                amount={4}
                className="aspect-[4/5] w-full"
              />
              <h3 className="type-title-48-loose pt-5 transition-transform duration-500 group-hover:translate-x-2">
                {card.title}
              </h3>
              <p className="type-body mt-2 text-muted-foreground">{card.text}</p>
            </TransitionLink>
          </li>
        ))}
      </ul>
    </section>
  )
}
