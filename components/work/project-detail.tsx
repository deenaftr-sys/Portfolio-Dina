import { Footer } from '@/components/footer'
import { ParallaxImage } from '@/components/parallax-image'
import { FadeUp } from '@/components/reveal'
import { TransitionLink } from '@/components/transition-link'
import { AutoVideo } from '@/components/work/blocks/auto-video'
import { Hero } from '@/components/work/blocks/hero'
import { RichText } from '@/components/work/blocks/rich-text'
import { NextProject } from '@/components/work/next-project'
import { VideoEmbed } from '@/components/work/video-embed'
import { media } from '@/lib/media'
import { getCategory, getProject, type Block, type Column, type Project } from '@/lib/site'
import { cn } from '@/lib/utils'

type BlockOf<T extends Block['type']> = Extract<Block, { type: T }>

const HALF = '(min-width: 810px) 50vw, 100vw'

function TextColumn({
  column,
  large,
  smallOnPhone,
}: {
  column: Column
  large: boolean
  /** Framer keeps the large text at 24px on phone (LACTOGROW, DANCOW). */
  smallOnPhone: boolean
}) {
  if (column.kind === 'youtube') {
    // The only YouTube column is a vertical Short.
    return (
      <VideoEmbed media={column.media} sizes={HALF} className="aspect-[9/16] max-w-[540px]" />
    )
  }

  return (
    <>
      {column.label && <h2 className="type-label mb-6">{column.label}</h2>}
      {column.kind === 'steps' ? (
        <div className="type-lead-20 space-y-8">
          {column.steps.map((step) => (
            <div key={step.heading}>
              <h3 className="font-medium">{step.heading}</h3>
              <p>{step.body}</p>
            </div>
          ))}
        </div>
      ) : (
        <RichText
          paragraphs={column.paragraphs}
          className={
            large
              ? cn('type-text-36', smallOnPhone && 'max-tablet:text-[24px] max-tablet:font-normal')
              : 'type-lead-20'
          }
        />
      )}
    </>
  )
}

function Split({
  block,
  offsetRight,
  centred,
  smallOnPhone,
  className,
}: {
  smallOnPhone: boolean
  block: BlockOf<'split'>
  /** Framer drops the right column by 96px. */
  offsetRight: boolean
  /** A lone column is centred (colour grading) instead of filling the left half. */
  centred: boolean
  className?: string
}) {
  const single = !block.right && centred
  const video = block.right?.[0]?.kind === 'youtube'

  return (
    <section
      className={cn(
        'gutter flex flex-col gap-12 py-24 tablet:py-40',
        !single && 'tablet:grid tablet:grid-cols-2 tablet:items-start',
        single && 'mx-auto max-w-[1122px]',
        className,
      )}
    >
      {/* Beside a video, the phone order is: first text, video, the rest. */}
      <div className={cn('flex-col gap-12 tablet:flex', video ? 'contents' : 'flex')}>
        {block.left.map((column, i) => (
          <FadeUp key={i} className={cn(video && (i === 0 ? 'order-1' : 'order-3'))}>
            <TextColumn column={column} large smallOnPhone={smallOnPhone} />
          </FadeUp>
        ))}
      </div>
      {block.right && (
        <div
          className={cn(
            'flex flex-col gap-12',
            video && 'order-2',
            offsetRight && !video && 'tablet:pt-24',
          )}
        >
          {block.right.map((column, i) => (
            <FadeUp key={i} delay={0.1}>
              <TextColumn column={column} large={false} smallOnPhone={smallOnPhone} />
            </FadeUp>
          ))}
        </div>
      )}
    </section>
  )
}

function Meta({ items }: BlockOf<'meta'>) {
  return (
    <FadeUp className="border-y">
      <dl className="gutter grid gap-8 py-8 tablet:grid-cols-4">
        {items.map((item) => (
          <div key={item.label}>
            <dt className="type-label mb-2">{item.label}</dt>
            <dd className="type-body">{item.value}</dd>
          </div>
        ))}
      </dl>
    </FadeUp>
  )
}

