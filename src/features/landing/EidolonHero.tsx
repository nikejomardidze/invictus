// Adapted from the licensed HorizonX EIDOLON hero. See CREDITS.md.
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowDown,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from 'lucide-react'
import gsap from 'gsap'

export default function EidolonHero() {
  const rootRef = useRef<HTMLElement>(null)
  const [scene, setScene] = useState(0)
  const [failed, setFailed] = useState(false)
  const [paused, setPaused] = useState(
    () => matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const video = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const pref = matchMedia('(prefers-reduced-motion: reduce)')
    const change = () => setPaused(pref.matches)
    pref.addEventListener('change', change)
    return () => pref.removeEventListener('change', change)
  }, [])
  useEffect(() => {
    if (!video.current) return
    if (paused) video.current.pause()
    else
      void video.current.play().catch((err) => {
        if (err.name !== 'AbortError') setPaused(true)
      })
  }, [scene, paused])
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
            '[data-video]',
            { scale: 1.16 },
            { scale: 1.02, duration: 2.6 },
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

  function changeScene() {
    setScene((current) => 1 - current)
  }
  return (
    <section
      className={'hero scene-' + scene}
      ref={rootRef}
      aria-label="Featured worlds"
    >
      <div className="media-stage" data-media-stage aria-hidden="true">
        <div data-video className="backdrop">
          {scene === 0 ? (
            <div className="reference">
              <img src="/media/eidolon-reference.webp" alt="" />
            </div>
          ) : (
            <>
              <img
                className="poster"
                src="/media/monolith-poster.webp"
                alt=""
              />
              {!failed && (
                <video
                  ref={video}
                  src="/media/monolith-hero.mp4"
                  poster="/media/monolith-poster.webp"
                  muted
                  loop
                  playsInline
                  preload={paused ? 'none' : 'auto'}
                  onError={() => setFailed(true)}
                />
              )}
            </>
          )}
        </div>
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
      <div className="scenes" data-bottom-item>
        {scene === 1 && !failed && (
          <button
            aria-label={paused ? 'Play video' : 'Pause video'}
            onClick={() => setPaused(!paused)}
          >
            {paused ? <Play size={15} /> : <Pause size={15} />}
          </button>
        )}
        <Link
          to={scene ? '/communities/vesper' : '/communities/eidolon'}
          aria-live="polite"
        >
          {scene ? 'Vesper' : 'Eidolon'}
        </Link>
        <button aria-label="Previous scene" onClick={changeScene}>
          <ChevronLeft size={18} />
        </button>
        <button aria-label="Next scene" onClick={changeScene}>
          <ChevronRight size={18} />
        </button>
      </div>
    </section>
  )
}
