import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import Snap from "lenis/snap";
import "lenis/dist/lenis.css";

gsap.registerPlugin(ScrollTrigger, SplitText);

const HEADER_HEIGHT = 64;

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Scroll halus (Lenis) + berhenti per .screen-frame di desktop (pengganti CSS scroll-snap).
export function initScroll() {
  if (reducedMotion()) return () => {};

  const lenis = new Lenis({ autoRaf: false });
  lenis.on("scroll", ScrollTrigger.update);
  const tick = (time: number) => lenis.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  // Titik berhenti = atas tiap frame dikurangi tinggi header (addElements tidak punya offset).
  const desktop = window.matchMedia("(min-width: 1024px) and (min-height: 700px)").matches;
  const snap = desktop ? new Snap(lenis, { type: "proximity" }) : null;
  let removers: (() => void)[] = [];
  const placeSnaps = () => {
    if (!snap) return;
    removers.forEach((remove) => remove());
    removers = Array.from(document.querySelectorAll<HTMLElement>(".screen-frame")).map((el) =>
      snap.add(Math.max(0, el.getBoundingClientRect().top + window.scrollY - HEADER_HEIGHT))
    );
  };
  // Hitung ulang tiap tinggi halaman berubah (gambar, font, dan konten yang selesai dimuat).
  const resizeObserver = new ResizeObserver(placeSnaps);
  resizeObserver.observe(document.body);

  // Link #anchor: scroll halus lewat Lenis.
  const onAnchorClick = (e: MouseEvent) => {
    const link = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
    const target = link && link.hash.length > 1 ? document.querySelector<HTMLElement>(link.hash) : null;
    if (!link || !target) return;
    e.preventDefault();
    // Snap dimatikan selama scroll dari klik supaya tidak menarik ke frame lain.
    snap?.stop();
    // Posisi dihitung sendiri: scrollTo(elemen) di Lenis meleset kalau mulai dari tengah halaman.
    const top = target.getBoundingClientRect().top + window.scrollY - HEADER_HEIGHT;
    lenis.scrollTo(top, { onComplete: () => snap?.start() });
    history.replaceState(null, "", link.hash);
  };
  document.addEventListener("click", onAnchorClick);

  return () => {
    document.removeEventListener("click", onAnchorClick);
    resizeObserver.disconnect();
    snap?.destroy();
    gsap.ticker.remove(tick);
    lenis.destroy();
  };
}

// Judul muncul per kata saat masuk layar.
export function revealWords(elements: HTMLElement[]) {
  if (reducedMotion()) return () => {};
  const ctx = gsap.context(() => {
    elements.forEach((el) => {
      const split = SplitText.create(el, { type: "words", mask: "words" });
      gsap.from(split.words, {
        yPercent: 110,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.05,
        scrollTrigger: { trigger: el, start: "top 85%" },
      });
    });
  });
  return () => ctx.revert();
}
