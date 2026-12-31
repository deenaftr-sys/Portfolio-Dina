import { Magnetic } from '@/components/magnetic'
import { FadeUp } from '@/components/reveal'
import { TransitionLink } from '@/components/transition-link'
import type { Project } from '@/lib/site'

export function NextProject({ next }: { next: Project }) {
  return (
    <FadeUp className="gutter flex flex-col items-start gap-3 pt-24 tablet:pt-40">
      <p className="type-label">Next project</p>
      <Magnetic strength={0.15} className="inline-block max-w-full">
        <TransitionLink
          href={`/work/${next.slug}`}
          className="link block text-[40px] font-light leading-none tracking-[-0.025em] tablet:text-[64px] desktop:text-[96px]"
        >
          {next.title}
        </TransitionLink>
      </Magnetic>
    </FadeUp>
  )
}
