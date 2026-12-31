'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'
import { TransitionLink } from '@/components/transition-link'
import { navItems, site, socials } from '@/lib/site'
import { cn } from '@/lib/utils'

const EASE = [0.76, 0, 0.24, 1] as const

export function Menu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = usePathname()
  const [hovered, setHovered] = useState<string | null>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-ink/70"
          />
          {/* Phone: Framer's full-screen menu. Tablet and up: side panel. */}
          <motion.aside
            key="panel"
            aria-label="Menu"
            data-lenis-prevent
            initial={{ x: '125%' }}
            animate={{ x: '0%' }}
            exit={{ x: '125%' }}
            transition={{ duration: 0.8, ease: EASE }}
            className="fixed right-0 top-0 z-50 flex h-dvh w-full flex-col justify-between overflow-y-auto overscroll-contain bg-background px-5 pb-10 pt-32 text-foreground tablet:w-[42rem] tablet:overflow-visible tablet:bg-ink tablet:px-16 tablet:pb-14"
          >
            <TransitionLink
              href="/"
              onClick={() => pathname === '/' && onClose()}
              className="type-body link absolute left-5 top-9 tablet:hidden"
            >
              © Portfolio DF
            </TransitionLink>
            <svg
              aria-hidden
              className="absolute right-full top-0 hidden h-full w-[100px] fill-ink tablet:block"
              viewBox="0 0 100 1000"
              preserveAspectRatio="none"
            >
              <path d="M100 0 L100 1000 Q-60 500 100 0 Z" />
            </svg>

            <nav aria-label="Mobile navigation">
              <p className="type-label mb-12 hidden border-b pb-4 tablet:block">Navigation</p>
              <ul className="flex flex-col gap-6 tablet:gap-1">
                {navItems.map((item, i) => {
                  const active = pathname === item.href
                  const dim = hovered !== null && hovered !== item.href
                  return (
                    <li key={item.href} className="overflow-hidden">
                      <motion.div
                        initial={{ y: '110%', rotate: 4 }}
                        animate={{ y: '0%', rotate: 0 }}
                        exit={{ y: '110%', rotate: 4 }}
                        transition={{ duration: 0.8, ease: EASE, delay: 0.25 + i * 0.07 }}
                      >
                        <TransitionLink
                          href={item.href}
                          onClick={() => active && onClose()}
                          onMouseEnter={() => setHovered(item.href)}
                          onMouseLeave={() => setHovered(null)}
                          aria-current={active ? 'page' : undefined}
                          className={cn(
                            'group link flex items-center gap-4 text-[48px] font-light leading-[1.1] tracking-[-0.025em] transition-[color,opacity] duration-300 tablet:py-1 tablet:text-[68px]',
                            dim && 'opacity-35',
                          )}
                        >
                          <span
                            aria-hidden
                            className={cn(
                              'hidden size-3 shrink-0 scale-0 rounded-full bg-accent transition-transform duration-300 group-hover:scale-100 tablet:block',
                              active && 'scale-100',
                            )}
                          />
                          <span className="transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-x-2">
                            {item.label}
                          </span>
                        </TransitionLink>
                      </motion.div>
                    </li>
                  )
                })}
              </ul>
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="hidden tablet:block"
            >
              <p className="type-label mb-4">Socials</p>
              <ul className="flex flex-wrap gap-x-8 gap-y-2">
                {socials.map((s) => (
                  <li key={s.label}>
                    <TransitionLink href={s.href} className="type-body link">
                      {s.label}
                    </TransitionLink>
                  </li>
                ))}
              </ul>
              <p className="type-small mt-8">
                {site.name} — {site.location}
              </p>
            </motion.div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
