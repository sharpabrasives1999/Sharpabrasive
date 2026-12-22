"use client";

import { useEffect } from "react";
import type Lenis from "lenis";

const DESKTOP = "(min-width: 981px)";
const MOBILE = "(max-width: 980px)";

type Spark = { x: number; y: number; vx: number; vy: number; life: number; decay: number; hue: number };

/**
 * Site-wide motion: nav state, mobile menu, scroll progress, hero wheel + sparks, marquee,
 * Lenis smooth scrolling and every GSAP scroll animation. Mounted once per page.
 */
export function SiteEffects() {
  useEffect(() => {
    const d = document;
    const w = window;
    const root = d.documentElement;
    const reduce = w.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = w.matchMedia("(hover: hover) and (pointer: fine)").matches;

    const $ = <T extends Element = HTMLElement>(selector: string, scope: ParentNode = d) =>
      scope.querySelector<T>(selector);
    const $$ = <T extends Element = HTMLElement>(selector: string, scope: ParentNode = d) =>
      Array.from(scope.querySelectorAll<T>(selector));

    let alive = true;
    let lenis: Lenis | null = null;
    let frame = 0;
    const cleanups: Array<() => void> = [];
    const on = (target: EventTarget, type: string, handler: EventListener, options?: AddEventListenerOptions) => {
      target.addEventListener(type, handler, options);
      cleanups.push(() => target.removeEventListener(type, handler, options));
    };
    /** Coalesces bursts of events (scroll, resize) into one call per animation frame. */
    const perFrame = (fn: () => void) => {
      let queued = 0;
      cleanups.push(() => cancelAnimationFrame(queued));
      return () => {
        if (queued) return;
        queued = requestAnimationFrame(() => {
          queued = 0;
          if (alive) fn();
        });
      };
    };

    /* ---------- scrolling helpers ----------
       Header offsets come from CSS (html scroll-padding-top + per-section scroll-margin-top),
       which both Lenis and native scrolling respect. */
    const scrollToTarget = (target: HTMLElement | number, immediate = false) => {
      if (lenis) {
        lenis.scrollTo(target, { immediate, duration: 1.4 });
        return;
      }
      const behavior: ScrollBehavior = immediate || reduce ? "auto" : "smooth";
      if (typeof target === "number") w.scrollTo({ top: target, behavior });
      else target.scrollIntoView({ behavior, block: "start" });
    };
    const hashTarget = (hash: string) => {
      if (hash.length < 2) return null;
      try {
        return d.getElementById(decodeURIComponent(hash.slice(1)));
      } catch {
        return null;
      }
    };
    const jumpToHash = () => {
      const target = hashTarget(location.hash);
      if (target) scrollToTarget(target, true);
    };
    requestAnimationFrame(jumpToHash);
    const hashTimer = w.setTimeout(jumpToHash, 250);
    cleanups.push(() => w.clearTimeout(hashTimer));

    /* ---------- logo: on the home page, glide back to the top instead of reloading ---------- */
    const logo = $(".logo");
    if (logo) {
      on(logo, "click", (event) => {
        if (location.pathname !== "/") return;
        event.preventDefault();
        if (location.hash) history.replaceState(null, "", "/");
        scrollToTarget(0);
      });
    }

    /* ---------- mobile menu ---------- */
    const burger = $(".burger");
    const menu = $("#menu");
    const setMenu = (open: boolean) => {
      if (d.body.classList.contains("menu-open") === open) return;
      d.body.classList.toggle("menu-open", open);
      burger?.setAttribute("aria-expanded", String(open));
      burger?.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      menu?.setAttribute("aria-hidden", String(!open));
      if (open) lenis?.stop();
      else lenis?.start();
    };
    if (burger) on(burger, "click", () => setMenu(!d.body.classList.contains("menu-open")));
    $$("#menu a").forEach((anchor) => on(anchor, "click", () => setMenu(false)));
    on(d, "keydown", (event) => {
      if ((event as KeyboardEvent).key === "Escape") setMenu(false);
    });

    /* ---------- header tabs + active ink ---------- */
    const path = location.pathname;
    const tabLinks = $$<HTMLAnchorElement>(".tabs a");
    const ink = $(".tab-ink");
    const activeTab =
      tabLinks.find((anchor) => {
        const href = anchor.getAttribute("href") ?? "";
        return href === "/" ? path === "/" : path === href || path.startsWith(`${href}/`);
      }) ?? null;
    tabLinks.forEach((link) => link.classList.toggle("on", link === activeTab));
    $(".nav-cta")?.classList.toggle("on", path === "/contact");
    const moveInk = () => {
      if (!ink) return;
      const list = activeTab?.parentElement?.parentElement;
      if (!activeTab || !list) {
        ink.style.opacity = "0";
        return;
      }
      const listBox = list.getBoundingClientRect();
      const box = activeTab.getBoundingClientRect();
      ink.style.width = `${box.width}px`;
      ink.style.transform = `translateX(${box.left - listBox.left}px)`;
      ink.style.opacity = "1";
    };
    moveInk();

    /* ---------- scroll-driven UI: solid nav, progress bar, range tab spy ---------- */
    const nav = $("#top-nav");
    const progress = $(".progress span");
    const rangeLinks = $$<HTMLAnchorElement>(".rtabs a");
    const rangeNav = $(".rtabs");
    const chapters = $$(".chapter");
    let rangeIndex = -1;
    let maxScroll = 1;
    const measureScroll = () => {
      maxScroll = Math.max(1, root.scrollHeight - w.innerHeight);
    };
    const updateOnScroll = () => {
      const y = w.scrollY;
      nav?.classList.toggle("solid", y > 30);
      if (progress) progress.style.transform = `scaleX(${Math.min(Math.max(y / maxScroll, 0), 1)})`;
      if (!rangeLinks.length) return;
      const line = w.innerHeight * 0.5;
      let active = -1;
      chapters.forEach((chapter, index) => {
        if (chapter.getBoundingClientRect().top < line) active = index;
      });
      if (active === rangeIndex) return;
      rangeIndex = active;
      rangeLinks.forEach((anchor, index) => anchor.classList.toggle("on", index === active));
      const anchor = rangeLinks[active];
      if (anchor && rangeNav) {
        const left = anchor.offsetLeft - (rangeNav.clientWidth - anchor.offsetWidth) / 2;
        rangeNav.scrollTo({ left, behavior: reduce ? "auto" : "smooth" });
      }
    };
    measureScroll();
    updateOnScroll();
    on(w, "scroll", perFrame(updateOnScroll), { passive: true });

    /* ---------- hero wheel, sparks and marquee: one shared animation loop ---------- */
    const hero = $("#hero");
    const wheelBox = $(".hero-wheel");
    const disc = $(".hero-wheel .disc");
    const ring = $(".hero-wheel .ring");
    const canvas = $<HTMLCanvasElement>(".sparks");
    const ctx = canvas?.getContext("2d") ?? null;
    const marquee = $(".marquee");
    const tracks = $$(".mq-track");
    const sparks: Spark[] = [];
    const pixelRatio = Math.min(w.devicePixelRatio || 1, 2);
    let mobile = w.innerWidth < 700;
    let cssW = 0;
    let cssH = 0;
    let heroVisible = Boolean(hero);
    let marqueeVisible = Boolean(marquee);

    const sizeCanvas = () => {
      mobile = w.innerWidth < 700;
      if (!hero || !canvas) return;
      cssW = hero.clientWidth;
      cssH = hero.clientHeight;
      canvas.width = Math.round(cssW * pixelRatio);
      canvas.height = Math.round(cssH * pixelRatio);
    };
    const halves = tracks.map(() => 0);
    const measureMarquee = () => tracks.forEach((track, index) => (halves[index] = track.scrollWidth / 2));
    sizeCanvas();
    measureMarquee();

    let observer: IntersectionObserver | null = null;
    if ("IntersectionObserver" in w && (hero || marquee)) {
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.target === hero) heroVisible = entry.isIntersecting;
          else marqueeVisible = entry.isIntersecting;
        });
      });
      if (hero) observer.observe(hero);
      if (marquee) observer.observe(marquee);
    }

    // Pointer parallax on the hero wheel (fine pointers only).
    let tiltX = 0;
    let tiltY = 0;
    let tiltTX = 0;
    let tiltTY = 0;
    let mouseBoost = 0;
    if (hero && fine && !reduce) {
      on(hero, "pointermove", (event) => {
        const e = event as PointerEvent;
        const box = hero.getBoundingClientRect();
        tiltTX = ((e.clientX - box.left) / box.width - 0.5) * 2;
        tiltTY = ((e.clientY - box.top) / box.height - 0.5) * 2;
        mouseBoost = Math.min(mouseBoost + 0.35, 4);
      }, { passive: true });
      on(hero, "pointerleave", () => {
        tiltTX = 0;
        tiltTY = 0;
      });
    }

    let angle = 0;
    let ringAngle = 0;
    let heat = 0; // spins the wheel up from rest on first paint
    let velocity = 0;
    let lastY = w.scrollY;
    let lastTime = 0;
    let emitCarry = 0;
    const marqueeX = tracks.map(() => 0);
    let marqueeDirection = 1;

    const stepSparks = (dt: number) => {
      if (!hero || !wheelBox || !canvas || !ctx) return;
      // Read layout first (before any style writes this frame) to avoid forced reflow.
      const heroBox = hero.getBoundingClientRect();
      const wheelRect = wheelBox.getBoundingClientRect();
      const shift = 14;
      const cx = wheelRect.left - heroBox.left + wheelRect.width / 2 + tiltX * shift;
      const cy = wheelRect.top - heroBox.top + wheelRect.height / 2 + tiltY * shift;
      const radius = wheelRect.width * 0.39;

      heat += (1 - heat) * Math.min(0.03 * dt, 1);
      const speed = Math.abs(velocity);
      angle = (angle + (1.4 + speed * 0.6) * heat * dt) % 360;
      ringAngle = (ringAngle - (0.12 + speed * 0.03) * dt) % 360;
      if (disc) disc.style.transform = `translate3d(${tiltX * shift}px,${tiltY * shift}px,0) rotate(${angle}deg)`;
      if (ring) ring.style.transform = `translate3d(${tiltX * -8}px,${tiltY * -8}px,0) rotate(${ringAngle}deg)`;

      mouseBoost *= Math.pow(0.95, dt);
      emitCarry += ((mobile ? 2 : 4) + mouseBoost + Math.min(speed * 0.4, 5)) * heat * heat * dt;
      const cap = mobile ? 320 : 640;
      for (; emitCarry >= 1 && sparks.length < cap; emitCarry -= 1) {
        const a = (mobile ? 165 + Math.random() * 30 : 70 + Math.random() * 40) * (Math.PI / 180);
        const tangent = a + Math.PI / 2 + (Math.random() - 0.5) * 0.55;
        const v = (5 + Math.random() * 8) * (mobile ? 0.75 : 1);
        sparks.push({
          x: cx + Math.cos(a) * radius,
          y: cy + Math.sin(a) * radius,
          vx: Math.cos(tangent) * v,
          vy: Math.sin(tangent) * v,
          life: 1,
          decay: 0.012 + Math.random() * 0.02,
          hue: 30 + Math.random() * 25,
        });
      }
      emitCarry %= 1;

      ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      ctx.clearRect(0, 0, cssW, cssH);
      ctx.lineCap = "round";
      const drag = Math.pow(0.985, dt);
      for (let i = sparks.length - 1; i >= 0; i -= 1) {
        const s = sparks[i];
        s.life -= s.decay * dt;
        if (s.life <= 0) {
          sparks[i] = sparks[sparks.length - 1];
          sparks.pop();
          continue;
        }
        s.vy += 0.22 * dt;
        s.vx *= drag;
        s.vy *= drag;
        const px = s.x;
        const py = s.y;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        ctx.strokeStyle = `hsla(${s.hue},92%,${38 + s.life * 10}%,${s.life * 0.9})`;
        ctx.lineWidth = 1.2 + s.life * 1.2;
        ctx.beginPath();
        ctx.moveTo(px - s.vx * 1.4, py - s.vy * 1.4);
        ctx.lineTo(s.x, s.y);
        ctx.stroke();
      }
    };

    const stepMarquee = (dt: number) => {
      if (Math.abs(velocity) > 0.5) marqueeDirection = velocity > 0 ? 1 : -1;
      tracks.forEach((track, index) => {
        const half = halves[index];
        if (!half) return;
        const speed = (index ? 0.45 : 0.7) + Math.min(Math.abs(velocity) * 0.25, 8);
        let x = marqueeX[index] - speed * dt * marqueeDirection * (index ? -1 : 1);
        if (x <= -half) x += half;
        if (x > 0) x -= half;
        marqueeX[index] = x;
        track.style.transform = `translate3d(${x}px,0,0)`;
      });
    };

    const loop = (time: number) => {
      if (!alive) return;
      const dt = lastTime ? Math.min((time - lastTime) / 16.667, 3) : 1;
      lastTime = time;
      const y = w.scrollY;
      velocity = velocity * 0.88 + ((y - lastY) / dt) * 0.12;
      lastY = y;
      tiltX += (tiltTX - tiltX) * Math.min(0.06 * dt, 1);
      tiltY += (tiltTY - tiltY) * Math.min(0.06 * dt, 1);
      if (heroVisible) stepSparks(dt);
      if (marqueeVisible) stepMarquee(dt);
      frame = requestAnimationFrame(loop);
    };
    if (!reduce && (hero || marquee)) frame = requestAnimationFrame(loop);

    /* ---------- resize: one coalesced pass ---------- */
    on(
      w,
      "resize",
      perFrame(() => {
        if (w.innerWidth > 980) setMenu(false);
        moveInk();
        sizeCanvas();
        measureMarquee();
        measureScroll();
        updateOnScroll();
      }),
    );
    void d.fonts?.ready.then(() => {
      if (!alive) return;
      moveInk();
      measureMarquee();
      measureScroll();
    });

    /* ---------- GSAP + Lenis (loaded lazily, skipped for reduced motion) ---------- */
    let revertMotion: (() => void) | null = null;
    const splitWords = (heading: HTMLElement) => {
      if (heading.querySelector(".wi")) return;
      const walk = (node: Node) => {
        Array.from(node.childNodes).forEach((child) => {
          if (child.nodeType === Node.ELEMENT_NODE) {
            walk(child);
            return;
          }
          if (child.nodeType !== Node.TEXT_NODE) return;
          const fragment = d.createDocumentFragment();
          (child.textContent ?? "").split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) {
              fragment.appendChild(d.createTextNode(part));
              return;
            }
            const outer = d.createElement("span");
            outer.className = "wo";
            const inner = d.createElement("span");
            inner.className = "wi";
            inner.textContent = part;
            outer.appendChild(inner);
            fragment.appendChild(outer);
          });
          node.replaceChild(fragment, child);
        });
      };
      walk(heading);
    };

    const initMotion = async () => {
      const [{ default: gsap }, { ScrollTrigger }, { default: LenisCtor }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
        import("lenis"),
      ]);
      if (!alive) return;

      gsap.registerPlugin(ScrollTrigger);
      root.classList.add("anim");

      if (fine) {
        const smooth = new LenisCtor({ lerp: 0.09, smoothWheel: true });
        lenis = smooth;
        smooth.on("scroll", ScrollTrigger.update);
        const tick = (time: number) => smooth.raf(time * 1000);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);
        cleanups.push(() => {
          gsap.ticker.remove(tick);
          gsap.ticker.lagSmoothing(500, 33);
        });
        if (d.body.classList.contains("menu-open")) smooth.stop();
        jumpToHash();
        // One delegated listener for every in-page anchor.
        on(d, "click", (event) => {
          const mouse = event as MouseEvent;
          if (mouse.defaultPrevented || mouse.button !== 0 || mouse.metaKey || mouse.ctrlKey || mouse.shiftKey) return;
          const anchor = (event.target as Element | null)?.closest?.("a[href]");
          if (!anchor) return;
          const href = anchor.getAttribute("href") ?? "";
          const hash = href.startsWith("#") ? href : href.startsWith("/#") && location.pathname === "/" ? href.slice(1) : "";
          const target = hashTarget(hash);
          if (!target) return;
          event.preventDefault();
          history.replaceState(null, "", hash);
          scrollToTarget(target);
        });
      }

      /* One-shot animations that must not replay when a breakpoint is crossed. */
      const once = gsap.context(() => {
        if (hero) {
          const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
          intro
            .from(".h1 .ln>span", { yPercent: 110, duration: 1.2, stagger: 0.1 })
            .from(".eyebrow", { y: 16, opacity: 0, duration: 0.9 }, 0.1)
            .from(".lead,.hero .cta-row", { y: 24, opacity: 0, duration: 1, stagger: 0.08 }, 0.35)
            .from(".hero-wheel", { scale: 0.6, rotation: -140, opacity: 0, duration: 1.8 }, 0)
            .from(".hero-strip li", { y: 20, opacity: 0, duration: 0.9, stagger: 0.07 }, 0.5);
          $$(".hero-strip b").forEach((value) => {
            const target = Number(value.textContent);
            if (!Number.isInteger(target) || target <= 0) return;
            const counter = { n: 0 };
            value.textContent = "0";
            intro.to(
              counter,
              {
                n: target,
                duration: 1.6,
                ease: "power2.out",
                onUpdate: () => {
                  value.textContent = String(Math.round(counter.n));
                },
              },
              0.7,
            );
          });
        }

        const skuGallery = $(".sku-gallery");
        if (skuGallery) {
          const halo = $(".halo", skuGallery);
          if (halo) gsap.from(halo, { scale: 0.6, opacity: 0, duration: 1.8, ease: "expo.out" });
        }
        const skuCopy = $(".sku-copy");
        if (skuCopy) {
          gsap.from($$(".kicker,h1,p,.cta-row .btn", skuCopy), {
            y: 30,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
            stagger: 0.07,
          });
        }
      });

      /* Magnetic buttons. */
      const magnets = fine ? $$(".btn,.nav-cta") : [];
      magnets.forEach((magnet) => {
        gsap.set(magnet, { "--mx": "0px", "--my": "0px" });
        on(magnet, "pointermove", (event) => {
          const e = event as PointerEvent;
          const box = magnet.getBoundingClientRect();
          gsap.to(magnet, {
            "--mx": `${(e.clientX - box.left - box.width / 2) * 0.22}px`,
            "--my": `${(e.clientY - box.top - box.height / 2) * 0.32}px`,
            duration: 0.5,
            ease: "power3.out",
            overwrite: true,
          });
        });
        on(magnet, "pointerleave", () => {
          gsap.to(magnet, { "--mx": "0px", "--my": "0px", duration: 0.9, ease: "elastic.out(1,0.4)", overwrite: true });
        });
      });

      /* Scroll animations, rebuilt automatically when the layout crosses the 980px breakpoint. */
      const mm = gsap.matchMedia();
      mm.add({ desktop: DESKTOP, mobile: MOBILE }, (context) => {
        const desktop = Boolean(context.conditions?.desktop);
        const reveal = (
          targets: gsap.TweenTarget,
          trigger: gsap.DOMTarget,
          vars: gsap.TweenVars,
          start = "top 88%",
        ) =>
          gsap.from(targets, {
            y: 30,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
            ...vars,
            scrollTrigger: { trigger, start, once: true },
          });

        if (hero && wheelBox && desktop) {
          const scrub = { trigger: hero, start: "top top", end: "bottom top", scrub: true };
          // Parallax runs on the individual `translate`/`scale` properties so it never fights the intro tween.
          gsap.fromTo(wheelBox, { "--py": "0%", "--ps": 1 }, { "--py": "18%", "--ps": 0.86, ease: "none", scrollTrigger: scrub });
          gsap.to(".hero-copy", { yPercent: -12, ease: "none", scrollTrigger: scrub });
        }

        $$(".split").forEach((heading) => {
          splitWords(heading);
          gsap.from($$(".wi", heading), {
            yPercent: 105,
            duration: 1.1,
            ease: "expo.out",
            stagger: 0.045,
            scrollTrigger: { trigger: heading, start: "top 88%", once: true },
          });
        });
        $$(".sec-lead,.sec-no").forEach((element) => {
          if (element.closest(".sku-copy")) return;
          gsap.from(element, {
            y: 22,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 92%",
              once: true,
              onEnter: () => element.classList.add("drawn"),
            },
          });
        });

        const gaugeIn = (gauges: HTMLElement) => {
          const segments = $$(".seg", gauges);
          const ticks = $$(".tick", gauges);
          const trigger = { trigger: gauges, start: "top 88%", once: true };
          if (segments.length)
            gsap.from(segments, { scaleX: 0, duration: 1.3, ease: "expo.out", stagger: 0.12, scrollTrigger: trigger });
          if (ticks.length)
            gsap.from(ticks, {
              scaleY: 0,
              opacity: 0,
              duration: 0.8,
              ease: "back.out(3)",
              stagger: 0.06,
              scrollTrigger: trigger,
            });
        };

        chapters.forEach((chapter) => {
          const flip = chapter.classList.contains("flip") && desktop;
          // Size-ordered stages roll their wheels in one after another: biggest first, smaller ones later,
          // and a smaller wheel turns more over the same distance, like a real wheel rolling.
          const stageId = $(".stage", chapter)?.dataset.stage ?? "";
          const cascade = ["chop-saw", "reinforced-cutting", "depressed-centre", "straight-wheel", "straight-grinding", "swing-frame"].includes(stageId);
          $$(".w.spin", chapter).forEach((image, index) => {
            const step = cascade ? index : 0;
            const distance = (flip ? 1 : -1) * (desktop ? 70 : 45) * (1 + step * 0.35);
            gsap.fromTo(
              image,
              { xPercent: distance, rotation: distance * 5 * (1 + step * 0.6) },
              {
                xPercent: 0,
                rotation: 0,
                ease: "none",
                scrollTrigger: {
                  trigger: chapter,
                  start: `top ${100 - step * 6}%`,
                  end: `top ${35 - step * 8}%`,
                  scrub: 1.2 + step * 0.3,
                },
              },
            );
          });
          const drift = { trigger: chapter, start: "top bottom", end: "bottom top", scrub: true };
          $$(".w.still", chapter).forEach((image, index) => {
            gsap.fromTo(image, { yPercent: 14 + index * 8 }, { yPercent: -10 - index * 6, ease: "none", scrollTrigger: drift });
          });
          const stageNumber = $(".stage-num", chapter);
          if (stageNumber) gsap.fromTo(stageNumber, { yPercent: 40 }, { yPercent: -40, ease: "none", scrollTrigger: drift });
          const halo = $(".halo", chapter);
          if (halo) gsap.fromTo(halo, { scale: 0.82 }, { scale: 1.06, ease: "none", scrollTrigger: drift });

          const copy = $(".copy", chapter);
          if (copy) reveal($$(".kicker,.ch-title,.aka,.desc,.feats li", chapter), copy, { stagger: 0.07 }, "top 82%");
          const gauges = $(".gauges", chapter);
          if (gauges) gaugeIn(gauges);
          $$(".apps", chapter).forEach((apps) => {
            reveal($$("li", apps), apps, { y: 14, duration: 0.7, ease: "power2.out", stagger: 0.04 }, "top 92%");
          });
        });

        $$(".product-dark .sku-grid").forEach((grid) => {
          reveal($$("li", grid), grid, { y: 40, scale: 0.97, duration: 0.9, stagger: 0.07 });
        });

        const skuGallery = $(".sku-gallery");
        if (skuGallery) {
          const images = $$("img", skuGallery);
          if (images[0]) {
            gsap.from(images[0], {
              xPercent: desktop ? -45 : 0,
              yPercent: desktop ? 0 : 12,
              rotation: desktop ? -120 : -20,
              scale: 0.85,
              duration: 1.6,
              ease: "expo.out",
            });
          }
          if (images.length > 1) reveal(images.slice(1), images[1], { y: 40, stagger: 0.1 }, "top 92%");
        }
        const skuCopy = $(".sku-copy");
        if (skuCopy) {
          const skuGauges = $(".gauges", skuCopy);
          if (skuGauges) gaugeIn(skuGauges);
          const table = $(".spec-table", skuCopy);
          if (table) reveal($$("tbody tr", table), table, { y: 18, duration: 0.7, ease: "power2.out", stagger: 0.04 });
        }

        const sizeTable = $(".size-table");
        if (sizeTable)
          reveal($$("tbody tr", sizeTable), sizeTable, { y: 18, duration: 0.7, ease: "power2.out", stagger: 0.04 }, "top 85%");
        const overview = $(".range-overview");
        if (overview) {
          reveal(overview, overview, { y: 40 });
          const photo = $("img", overview);
          if (photo)
            gsap.fromTo(
              photo,
              { scale: 1.15, yPercent: -4 },
              {
                scale: 1,
                yPercent: 4,
                ease: "none",
                scrollTrigger: { trigger: overview, start: "top bottom", end: "bottom top", scrub: true },
              },
            );
        }
        const storage = $(".storage-list");
        if (storage) reveal($$("li", storage), storage, { duration: 0.9, stagger: 0.08 }, "top 85%");
        const safety = $(".safety-icons");
        if (safety) reveal($$("li", safety), safety, { y: 24, duration: 0.8, stagger: 0.06 });

        const aboutBig = $(".about-big");
        if (aboutBig) {
          if (!aboutBig.querySelector(".wd")) {
            const text = aboutBig.textContent ?? "";
            aboutBig.textContent = "";
            text.split(/(\s+)/).forEach((part) => {
              if (/^\s+$/.test(part)) aboutBig.appendChild(d.createTextNode(part));
              else if (part) {
                const word = d.createElement("span");
                word.className = "wd";
                word.textContent = part;
                aboutBig.appendChild(word);
              }
            });
          }
          gsap.fromTo(
            $$(".wd", aboutBig),
            { opacity: 0.16 },
            {
              opacity: 1,
              ease: "none",
              stagger: 0.1,
              scrollTrigger: { trigger: aboutBig, start: "top 80%", end: "bottom 45%", scrub: true },
            },
          );
        }
        const aboutPhoto = $(".about-photo");
        if (aboutPhoto) {
          const photo = $("img", aboutPhoto);
          if (photo)
            gsap.fromTo(
              photo,
              { scale: 1.25, yPercent: -6 },
              {
                scale: 1.04,
                yPercent: 6,
                ease: "none",
                scrollTrigger: { trigger: ".about", start: "top bottom", end: "bottom top", scrub: true },
              },
            );
          gsap.from(aboutPhoto, {
            clipPath: "inset(30% 30% 30% 30% round 200px)",
            duration: 1.6,
            ease: "expo.out",
            scrollTrigger: { trigger: aboutPhoto, start: "top 85%", once: true },
          });
        }
        const aboutP = $(".about-p");
        if (aboutP) reveal(".about-p,.about-make li,.about-facts li", aboutP, { y: 26, stagger: 0.08 });

        const industries = $(".ind-words");
        if (industries) {
          const words = $$("span", industries);
          ScrollTrigger.create({
            trigger: industries,
            start: "top 85%",
            end: "bottom 45%",
            onUpdate: (self) => {
              const count = Math.round(self.progress * words.length);
              words.forEach((word, index) => word.classList.toggle("lit", index < count));
            },
            onLeave: () => words.forEach((word) => word.classList.add("lit")),
          });
        }

        const stdGrid = $(".std-grid");
        $$(".std").forEach((card, index) => {
          gsap.from(card, {
            y: 60,
            opacity: 0,
            duration: 1.1,
            delay: index * 0.1,
            ease: "expo.out",
            scrollTrigger: { trigger: stdGrid ?? card, start: "top 85%", once: true },
          });
          const ringCircle = $(".std-ring circle", card);
          if (ringCircle)
            gsap.fromTo(
              ringCircle,
              { strokeDashoffset: 340 },
              {
                strokeDashoffset: 0,
                ease: "none",
                scrollTrigger: { trigger: card, start: "top 90%", end: "bottom 50%", scrub: true },
              },
            );
        });
        const notes = $(".std-notes");
        if (notes) reveal($$("li", notes), notes, { x: 30, y: 0, duration: 0.9, stagger: 0.08 });
        const contactGrid = $(".c-grid");
        if (contactGrid) reveal(".c-card", contactGrid, { y: 40, stagger: 0.08 }, "top 90%");
        const contactCta = $(".contact .cta-row");
        if (contactCta) reveal($$(".btn", contactCta), contactCta, { y: 20, duration: 0.9, stagger: 0.08 }, "top 92%");

        const footBig = $(".foot-big");
        if (footBig)
          gsap.fromTo(
            footBig,
            { yPercent: 35 },
            {
              yPercent: 0,
              ease: "none",
              scrollTrigger: { trigger: ".foot", start: "top bottom", end: "bottom bottom", scrub: true },
            },
          );
      });

      revertMotion = () => {
        gsap.killTweensOf(magnets);
        mm.revert();
        once.revert();
      };

      const refresh = () => {
        if (!alive) return;
        measureScroll();
        ScrollTrigger.refresh();
      };
      if (d.readyState === "complete") refresh();
      else on(w, "load", refresh);
      void d.fonts?.ready.then(refresh);
    };

    if (!reduce) void initMotion();

    return () => {
      alive = false;
      cancelAnimationFrame(frame);
      observer?.disconnect();
      cleanups.forEach((cleanup) => cleanup());
      lenis?.destroy();
      lenis = null;
      revertMotion?.();
      root.classList.remove("anim");
      d.body.classList.remove("menu-open");
    };
  }, []);

  return null;
}
