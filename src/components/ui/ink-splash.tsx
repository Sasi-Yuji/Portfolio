'use client'

import { Fragment, useCallback, useEffect, useId, useRef, useState } from 'react'
import { animate, m, domAnimation, LazyMotion, useMotionTemplate, useMotionValue, useReducedMotion, useTransform } from 'motion/react'

const EASE = [0.16, 1, 0.3, 1] as const
const SWEEP_EASE = [0.76, 0, 0.24, 1] as const
const FLOOD = { fromRadius: 70, toRadius: 760 }

export interface InkSplashProps {
  roles?: string[]
  first?: string
  last?: string
  accent?: string
  ink?: string
  page?: string
  drawAt?: number
  drawDuration?: number
  floodAt?: number
  floodDuration?: number
  openAt?: number
  openDuration?: number
  fontTimeout?: number
  onComplete?: () => void
}

export function InkSplash({
  roles = ['Full Stack', 'MERN', 'Developer'],
  first = 'SASI',
  last = 'KUMAR',
  accent = '#50C878',
  ink = '#171412',
  page = '#f6f4f0',
  drawAt = 0.25,
  drawDuration = 1.6,
  floodAt = 1.5,
  floodDuration = 1.4,
  openAt = 3.0,
  openDuration = 1.5,
  fontTimeout = 1.2,
  onComplete,
}: InkSplashProps) {
  const prefersReduced = useReducedMotion()
  const [tracing, setTracing] = useState(false)
  const [done, setDone] = useState(false)
  const openedRef = useRef(false)
  const clipId = useId()
  const wipeId = useId()
  const hole = useMotionValue(0)
  const holeEdge = useTransform(hole, value => value - 1)
  const maskImage = useMotionTemplate`radial-gradient(circle ${hole}px at 50% 50%, transparent ${holeEdge}px, #000 ${hole}px)`

  const open = useCallback(() => {
    if (openedRef.current) return
    openedRef.current = true
    const radius = Math.hypot(window.innerWidth, window.innerHeight) / 2 + 24
    animate(hole, radius, { duration: openDuration, ease: SWEEP_EASE }).then(() => {
      setDone(true)
      onComplete?.()
    })
  }, [hole, openDuration, onComplete])

  useEffect(() => {
    if (prefersReduced) {
      setDone(true)
      onComplete?.()
      return
    }
    let active = true
    const timeout = new Promise(resolve => window.setTimeout(resolve, fontTimeout * 1000))
    Promise.race([document.fonts.ready, timeout]).then(() => {
      if (active) setTracing(true)
    })
    return () => {
      active = false
    }
  }, [prefersReduced, fontTimeout, onComplete])

  useEffect(() => {
    if (!tracing || prefersReduced) return
    const timer = window.setTimeout(open, openAt * 1000)
    return () => window.clearTimeout(timer)
  }, [tracing, prefersReduced, open, openAt])

  useEffect(() => {
    if (done || prefersReduced) return
    const root = document.documentElement
    const previous = root.style.overflow
    root.style.overflow = 'hidden'
    window.addEventListener('keydown', open)
    return () => {
      root.style.overflow = previous
      window.removeEventListener('keydown', open)
    }
  }, [done, prefersReduced, open])

  if (done || prefersReduced) return null

  return (
    <LazyMotion features={domAnimation}>
      <svg width='0' height='0' aria-hidden focusable='false' className='absolute'>
        <filter id='is-ink-outline'>
          <feMorphology in='SourceAlpha' operator='erode' radius='2' result='inside' />
          <feComposite in='SourceGraphic' in2='inside' operator='out' />
        </filter>
      </svg>

      <m.div
        aria-hidden
        className='fixed inset-0 z-[999] flex h-svh w-full flex-col'
        style={{
          backgroundColor: ink,
          maskImage,
          WebkitMaskImage: maskImage,
          fontFamily: "'Inter', ui-sans-serif, system-ui, sans-serif",
        }}
        onPointerDown={open}
      >
        <div className='mx-auto flex h-20 w-full max-w-[1440px] shrink-0 items-center px-4 sm:px-6 lg:px-10'>
          <m.p
            className='flex gap-[0.6em] text-[11px] font-medium tracking-[0.2em] uppercase'
            style={{ color: `color-mix(in oklab, ${page} 70%, transparent)` }}
            initial={{ opacity: 0 }}
            animate={tracing ? { opacity: 1 } : undefined}
            transition={{ delay: 0.3, duration: 1.2 }}
          >
            {roles.map((role, index) => (
              <Fragment key={role}>
                {index > 0 && <span style={{ color: accent }}>/</span>}
                <span>{role}</span>
              </Fragment>
            ))}
          </m.p>
        </div>

        <div className='pointer-events-none absolute inset-0 flex items-center justify-center'>
          <svg
            viewBox='0 23 1000 414'
            style={{
              width: 'min(88vw, 130svh)',
              maxHeight: '70%',
              height: 'auto',
              overflow: 'visible',
              fontFamily: "'Inter', ui-sans-serif, system-ui, sans-serif",
              fontWeight: 900,
            }}
          >
            <defs>
              <clipPath id={wipeId}>
                <m.rect
                  x={0}
                  y={0}
                  width={1000}
                  height={440}
                  style={{ originX: 0 }}
                  initial={{ scaleX: 0 }}
                  animate={tracing ? { scaleX: 1 } : undefined}
                  transition={{ delay: drawAt, duration: drawDuration, ease: EASE }}
                />
              </clipPath>
              <clipPath id={clipId}>
                <m.circle
                  cx={0}
                  cy={230}
                  r={FLOOD.fromRadius}
                  initial={{ x: -260, scale: 1 }}
                  animate={tracing ? { x: 500, scale: FLOOD.toRadius / FLOOD.fromRadius } : undefined}
                  transition={{ delay: floodAt, duration: floodDuration, ease: SWEEP_EASE }}
                />
              </clipPath>
            </defs>

            <g clipPath={`url(#${wipeId})`} filter='url(#is-ink-outline)' textAnchor='middle'>
              <text x={500} y={255} fontSize={300} letterSpacing='0.02em' fill={accent}>
                {first.toUpperCase()}
              </text>
              <text x={500} y={424} fontSize={196} letterSpacing='0.02em' fill={page}>
                {last.toUpperCase()}
              </text>
            </g>

            <g clipPath={`url(#${clipId})`} textAnchor='middle'>
              <text x={500} y={255} fontSize={300} letterSpacing='0.02em' fill={accent}>
                {first.toUpperCase()}
              </text>
              <text x={500} y={424} fontSize={196} letterSpacing='0.02em' fill={page}>
                {last.toUpperCase()}
              </text>
            </g>
          </svg>
        </div>
      </m.div>
    </LazyMotion>
  )
}

export default InkSplash