function Contribution({ title, columns }: BlockOf<'contribution'>) {
  return (
    <section className="gutter">
      <FadeUp className="mb-10 border-b pb-6">
        <h2 className="type-title-60-tight">{title}</h2>
      </FadeUp>
      <div className="grid gap-12 tablet:grid-cols-2 tablet:gap-9">
        {columns.map((column, i) => (
          <FadeUp key={column.title} delay={i * 0.1}>
            <h3 className="type-title-36-tight mb-6">{column.title}</h3>
            <ul className="type-body text-muted-foreground">
              {column.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </FadeUp>
        ))}
      </div>
    </section>
  )
}

/** First title sits beside its blurb on desktop; the rest are stacked and centred. */
function Writings({ items }: BlockOf<'writings'>) {
  return (
    <ul className="gutter flex flex-col gap-12">
      {items.map((item, i) => (
        <li key={item.title}>
          <FadeUp
            className={cn(
              'flex flex-col gap-3',
              i === 0 ? 'desktop:grid desktop:grid-cols-2 desktop:gap-9' : 'tablet:items-center',
            )}
          >
            <h3 className="w-full max-w-[524px] text-[40px] font-light leading-none tracking-[-0.025em] tablet:text-[44px]">
              <TransitionLink href={item.href} className="link">
                {item.title}
              </TransitionLink>
            </h3>
            <p className="type-lead-20 w-full max-w-[399px]">{item.blurb}</p>
          </FadeUp>
        </li>
      ))}
    </ul>
  )
}

function ImageText({ media: image, paragraphs }: BlockOf<'imageText'>) {
  return (
    <section className="flex flex-col gap-8 pt-6 tablet:flex-row tablet:items-start">
      {/* Handwriting: no parallax, so none of it is scaled out of view. */}
      <ParallaxImage
        src={image.src}
        alt={image.alt}
        amount={0}
        sizes="307px"
        className="mx-[var(--gutter)] aspect-[307/326] max-w-[307px] tablet:mx-0 tablet:w-[307px] tablet:shrink-0"
      />
      <FadeUp className="gutter max-w-[900px] tablet:pl-0">
        <RichText paragraphs={paragraphs} className="type-lead-20" />
      </FadeUp>
    </section>
  )
}

/** Box shapes of the pairs and single images, by file. Parallax is 0 where text would be cut. */
function Photo({ block }: { block: BlockOf<'image'> }) {
  const image = block.media

  if (image.src === media.sketches.src || image.src === media.sculpting.src) {
    const sculpting = image.src === media.sculpting.src
    return (
      <ParallaxImage
        src={image.src}
        alt={image.alt}
        amount={sculpting ? 4 : 0}
        className={sculpting ? 'aspect-[4096/1164] w-full' : 'aspect-[4093/964] w-full'}
      />
    )
  }

  const dancow = image.src === media.dancowHero.src
  // Phone: a taller box than the file, cropped to keep the doll and the headline.
  const lactogrow = image.src === media.lactogrowBanner.src
  return (
    <div className="gutter pt-16 tablet:pt-24">
      <ParallaxImage
        src={image.src}
        alt={image.alt}
        priority
        amount={dancow ? 2 : 0}
        position={dancow ? '50% 36%' : lactogrow ? '74% 50%' : 'center'}
        className={cn(
          'w-full',
          dancow ? 'aspect-[4/3]' : 'aspect-[2880/800]',
          lactogrow && 'max-tablet:aspect-[2.2]',
        )}
      />
    </div>
  )
}

function ImagePair({ items }: BlockOf<'images'>) {
  return (
    <div className="gutter grid gap-6 tablet:grid-cols-2 tablet:gap-9">
      {items.map((image) => {
        const film = image.src === media.remnantsAward.src || image.src === media.remnantsBts.src
        return (
          <ParallaxImage
            key={image.src}
            src={image.src}
            alt={image.alt}
            sizes={HALF}
            // Only the behind-the-scenes photo can lose its edges.
            amount={image.src === media.remnantsBts.src ? 7 : 0}
            className={film ? 'aspect-[546/506] w-full' : 'aspect-square w-full'}
          />
        )
      })}
    </div>
  )
}

function renderBlock(block: Block, i: number, project: Project) {
  const film = project.category === 'film'
  const grading = project.slug === 'color-grading-and-visual-direction'
  const previous = project.blocks[i - 1]

  switch (block.type) {
    case 'hero':
      return (
        <Hero
          key={i}
          eyebrow={block.eyebrow}
          title={block.title}
          srTitle={project.title}
          className={
            film
              ? 'pt-40 tablet:pt-56 desktop:pt-48'
              : grading
                ? 'pb-10 pt-40 tablet:pb-16 tablet:pt-56 desktop:pb-0'
                : 'pb-10 pt-40 tablet:pb-16 tablet:pt-56'
          }
          // LACTOGROW is one long word.
          titleClassName={
            project.category === 'professional'
              ? 'max-tablet:text-[min(58.5px,14.3vw)]'
              : undefined
          }
        />
      )
    case 'meta':
      return <Meta key={i} {...block} />
    case 'caption':
      return (
        <FadeUp
          key={i}
          className={cn(
            'gutter flex flex-wrap gap-x-2',
            film && 'pt-8',
            grading && !block.bold && (i === 1 ? 'pt-6' : 'pb-24 pt-12'),
            block.bold && 'mx-auto w-full max-w-[1122px] pb-4',
          )}
        >
          {block.items.map((item) => (
            <p key={item} className={cn('type-small text-foreground', block.bold && 'text-base font-bold')}>
              {item}
            </p>
          ))}
        </FadeUp>
      )
    case 'image':
      return <Photo key={i} block={block} />
    case 'images':
      return <ImagePair key={i} {...block} />
    case 'video': {
      // Framer's boxes; the files are cropped into them.
      const [width, height] =
        block.media.src === media.gradingBefore.src
          ? [682, 311]
          : block.media.src === media.gradingAfter.src
            ? [683, 182]
            : block.media.src === media.farGone.src
              ? [609, 314]
              : [810, 435]
      return (
        <FadeUp
          key={i}
          className={cn(
            'mx-auto w-full',
            previous?.type === 'caption' && 'pt-12',
            previous?.type === 'youtube' && 'pt-24 tablet:pt-40',
            film && 'pt-6',
          )}
        >
          <div className="mx-auto" style={{ maxWidth: block.maxWidth ?? width, aspectRatio: `${width} / ${height}` }}>
            <AutoVideo media={block.media} className="size-full object-cover" />
          </div>
        </FadeUp>
      )
    }
    case 'youtube': {
      const vertical = block.media.posterHeight > block.media.posterWidth
      const square = block.media.posterHeight === block.media.posterWidth
      return (
        <FadeUp
          key={i}
          className={cn(
            'gutter',
            vertical && 'pt-16 tablet:pt-24',
            film && 'pt-4',
            grading && 'mx-auto w-full max-w-[731px]',
          )}
        >
          <VideoEmbed
            media={block.media}
            fit={vertical || square ? 'contain' : 'cover'}
            // Framer's short film poster is a tall crop below desktop.
            className={vertical ? 'h-[684px]' : film ? 'h-[733px] desktop:aspect-video desktop:h-auto' : 'aspect-video'}
          />
        </FadeUp>
      )
    }
    case 'split': {
      const firstSplit = project.blocks.findIndex((b) => b.type === 'split') === i
      return (
        <Split
          key={i}
          block={block}
          offsetRight={!(film && firstSplit)}
          centred={grading}
          smallOnPhone={project.slug === 'lactogrow' || project.slug === 'dancow'}
          // Text follows straight on from the images or video above it.
          className={cn(
            grading && 'pt-12 tablet:pt-12',
            grading && !block.right && 'pb-12 tablet:pb-12',
            // Framer sets the closing paragraphs small and muted on phone.
            grading &&
              i === project.blocks.length - 1 &&
              'max-tablet:[&_.type-text-36]:text-[18px] max-tablet:[&_.type-text-36]:font-normal max-tablet:[&_.type-text-36]:leading-normal max-tablet:[&_.type-text-36]:text-muted-foreground',
          )}
        />
      )
    }
    case 'contribution':
      return <Contribution key={i} {...block} />
    case 'label':
      return (
        <FadeUp key={i} className={cn('gutter pb-3', previous?.type === 'writings' && 'pt-16')}>
          <h2 className="type-label">{block.text}</h2>
        </FadeUp>
      )
    case 'writings':
      return <Writings key={i} {...block} />
    case 'imageText':
      return <ImageText key={i} {...block} />
  }
}

export function ProjectDetail({ project }: { project: Project }) {
  const next = project.next ? getProject(project.next) : undefined

  return (
    <>
      <main
        className={cn(
          'relative z-10 pb-24',
          project.category === 'film' ? 'bg-ink' : 'bg-background',
        )}
        aria-label={getCategory(project.category).label}
      >
        <div className="mx-auto max-w-[2560px]">
          {project.blocks.map((block, i) => renderBlock(block, i, project))}
          {next && <NextProject next={next} />}
        </div>
      </main>
      <Footer />
    </>
  )
}
