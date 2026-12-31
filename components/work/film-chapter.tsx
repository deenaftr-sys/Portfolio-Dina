import { ArrowUpRight } from 'lucide-react'
import { ParallaxImage } from '@/components/parallax-image'
import { TransitionLink } from '@/components/transition-link'
import { ChapterHeader } from '@/components/work/chapter-header'
import { media } from '@/lib/media'
import { getCategory, projectsIn } from '@/lib/site'

export function FilmChapter() {
  const category = getCategory('film')

  return (
    <section
      id={category.id}
      className="gutter bg-ink py-24 tablet:py-40 desktop:py-[92px]"
    >
      <ChapterHeader category={category} />

      <ul className="flex flex-col gap-16">
        {projectsIn('film').map((project) => (
          <li key={project.slug}>
            <TransitionLink
              href={`/work/${project.slug}`}
              className="group relative block [&_img]:transition-transform [&_img]:duration-1000 hover:[&_img]:scale-105"
            >
              <ParallaxImage
                src={media.homeFilms.src}
                alt={media.homeFilms.alt}
                sizes="100vw"
                amount={6}
                className="aspect-[4/3] w-full tablet:aspect-[2.33]"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-5 tablet:p-10">
                <h3 className="type-title-60 min-w-0 flex-1">{project.title}</h3>
                <span
                  aria-hidden
                  className="hidden size-20 shrink-0 rounded-full border bg-ink/40 transition-transform duration-500 group-hover:scale-110 tablet:block"
                />
                <ArrowUpRight aria-hidden className="size-6 shrink-0" />
              </div>
            </TransitionLink>
          </li>
        ))}
      </ul>
    </section>
  )
}
