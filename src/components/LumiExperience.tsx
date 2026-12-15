import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Link } from '../router'
import './LumiExperience.css'

gsap.registerPlugin(ScrollTrigger)

const scenes = [
  { src: 'serum-vessel-pexels.mp4', title: <>Made for<br/><em>the moment.</em></>, detail: 'A considered ritual, close to the skin.' },
  { src: 'serum-dropper-pexels.mp4', title: <>One drop.<br/><em>Nothing more.</em></>, detail: 'Lightweight care, pressed in slowly.' },
  { src: 'serum-closeup-pexels.mp4', title: <>Care, by<br/><em>hand.</em></>, detail: 'Daily essentials that meet your skin where it is.' },
  { src: 'cream-closeup-pexels.mp4', title: <>A softer<br/><em>finish.</em></>, detail: 'Comfort that stays with you.' },
]

export function LumiExperience() {
  const root = useRef<HTMLDivElement>(null)
  const vids = useRef<(HTMLVideoElement | null)[]>([])
  const active = useRef(-1)
  const paused = useRef(false)
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    const el = root.current
    if (!el) return
    const videos = vids.current
    const header = document.querySelector<HTMLElement>('.site-header')
    const stage = el.querySelector<HTMLElement>('.film-stage')
    if (!stage) return
    const layers = gsap.utils.toArray<HTMLElement>('.film-scene', el)
    const copies = gsap.utils.toArray<HTMLElement>('.film-copy', el)
    const activate = (index: number) => {
      if (active.current === index || paused.current) return
      active.current = index
      videos.forEach((video, i) => {
        if (!video) return
        if (i !== index) video.pause()
        else {
          if (video.ended) video.currentTime = 0
          void video.play().catch(() => setPlaying(false))
        }
      })
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      active.current = 0
      return () => videos.forEach((video) => video?.pause())
    }
    const ctx = gsap.context(() => {
      gsap.set(layers, { autoAlpha: 0, clipPath: 'inset(0 0 0 100%)' })
      gsap.set(layers[0], { autoAlpha: 1, clipPath: 'inset(0 0 0 0)' })
      gsap.set(copies, { autoAlpha: 0, yPercent: 8, clipPath: 'inset(0 0 100% 0)' })
      gsap.set(copies[0], { autoAlpha: 1, yPercent: 0, clipPath: 'inset(0 0 0 0)' })
      const warp = el.querySelector<SVGElement>('#film-warp-scale')
      const timeline = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: el, pin: el, start: 'top top',
          end: () => `+=${window.innerHeight * (window.innerWidth < 700 ? 3.3 : 3.8)}`,
          scrub: .55, anticipatePin: 1, invalidateOnRefresh: true,
          onToggle: (self) => header?.classList.toggle('film-header-fixed', self.isActive),
          onUpdate: (self) => {
            const p = self.progress
            activate(Math.min(3, Math.floor(p * 4.15)))
            const meter = el.querySelector<HTMLElement>('.film-meter span')
            if (meter) gsap.set(meter, { scaleX: p })
          },
          onLeave: () => activate(-1), onLeaveBack: () => activate(0),
        },
      })

      // The scene geometry changes with the footage: a slit opens to a vessel,
      // a liquid-shaped aperture hands off to the serum, then a diagonal wipe.
      const masks = [
        ['inset(0 0 0 100%)', 'inset(0 0 0 0)'],
        ['ellipse(0% 0% at 74% 48%)', 'ellipse(145% 125% at 74% 48%)'],
        ['polygon(0 0, 0 0, 12% 100%, 0 100%)', 'polygon(0 0, 100% 0, 88% 100%, 0 100%)'],
        ['inset(0 0 100% 0 round 48% 48% 0 0)', 'inset(0 0 0% 0 round 0% 0% 0 0)'],
      ]
      const starts = [.19, .42, .65]
      starts.forEach((at, i) => {
        const [from, to] = masks[i + 1]
        timeline.set(layers[i + 1], { autoAlpha: 1, clipPath: from }, at)
        timeline.set(layers[i + 1], { filter: 'url(#film-liquid-warp)' }, at)
        if (warp) {
          timeline.set(warp, { attr: { scale: 24 } }, at)
          timeline.to(warp, { attr: { scale: 0 }, duration: .14 }, at)
        }
        timeline.to(layers[i + 1], { clipPath: to, duration: .14 }, at)
        timeline.set(layers[i + 1], { filter: 'none' }, at + .15)
        timeline.to(layers[i], { clipPath: i === 0 ? 'inset(0 100% 0 0)' : 'inset(0 0 0 100%)', autoAlpha: 0, duration: .13 }, at + .035)
        timeline.set(copies[i + 1], { autoAlpha: 1, yPercent: 8, clipPath: 'inset(0 0 100% 0)' }, at + .04)
        timeline.to(copies[i + 1], { yPercent: 0, clipPath: 'inset(0 0 0 0)', duration: .09 }, at + .04)
        timeline.to(copies[i], { yPercent: -7, clipPath: 'inset(0 0 100% 0)', autoAlpha: 0, duration: .06 }, at + .08)
      })
      timeline.to('.film-shop', { autoAlpha: 1, clipPath: 'inset(0 0 0 0)', duration: .08 }, .84)
      timeline.to('.film-copy--3', { xPercent: -4, duration: .16 }, .75)
      activate(0)
    }, el)
    ScrollTrigger.refresh()
    return () => { ctx.revert(); header?.classList.remove('film-header-fixed'); videos.forEach((v) => v?.pause()) }
  }, [])

  const toggle = () => {
    paused.current = !paused.current
    if (paused.current) vids.current.forEach((v) => v?.pause())
    else {
      const video = vids.current[active.current]
      if (video) void video.play().catch(() => setPlaying(false))
    }
    setPlaying(!paused.current)
  }

  return <div className="lumi-film" ref={root}>
    <svg className="film-filter-defs" aria-hidden="true" focusable="false"><filter id="film-liquid-warp" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".014 .03" numOctaves="1" seed="7" result="flow"/><feDisplacementMap id="film-warp-scale" in="SourceGraphic" in2="flow" scale="0" xChannelSelector="R" yChannelSelector="G"/></filter></svg>
    <section className="film-stage" aria-label="LUMI skincare film">
      <div className="film-world" aria-hidden="true">
        {scenes.map((scene, i) => <div className={`film-scene film-scene-${i}`} key={scene.src}>
          <video ref={(node) => { vids.current[i] = node }} muted playsInline loop preload={i === 0 ? 'auto' : 'metadata'}>
            <source src={`/media/video/${scene.src}`} type="video/mp4"/>
          </video>
        </div>)}
        <div className="film-shade"/>
      </div>
      <div className="film-composition">
        <div className="film-aside">Skin, considered.</div>
        {scenes.map((scene, i) => <div className={`film-copy film-copy--${i}`} key={scene.src}>
          {i === 0 ? <h1>{scene.title}</h1> : <h2>{scene.title}</h2>}
          <p>{scene.detail}</p>
        </div>)}
        <Link className="film-shop" to="/shop">Discover the collection <span aria-hidden="true">↗</span></Link>
      </div>
      <button type="button" className="film-toggle" onClick={toggle} aria-label={playing ? 'Pause campaign video' : 'Play campaign video'}>{playing ? 'Ⅱ' : '▶'}</button>
      <div className="film-meter" aria-hidden="true"><span/></div>
    </section>
  </div>
}
