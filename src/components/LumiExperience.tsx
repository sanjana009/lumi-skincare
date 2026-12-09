import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Link } from '../router'
import './LumiExperience.css'

gsap.registerPlugin(ScrollTrigger)

export function LumiExperience() {
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = root.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.fromTo('.ritual-hero__copy > *',
        { y: 34, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 1.05, stagger: .12, ease: 'power3.out', delay: .15 }
      )
      gsap.to('.ritual-hero__image', {
        scale: 1.12, yPercent: 8, ease: 'none',
        scrollTrigger: { trigger: '.ritual-hero', start: 'top top', end: 'bottom top', scrub: 1 }
      })
      gsap.utils.toArray<HTMLElement>('.ritual-reveal').forEach((section) => {
        const media = section.querySelector('.ritual-media')
        const copy = section.querySelectorAll('.ritual-copy > *')
        const tl = gsap.timeline({
          scrollTrigger: { trigger: section, start: 'top 76%', once: true }
        })
        if (media) tl.fromTo(media, { clipPath: 'inset(12% 8% 12% 8%)', scale: 1.035 }, { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 1.15, ease: 'power3.out' })
        if (copy.length) tl.fromTo(copy, { y: 22, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .72, stagger: .09, ease: 'power2.out' }, '-=.62')
      })
      gsap.to('.ritual-orbit__drop', {
        y: -24, rotate: 8, ease: 'none',
        scrollTrigger: { trigger: '.ritual-texture', start: 'top bottom', end: 'bottom top', scrub: 1.4 }
      })
      gsap.fromTo('.ritual-product__image', { y: 45, scale: .94 }, {
        y: -15, scale: 1, ease: 'none',
        scrollTrigger: { trigger: '.ritual-product', start: 'top bottom', end: 'bottom top', scrub: 1.2 }
      })
    }, el)
    ScrollTrigger.refresh()
    return () => ctx.revert()
  }, [])

  return <div className="lumi-experience lumi-ritual" ref={root}>
    <section className="ritual-hero" aria-labelledby="ritual-hero-title">
      <img className="ritual-hero__image" src="/media/editorial/window-light-portrait.jpg" alt="Natural beauty campaign portrait in soft daylight" fetchPriority="high"/>
      <div className="ritual-hero__veil"/>
      <div className="ritual-hero__top"><span>FORMULATED FOR REAL LIFE</span><span>THE DAILY SKIN RITUAL / 001</span></div>
      <div className="ritual-hero__copy">
        <span className="ritual-eyebrow">A LITTLE TIME, JUST FOR YOU</span>
        <h1 id="ritual-hero-title">Care that<br/><em>feels like</em><br/>coming home.</h1>
        <p>Considered skincare. Unhurried moments.<br/>A softer relationship with your skin.</p>
        <Link to="/shop" className="ritual-cta">Discover the ritual <span>↗</span></Link>
      </div>
      <div className="ritual-hero__bottom"><span>REAL SKIN. EVERY DAY.</span><a href="#ritual-first">SCROLL TO SLOW DOWN ↓</a></div>
      <span className="ritual-hero__vertical">LUMI SKINCARE — EST. FOR THE EVERYDAY</span>
    </section>

    <section className="ritual-first ritual-reveal" id="ritual-first">
      <div className="ritual-copy">
        <span className="ritual-eyebrow">01 — THE FIRST TOUCH</span>
        <h2>Start with<br/><em>yourself.</em></h2>
        <p>A few quiet minutes can change the way a day begins. Cleanse gently. Let the water do its work. Leave room for your skin to feel like skin.</p>
        <Link to="/shop" className="ritual-text-link">Find your first step <span>↗</span></Link>
      </div>
      <figure className="ritual-media ritual-first__media">
        <img src="/media/editorial/serum-ritual.jpg" alt="Skincare ritual editorial still showing a gentle serum application" loading="lazy"/>
        <figcaption><span>THE MORNING RITUAL</span><span>01 / 04</span></figcaption>
      </figure>
      <span className="ritual-side-note">GENTLE BY DESIGN</span>
    </section>

    <section className="ritual-texture">
      <div className="ritual-texture__head">
        <span className="ritual-eyebrow">02 — TEXTURE IS A FEELING</span>
        <h2>Made to melt<br/>into <em>the moment.</em></h2>
        <p>Lightweight layers. Cushioned moisture. Textures that feel considered from the first touch to the last.</p>
      </div>
      <div className="ritual-orbit" aria-label="Abstract serum and cream texture illustration">
        <div className="ritual-orbit__halo"/>
        <div className="ritual-orbit__cream"/>
        <div className="ritual-orbit__drop"/>
        <span className="ritual-orbit__label ritual-orbit__label--one">SERUM / LIGHT</span>
        <span className="ritual-orbit__label ritual-orbit__label--two">CREAM / COMFORT</span>
      </div>
      <span className="ritual-texture__foot">A STUDY IN SOFTNESS · LUMI LAB NOTES</span>
    </section>

    <section className="ritual-application ritual-reveal">
      <figure className="ritual-media ritual-application__image">
        <img src="/media/editorial/window-light-portrait.jpg" alt="Natural skin in warm window light" loading="lazy"/>
        <div className="ritual-application__stamp">LESS, BUT<br/><em>WITH CARE.</em></div>
      </figure>
      <div className="ritual-copy">
        <span className="ritual-eyebrow">03 — LAYER, DON'T RUSH</span>
        <h2>Let care<br/>become a<br/><em>habit.</em></h2>
        <p>Warm a few drops between your palms. Press gently. Follow with a layer of comfort. No complicated routine, just thoughtful steps that fit into real life.</p>
        <Link to="/shop" className="ritual-text-link">Explore daily essentials <span>↗</span></Link>
      </div>
    </section>

    <section className="ritual-product ritual-reveal">
      <div className="ritual-product__intro ritual-copy">
        <span className="ritual-eyebrow">04 — OBJECTS FOR YOUR SHELF</span>
        <h2>Good things<br/>deserve a<br/><em>good ritual.</em></h2>
        <p>Four uncomplicated essentials, designed around the small things your skin asks for every day.</p>
        <Link to="/shop" className="ritual-cta ritual-cta--dark">Meet the collection <span>↗</span></Link>
      </div>
      <figure className="ritual-product__visual ritual-media">
        <img className="ritual-product__image" src="/media/editorial/sunlit-vessels.jpg" alt="LUMI concept skincare vessels in natural window light" loading="lazy"/>
        <figcaption>THE LUMI FORMULA STUDY · NATURAL LIGHT</figcaption>
      </figure>
    </section>

    <section className="ritual-ending">
      <span className="ritual-eyebrow">A SMALL RETURN TO YOURSELF</span>
      <h2>Make space<br/>for <em>feeling good.</em></h2>
      <p>Thoughtful care for the skin you live in.</p>
      <Link to="/shop" className="ritual-cta ritual-cta--light">Shop LUMI <span>↗</span></Link>
      <span className="ritual-ending__mark">lumi.</span>
    </section>
  </div>
}

export function LumiBrandEnding() {
  return <section className="lumi-ending" aria-label="Explore the LUMI collection"><p>MAKE A LITTLE ROOM FOR CARE.</p><Link to="/shop">Shop the collection <span aria-hidden="true">↗</span></Link><span aria-hidden="true">LUMI</span></section>
}
