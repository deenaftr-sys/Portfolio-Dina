import { FadeUp } from '@/components/reveal'
import { TransitionLink } from '@/components/transition-link'
import { ChapterHeader } from '@/components/work/chapter-header'
import { getCategory, projectsIn } from '@/lib/site'

// Static class strings so Tailwind can see them. Extra projects wrap around and reuse these.
const layouts = ['tablet:col-span-5', 'tablet:col-span-6 tablet:pt-40']

export function PersonalChapter() {
  const category = getCategory('personal')

  return (
    <section
      id={category.id}
      className="gutter bg-muted py-24 tablet:py-40 desktop:py-[45px]"
    >
      <ChapterHeader category={category} />

      <ul className="grid gap-y-12 tablet:grid-cols-12 tablet:gap-x-[24.3px] desktop:gap-x-9">
        {projectsIn('personal').map((project, i) => (
          <li key={project.slug} className={`min-w-0 ${layouts[i % layouts.length]}`}>
            <FadeUp delay={i * 0.1}>
              <TransitionLink href={`/work/${project.slug}`} className="link group block pt-4">
                <span className="flex items-center justify-between gap-4">
                  <h3 className="type-title-36 text-inherit transition-transform duration-500 group-hover:translate-x-2">
                    {project.title}
                  </h3>
                  <span aria-hidden className="type-label shrink-0">
                    {category.number}.{i + 1}
                  </span>
                </span>
                <span className="type-body mt-1 block text-muted-foreground">
                  {project.meta.description}
                </span>
              </TransitionLink>
            </FadeUp>
          </li>
        ))}
      </ul>
    </section>
  )
}
