'use client'

import { useCallback, useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { useApp } from '@/components/app-provider'
import { Magnetic } from '@/components/magnetic'
import { Menu } from '@/components/menu'
import { TransitionLink } from '@/components/transition-link'
import { navItems, site } from '@/lib/site'
import { cn } from '@/lib/utils'

/** Collapsed part of the brand name; expands on hover / keyboard focus. */
const reveal =
  'inline-block max-w-0 overflow-hidden align-bottom transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]'

export function Header() {
  const pathname = usePathname()
  const { loaded } = useApp()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [wide, setWide] = useState(true)
  const { scrollY } = useScroll()
  const close = useCallback(() => setOpen(false), [])

  useMotionValueEvent(scrollY, 'change', (v) => setScrolled(v > 120))

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 810px)')
    const update = () => setWide(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    const t = setTimeout(close, 900)
    return () => clearTimeout(t)
  }, [pathname, close])

  const showButton = scrolled || open || !wide

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={loaded ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-x-0 top-0 z-30 flex h-24 items-center justify-between px-5 tablet:px-9"
      >
        <TransitionLink
          href="/"
          className="type-body link group flex whitespace-nowrap"
          aria-label={`${site.name}, home`}
        >
          <span aria-hidden className="flex">
            ©&nbsp;
            <span className="inline-block max-w-[6rem] overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:max-w-0 group-focus-visible:max-w-0">
              Portfolio&nbsp;
            </span>
            D
            <span className={cn(reveal, 'group-hover:max-w-[2rem] group-focus-visible:max-w-[2rem]')}>
              ina
            </span>
            <span className="transition-all duration-500 group-hover:pl-[0.25em] group-focus-visible:pl-[0.25em]">
              F
            </span>
            <span className={cn(reveal, 'group-hover:max-w-[4rem] group-focus-visible:max-w-[4rem]')}>
              itriani
            </span>
          </span>
        </TransitionLink>

        <nav aria-label="Primary" className="hidden items-center gap-10 tablet:flex">
          {navItems
            .filter((n) => n.href !== '/')
            .map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`)
              return (
                <TransitionLink
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className="type-body link group relative py-2"
                >
                  {item.label}
                  <span
                    aria-hidden
                    className={cn(
                      'absolute bottom-0 left-1/2 size-1 -translate-x-1/2 scale-0 rounded-full bg-foreground transition-transform duration-300 group-hover:scale-100',
                      active && 'scale-100',
                    )}
                  />
                </TransitionLink>
              )
            })}
        </nav>
      </motion.header>

      {/* Phone: always there. Tablet and up: appears once the nav has scrolled away. */}
      <motion.div
        initial={false}
        animate={{ scale: showButton ? 1 : 0 }}
        transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
        inert={!showButton}
        className="fixed right-5 top-4 z-[60] tablet:right-9"
      >
        <Magnetic strength={0.25}>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="relative flex size-16 items-center justify-center rounded-full bg-foreground"
          >
            <span className="relative block h-3 w-7">
              <span
                className={cn(
                  'absolute left-0 h-px w-full bg-background transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]',
                  open ? 'top-1/2 rotate-45' : 'top-0',
                )}
              />
              <span
                className={cn(
                  'absolute left-0 h-px w-full bg-background transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]',
                  open ? 'top-1/2 -rotate-45' : 'top-full',
                )}
              />
            </span>
          </button>
        </Magnetic>
      </motion.div>

      <Menu open={open} onClose={close} />
    </>
  )
}
