import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { FadeUp } from '@/components/reveal'
import { TransitionLink } from '@/components/transition-link'
import { ChapterHeader } from '@/components/work/chapter-header'
import { experiences, getCategory, getProject } from '@/lib/site'

/** Framer crops the LACTOGROW thumbnail toward the top. */
const thumbnailPosition: Record<string, string> = { lactogrow: '49.1% 15.1%' }

export function ProfessionalChapter() {
  const category = getCategory('professional')

  return (
    <section id={category.id} className="gutter bg-background py-24 tablet:py-40">
      <ChapterHeader category={category} />

      <div className="flex flex-col gap-20 tablet:gap-32">
        {experiences.map((exp) => (
          <article
            key={exp.id}
            className="grid gap-y-10 border-t pt-8 tablet:grid-cols-12 tablet:gap-x-[24.3px] desktop:gap-x-9"
          >
            <FadeUp className="min-w-0 tablet:sticky tablet:top-28 tablet:col-span-4 tablet:self-start">
              <h3 className="type-title-60 tablet:text-[40px] desktop:text-[60px]">{exp.company}</h3>
              <p className="type-body-18 mt-4">{exp.role}</p>
              <p className="type-body text-muted-foreground">{exp.period}</p>

              <p className="type-label mb-3 mt-10">{exp.involvingLabel}</p>
              <ul className="flex flex-wrap gap-2">
                {exp.involving.map((item) => (
                  <li key={item} className="type-body rounded-full border px-4 py-1.5 text-[14px]">
                    {item}
                  </li>
                ))}
              </ul>
            </FadeUp>

            <ul className="min-w-0 tablet:col-span-8">
              {exp.projectSlugs.map((slug, i) => {
                const project = getProject(slug)
                if (!project?.listing) return null
                const { media, meta, summary } = project.listing
                return (
                  <li key={slug} className="border-b">
                    <FadeUp delay={i * 0.05}>
                      <TransitionLink
                        href={`/work/${project.slug}`}
                        className="group flex items-center gap-4 py-8 desktop:gap-6"
                      >
                        <span className="relative aspect-[4/3] w-28 shrink-0 overflow-hidden bg-muted tablet:w-40 desktop:w-56">
                          <Image
                            src={media.src}
                            alt={media.alt}
                            fill
                            sizes="(min-width: 1200px) 14rem, 10rem"
                            className="object-cover transition-transform duration-700 group-hover:scale-110"
                            style={{ objectPosition: thumbnailPosition[slug] }}
                          />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="type-title-48 block transition-transform duration-500 group-hover:translate-x-2 desktop:leading-[1.5]">
                            {project.title}
                          </span>
                          <span className="type-body mt-2 block text-muted-foreground">{meta}</span>
                          <span className="type-small mt-3 hidden tablet:block">{summary}</span>
                        </span>
                        <ArrowUpRight
                          aria-hidden
                          className="hidden size-6 shrink-0 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent tablet:block"
                        />
                      </TransitionLink>
                    </FadeUp>
                  </li>
                )
              })}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
