// Adapted from the licensed HorizonX EIDOLON hero. See CREDITS.md.
import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDown, ArrowRight } from 'lucide-react'
import gsap from 'gsap'

export default function EidolonHero() {
  const rootRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const timeline = gsap.timeline({ defaults: { ease: 'expo.out' } })
        timeline
          .fromTo(
            '[data-media-stage]',
            {
              clipPath: 'inset(7% 8% 7% 37% round 1.5rem)',
              scale: 1.04,
            },
            {
              clipPath: 'inset(0% 0% 0% 0% round 0rem)',
              scale: 1,
              duration: 1.8,
              ease: 'expo.inOut',
            },
          )
          .fromTo(
            '[data-artwork]',
            { scale: 1.16 },
            { scale: 1, duration: 2.6 },
            0,
          )
          .fromTo(
            '[data-title-line] > span',
            { yPercent: 115, rotate: 2 },
            { yPercent: 0, rotate: 0, duration: 1.05, stagger: 0.09 },
            0.72,
          )
          .fromTo(
            '[data-bottom-item]',
            { y: 22, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.85, stagger: 0.08 },
            1.08,
          )
        const xTo = gsap.quickTo('[data-headline]', 'x', {
          duration: 1.2,
          ease: 'power3.out',
        })
        const yTo = gsap.quickTo('[data-headline]', 'y', {
          duration: 1.2,
          ease: 'power3.out',
        })
        function move(e: PointerEvent) {
          if (innerWidth < 900 || e.pointerType !== 'mouse') return
          xTo((e.clientX / innerWidth - 0.5) * 8)
          yTo((e.clientY / innerHeight - 0.5) * 6)
        }
        window.addEventListener('pointermove', move, { passive: true })
        return () => window.removeEventListener('pointermove', move)
      }, rootRef)
      return () => ctx.revert()
    })
    return () => mm.revert()
  }, [])

  return (
    <section className="hero" ref={rootRef} aria-label="Featured world">
      <div className="media-stage" data-media-stage aria-hidden="true">
        <img
          data-artwork
          className="hero-artwork"
          src="/media/golden-monolith.jpg"
          width={1024}
          height={1024}
          fetchPriority="high"
          alt=""
        />
        <div className="scrim" />
      </div>
      <div className="hero-copy" data-headline>
        <h1>
          <span data-title-line>
            <span>Find your</span>
          </span>{' '}
          <span data-title-line>
            <span>
              <em>world.</em>
            </span>
          </span>
        </h1>
        <p data-bottom-item>
          Join gaming communities, find teammates and follow the matches you
          care about.
        </p>
        <div data-bottom-item>
          <Link to="/explore" className="primary">
            Explore worlds <ArrowRight size={18} />
          </Link>
        </div>
      </div>
      <a
        data-bottom-item
        href="#featured"
        className="down"
        aria-label="Scroll to featured communities"
      >
        <ArrowDown size={22} />
      </a>
      <Link className="hero-world" data-bottom-item to="/communities/eidolon">
        Eidolon
      </Link>
    </section>
  )
}
