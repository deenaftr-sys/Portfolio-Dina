import type { Metadata } from 'next'
import { Footer } from '@/components/footer'
import { PageTitle } from '@/components/page-title'
import { FadeUp } from '@/components/reveal'
import { contactContent } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Contact — Dina Fitriani',
  description: 'Get in touch with Dina Fitriani for marketing, brand, and creative projects.',
}

const row =
  'flex flex-col items-start border-b py-12 tablet:flex-row tablet:items-center tablet:justify-between tablet:gap-6'
const value =
  'max-w-full text-[min(28px,7.4vw)] font-light leading-none tracking-[-0.025em] [overflow-wrap:anywhere] tablet:text-[40px] desktop:text-[60px]'

export default function ContactPage() {
  return (
    <>
      <main className="relative z-10 bg-background pb-24">
        <PageTitle eyebrow={contactContent.eyebrow} title={contactContent.title} />

        <section className="gutter py-16 tablet:py-28">
          <ul className="border-t">
            {contactContent.rows.map((item, i) => (
              <li key={item.label}>
                <FadeUp delay={i * 0.05}>
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.href.startsWith('http') ? '_blank' : undefined}
                      rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className={`group link ${row}`}
                    >
                      <span className="type-label">{item.label}</span>
                      <span
                        className={`${value} transition-transform duration-500 group-hover:-translate-x-3`}
                      >
                        {item.value}
                      </span>
                    </a>
                  ) : (
                    <div className={row}>
                      <span className="type-label">{item.label}</span>
                      {/* Same text as the label: hide the repeat from screen readers. */}
                      <span aria-hidden={item.value === item.label} className={value}>
                        {item.value}
                      </span>
                    </div>
                  )}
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
