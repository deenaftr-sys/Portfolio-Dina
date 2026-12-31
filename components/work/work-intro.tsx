import { PageTitle } from '@/components/page-title'
import { FadeUp } from '@/components/reveal'
import { TransitionLink } from '@/components/transition-link'
import { categories, workIntro } from '@/lib/site'

export function WorkIntro() {
  return (
    <PageTitle
      eyebrow={workIntro.eyebrow}
      title={workIntro.heading}
      description={workIntro.text}
      titleClassName="type-display-126 text-balance"
      className="pb-20 tablet:pb-32"
    >
      <FadeUp delay={0.2} className="mt-16 tablet:mt-24">
        <nav aria-label="Work categories">
          <ul className="border-t">
            {categories.map((c) => (
              <li key={c.id} className="border-b">
                <TransitionLink
                  href={`/work#${c.id}`}
                  className="link group flex items-center gap-6 py-7 tablet:gap-12"
                >
                  {/* Phone: large outlined digits, on one line so they read as 01, 02, 03. */}
                  <span className="w-12 shrink-0 text-[14px] tabular-nums text-muted-foreground max-tablet:w-20 max-tablet:whitespace-nowrap max-tablet:text-[64px] max-tablet:font-light max-tablet:leading-[0.85] max-tablet:tracking-[-0.05em] max-tablet:text-transparent max-tablet:[-webkit-text-stroke:1px_var(--muted-foreground)]">
                    {c.number}
                  </span>
                  <span className="text-[24px] font-light leading-[1.15] tracking-[-0.025em] transition-transform duration-500 group-hover:translate-x-3 tablet:text-[40px] desktop:text-[48px]">
                    {c.navLabel}
                  </span>
                </TransitionLink>
              </li>
            ))}
          </ul>
        </nav>
      </FadeUp>
    </PageTitle>
  )
}
