import type { Metadata } from 'next'
import { Footer } from '@/components/footer'
import { PageTitle } from '@/components/page-title'
import { ParallaxImage } from '@/components/parallax-image'
import { FadeUp, ScrollWords } from '@/components/reveal'
import { aboutContent, capabilities } from '@/lib/site'

export const metadata: Metadata = {
  title: 'About — Dina Fitriani',
  description: aboutContent.metaDescription,
}

const { eyebrow, title, portrait, lead, body, capabilitiesLabel } = aboutContent

export default function AboutPage() {
  return (
    <>
      <main className="relative z-10 bg-background pb-24">
        <PageTitle eyebrow={eyebrow} title={title} />

        <section className="gutter grid items-start gap-16 py-16 tablet:grid-cols-2 tablet:gap-24 tablet:py-28">
          <ParallaxImage
            src={portrait.src}
            alt={portrait.alt}
            position={portrait.position}
            sizes="(min-width: 810px) 75vw, 190vw"
            amount={4}
            priority
            className="aspect-[4/5] w-full"
          />
          <div className="min-w-0">
            <div className="space-y-[1.375em] type-text-36">
              {lead.map((paragraph) => (
                <ScrollWords key={paragraph} text={paragraph} />
              ))}
            </div>
            <FadeUp className="type-lead-18 mt-[1.625em] space-y-[1.625em]">
              {body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </FadeUp>
          </div>
        </section>

        <section className="gutter py-16 tablet:py-28">
          <FadeUp>
            <h2 className="type-label mb-8">{capabilitiesLabel}</h2>
          </FadeUp>
          <ul>
            {capabilities.map((capability, i) => (
              <li key={capability}>
                <FadeUp delay={i * 0.03}>
                  <div className="group border-b py-5 transition-colors duration-500 hover:bg-card tablet:py-7">
                    <span className="type-title-60 block transition-transform duration-500 group-hover:translate-x-4">
                      {capability}
                    </span>
                  </div>
                </FadeUp>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </>
  )
}
