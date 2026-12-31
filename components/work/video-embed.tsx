'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Play } from 'lucide-react'
import type { YouTubeMedia } from '@/lib/media'
import { cn } from '@/lib/utils'

/** Click-to-load YouTube: the local poster until pressed, then the no-cookie player. */
export function VideoEmbed({
  media,
  className,
  fit = 'cover',
  sizes = '100vw',
}: {
  media: YouTubeMedia
  /** Sets the box size. */
  className?: string
  /** `contain` for a poster whose shape differs a lot from the box. */
  fit?: 'cover' | 'contain'
  sizes?: string
}) {
  const [playing, setPlaying] = useState(false)

  return (
    <div className={cn('relative w-full overflow-hidden bg-ink', className)}>
      {playing ? (
        <iframe
          ref={(frame) => frame?.focus()}
          src={`${media.embed.replace('youtube.com', 'youtube-nocookie.com')}?autoplay=1&playsinline=1&rel=0`}
          title={media.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="absolute inset-0 size-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play video: ${media.title}`}
          className="group absolute inset-0 cursor-pointer"
        >
          <Image
            src={media.poster}
            alt={media.alt}
            fill
            sizes={sizes}
            className={fit === 'contain' ? 'object-contain' : 'object-cover'}
          />
          <span className="absolute left-1/2 top-1/2 flex h-12 w-[68px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-xl bg-ink/80 transition-colors group-hover:bg-destructive group-focus-visible:bg-destructive group-focus-visible:ring-2 group-focus-visible:ring-ring">
            <Play className="size-5 fill-foreground text-foreground" aria-hidden />
          </span>
        </button>
      )}
    </div>
  )
}
