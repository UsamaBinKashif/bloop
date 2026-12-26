import { useLayoutEffect } from "react";
import { add } from "bloop-toast";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger, SplitText);

export function useAnimations() {
  useLayoutEffect(() => {
    const loader = document.querySelector<HTMLElement>(".loader")!;

    // People who ask for less motion get the plain page.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      loader.style.display = "none";
      return;
    }

    // Smooth scroll, driven by the same clock as GSAP.
    const lenis = new Lenis({ anchors: true });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      // 1. Loader counts to 100, slides up, then the hero drops in.
      const count = { value: 0 };
      const number = loader.querySelector(".loader-number")!;
      const intro = gsap.timeline({ onComplete: () => void add("bloop is ready", "success") });
      intro
        .to(count, {
          value: 100,
          duration: 1.6,
          ease: "power2.inOut",
          onUpdate: () => void (number.textContent = `${Math.round(count.value)}%`),
        })
        .to(loader, { yPercent: -100, duration: 0.8, ease: "power4.inOut" })
        .set(loader, { display: "none" })
        .from(".hero h1 .line", { yPercent: 130, rotate: 4, stagger: 0.1, duration: 0.9, ease: "power4.out" }, "-=0.45")
        .from(".hero-fade", { y: 30, autoAlpha: 0, stagger: 0.1, duration: 0.6 }, "-=0.5")
        .from(".tag-pop", { scale: 0, autoAlpha: 0, stagger: 0.15, duration: 0.6, ease: "back.out(2)" }, "-=0.3")
        .from(".mascot-wrap", { scale: 0, rotate: -40, duration: 0.9, ease: "back.out(1.8)" }, "<");

      // 2. Big paragraph fills in word by word while you scroll.
      SplitText.create(".about p", {
        type: "words",
        autoSplit: true,
        onSplit: (split) =>
          gsap.from(split.words, {
            opacity: 0.15,
            stagger: 0.1,
            ease: "none",
            scrollTrigger: { trigger: ".about", start: "top 75%", end: "bottom 60%", scrub: true },
          }),
      });

      // 3. Section titles rise out of a mask, letter by letter.
      gsap.utils.toArray<HTMLElement>(".title").forEach((title) => {
        SplitText.create(title, {
          type: "words",
          mask: "words",
          wordsClass: "word",
          autoSplit: true,
          onSplit: (split) =>
            gsap.from(split.words, {
              yPercent: 130,
              stagger: 0.08,
              duration: 0.7,
              ease: "power4.out",
              scrollTrigger: { trigger: title, start: "top 85%" },
            }),
        });
      });

      // 4. Feature cards stack; each one shrinks as the next covers it.
      const cards = gsap.utils.toArray<HTMLElement>(".card");
      cards.slice(0, -1).forEach((card, i) => {
        gsap.to(card, {
          scale: 0.92,
          ease: "none",
          scrollTrigger: { trigger: cards[i + 1], start: "top bottom", end: "top 25%", scrub: true },
        });
      });

      // 5. Everything marked .reveal pops up once.
      gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) => {
        gsap.from(el, {
          y: 60,
          autoAlpha: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%" },
        });
      });
    });

    // 6. Mascot pupils look at the pointer.
    function look(event: PointerEvent) {
      document.querySelectorAll<SVGCircleElement>(".pupil").forEach((pupil) => {
        const box = pupil.getBoundingClientRect();
        const angle = Math.atan2(event.clientY - box.y, event.clientX - box.x);
        gsap.to(pupil, { x: Math.cos(angle) * 8, y: Math.sin(angle) * 8, duration: 0.3 });
      });
    }
    window.addEventListener("pointermove", look);

    return () => {
      window.removeEventListener("pointermove", look);
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);
}
