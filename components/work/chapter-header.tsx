import { FadeUp, MaskWords } from '@/components/reveal'
import type { Category } from '@/lib/site'
import { cn } from '@/lib/utils'

export function ChapterHeader({
  category,
  className,
}: {
  category: Category
  className?: string
}) {
  return (
    <header className={cn('mb-16 tablet:mb-28', className)}>
      <div className="flex items-end justify-between gap-6 border-b pb-6">
        <span
          aria-hidden
          className="type-number max-tablet:[-webkit-text-stroke-color:var(--muted-foreground)]"
        >
          {category.number}
        </span>
        <p className="type-eyebrow text-right">{category.label}</p>
      </div>

      <div className="mt-10 grid gap-8 tablet:mt-16 tablet:grid-cols-12 tablet:items-center">
        <h2 className="type-display-90 text-balance tablet:col-span-8">
          <MaskWords text={category.title} />
        </h2>
        <FadeUp delay={0.15} className="tablet:col-span-4">
          <p className="type-lead-20">{category.description}</p>
        </FadeUp>
      </div>
    </header>
  )
}
