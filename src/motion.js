import { useLayoutEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useMarketingMotion(root, enabled, isApp, onStage) {
  useLayoutEffect(() => {
    if (!enabled || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const scope = root.current;
    const media = gsap.matchMedia();
    let smoothing;
    let tick;

    if (!isApp) media.add('(min-width: 850px) and (pointer: fine)', () => {
      smoothing = new Lenis({ lerp: 0.13, anchors: false });
      smoothing.on('scroll', ScrollTrigger.update);
      tick = time => smoothing.raf(time * 1000);
      gsap.ticker.add(tick);
      return () => {
        smoothing.destroy();
        gsap.ticker.remove(tick);
      };
    }, scope);

    const context = gsap.context(() => {
      const revealTargets = scope.querySelectorAll(
        '[data-reveal], .page-intro__text, .page-intro__visual, .workbench__header, .buyer-activity, .pilot-page__steps, .demo-more, .scorecard-table, .source-list article, .demo-case-grid article, .amendment-section h2, .preview__heading'
      );
      const compact = window.matchMedia('(max-width: 690px)').matches;
      for (const element of revealTargets) {
        const direction = element.dataset.reveal;
        const distance = compact ? 17 : 38;
        const x = direction === 'left' ? -distance : direction === 'right' ? distance : 0;
        const passage = gsap.timeline({
          scrollTrigger: { trigger: element, start: 'top bottom', end: 'bottom top', scrub: .24 },
        });
        passage
          .fromTo(element, { opacity: .82, x, y: compact ? 14 : 25 }, { opacity: 1, x: 0, y: 0, duration: .24, ease: 'power2.out' }, 0)
          .to(element, { opacity: .86, x: -x * .55, y: compact ? -12 : -21, duration: .23, ease: 'power1.in' }, .77);
      }

      for (const still of scope.querySelectorAll('.hero__still img, .page-still img, .authority__image img')) {
        gsap.fromTo(still, { objectPosition: 'center 39%' }, {
          objectPosition: 'center 65%', ease: 'none',
          scrollTrigger: { trigger: still.parentElement, start: 'top bottom', end: 'bottom top', scrub: .35 },
        });
      }
    }, scope);

    media.add('(min-width: 1080px) and (pointer: fine)', () => {
      const pinned = scope.querySelector('[data-pin]');
      if (!pinned) return undefined;
      const scene = ScrollTrigger.create({
        trigger: pinned, start: 'top 9%', end: '+=92%', pin: true, anticipatePin: 1,
        onUpdate: trigger => onStage(Math.min(4, Math.floor(trigger.progress * 5))),
      });
      return () => scene.kill();
    }, scope);

    let cancelled = false;
    document.fonts.ready.then(() => { if (!cancelled) ScrollTrigger.refresh(); });
    return () => {
      cancelled = true;
      media.revert();
      context.revert();
    };
  }, [root, enabled, isApp, onStage]);
}
