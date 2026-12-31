'use client'

import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'
import { Pause, Play } from 'lucide-react'
import type { VideoMedia } from '@/lib/media'

/**
 * Muted looping video, as Framer autoplays it. Downloads and plays only near the
 * viewport, with a pause/play toggle (WCAG 2.2.2). With reduced motion it stays on
 * the poster and shows the native controls instead.
 */
export function AutoVideo({ media, className }: { media: VideoMedia; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const inView = useInView(ref, { margin: '200px 0px' })
  const prefersReduced = useReducedMotion()
  // The server cannot know the preference, so apply it after hydration.
  const [mounted, setMounted] = useState(false)
  const [paused, setPaused] = useState(false)
  const reduced = mounted && Boolean(prefersReduced)

  useEffect(() => setMounted(true), [])

  useEffect(() => {
    const video = ref.current
    if (!video) return
    // React does not reliably set the muted attribute, and autoplay requires it.
    video.muted = true
    if (reduced) {
      // Stop autoplay, then leave playback to the native controls.
      video.pause()
      return
    }
    if (inView && !paused) video.play().catch(() => {})
    else video.pause()
  }, [inView, reduced, paused])

  const Icon = paused ? Play : Pause

  return (
    <div className="relative size-full">
      <video
        ref={ref}
        src={media.src}
        poster={media.poster}
        aria-label={media.alt}
        muted
        loop
        playsInline
        preload="none"
        controls={reduced}
        className={className}
      />
      {!reduced && (
        <button
          type="button"
          onClick={() => setPaused((v) => !v)}
          aria-label={`${paused ? 'Play' : 'Pause'} video: ${media.alt}`}
          className="absolute bottom-2 right-2 flex size-11 cursor-pointer items-center justify-center rounded-full bg-ink/80 text-foreground transition-colors hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <Icon className="size-4 fill-current" aria-hidden />
        </button>
      )}
    </div>
  )
}
