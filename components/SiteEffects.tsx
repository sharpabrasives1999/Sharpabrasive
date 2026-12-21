"use client";

import { useEffect } from "react";

type LenisInstance = {
  destroy: () => void;
  stop: () => void;
  start: () => void;
  raf: (time: number) => void;
  on: (event: "scroll", callback: () => void) => void;
  scrollTo: (
    target: Element,
    options: { offset: number; duration?: number; immediate?: boolean },
  ) => void;
};

export function SiteEffects() {
  useEffect(() => {
    const d = document;
    const w = window;
    const reduce = w.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine =
      w.matchMedia("(pointer: fine)").matches &&
      !("ontouchstart" in w && navigator.maxTouchPoints > 0 && !w.matchMedia("(hover: hover)").matches);

    const $ = <T extends Element>(selector: string, root: ParentNode = d) => root.querySelector<T>(selector);
    const $$ = <T extends Element>(selector: string, root: ParentNode = d) =>
      Array.from(root.querySelectorAll<T>(selector));

    let alive = true;
    let lenis: LenisInstance | null = null;
    let revertGsap: (() => void) | null = null;
    let sparksFrame = 0;
    let marqueeFrame = 0;
    const cleanups: Array<() => void> = [];

    const on = (target: EventTarget, type: string, handler: EventListener, options?: AddEventListenerOptions) => {
      target.addEventListener(type, handler, options);
      cleanups.push(() => target.removeEventListener(type, handler, options));
    };

    const logo = $(".logo");
    if (logo) {
      on(logo, "click", (event) => {
        event.preventDefault();
        if (location.pathname !== "/") {
          location.href = "/";
          return;
        }
        try {
          history.replaceState(null, "", location.pathname);
        } catch {
          /* ignore */
        }
        w.scrollTo(0, 0);
        location.reload();
      });
    }

    const nav = $("#top-nav");
    const onScrollNav = () => nav?.classList.toggle("solid", w.scrollY > 30);
    on(w, "scroll", onScrollNav, { passive: true });
    onScrollNav();

    const burger = $(".burger");
    const menu = $("#menu");
    const setMenu = (open: boolean) => {
      d.body.classList.toggle("menu-open", open);
      burger?.setAttribute("aria-expanded", String(open));
      burger?.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      menu?.setAttribute("aria-hidden", String(!open));
      if (lenis) {
        if (open) lenis.stop();
        else lenis.start();
      }
    };
    if (burger) on(burger, "click", () => setMenu(!d.body.classList.contains("menu-open")));
    $$("#menu a").forEach((anchor) => on(anchor, "click", () => setMenu(false)));
    on(d, "keydown", (event) => {
      if ((event as KeyboardEvent).key === "Escape") setMenu(false);
    });
    on(w, "resize", () => {
      if (w.innerWidth > 980) setMenu(false);
    });

    const tabLinks = $$<HTMLAnchorElement>(".tabs a");
    const ink = $(".tab-ink") as HTMLElement | null;
    const moveInk = (anchor: HTMLAnchorElement | null) => {
      if (!ink) return;
      if (!anchor) {
        ink.style.opacity = "0";
        return;
      }
      const parent = anchor.parentElement?.parentElement;
      if (!parent) return;
      const parentBox = parent.getBoundingClientRect();
      const box = anchor.getBoundingClientRect();
      ink.style.width = `${box.width}px`;
      ink.style.transform = `translateX(${box.left - parentBox.left}px)`;
      ink.style.opacity = "1";
    };
    const path = location.pathname;
    const activeTab =
      tabLinks.find((anchor) => {
        const href = anchor.getAttribute("href") ?? "";
        if (href === "/") return path === "/";
        return path === href || path.startsWith(`${href}/`);
      }) ?? null;
    const contactCta = $(".nav-cta");
    contactCta?.classList.toggle("on", path === "/contact");
    let current: HTMLAnchorElement | null = activeTab;
    tabLinks.forEach((link) => link.classList.toggle("on", link === activeTab));
    moveInk(activeTab);
    on(w, "resize", () => moveInk(current));
    const scrollToHash = () => {
      const hash = location.hash;
      if (!hash || hash.length < 2) return;
      const target = $(hash);
      if (!target) return;
      const offset = target.classList.contains("chapter") ? 140 : 72;
      const top = Math.max(0, target.getBoundingClientRect().top + w.scrollY - offset);
      if (lenis) lenis.scrollTo(target, { offset: -offset, immediate: true });
      w.scrollTo(0, top);
    };
    requestAnimationFrame(scrollToHash);
    const hashTimer = w.setTimeout(scrollToHash, 250);
    cleanups.push(() => w.clearTimeout(hashTimer));
    void d.fonts?.ready.then(() => {
      if (alive) moveInk(current);
    });

    const rangeLinks = $$<HTMLAnchorElement>(".rtabs a");
    const chapters = $$<HTMLElement>(".chapter");
    const rangeNav = $(".rtabs") as HTMLElement | null;
    let rangeIndex = -1;
    const rangeSpy = () => {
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
        const target = anchor.offsetLeft - (rangeNav.clientWidth - anchor.offsetWidth) / 2;
        rangeNav.scrollTo({ left: target, behavior: reduce ? "auto" : "smooth" });
      }
    };
    on(w, "scroll", rangeSpy, { passive: true });
    rangeSpy();

    const hero = $("#hero");
    const disc = $(".hero-wheel .disc") as HTMLElement | null;
    const ring = $(".ring") as HTMLElement | null;
    const wheelBox = $(".hero-wheel");
    const canvas = $(".sparks") as HTMLCanvasElement | null;
    const context = canvas?.getContext("2d") ?? null;
    let angle = 0;
    let ringAngle = 0;
    let velocity = 0;
    let lastY = w.scrollY;
    let heroVisible = true;
    let pixelRatio = Math.min(w.devicePixelRatio || 1, 2);
    let mobile = w.innerWidth < 700;
    const sparks: Array<{
      x: number;
      y: number;
      px: number;
      py: number;
      vx: number;
      vy: number;
      life: number;
      decay: number;
      hue: number;
    }> = [];

    const sizeCanvas = () => {
      if (!hero || !canvas) return;
      const box = hero.getBoundingClientRect();
      canvas.width = box.width * pixelRatio;
      canvas.height = box.height * pixelRatio;
      mobile = w.innerWidth < 700;
    };
    sizeCanvas();
    on(w, "resize", sizeCanvas);

    let heroObserver: IntersectionObserver | null = null;
    if (hero && "IntersectionObserver" in w) {
      heroObserver = new IntersectionObserver(
        (entries) => {
          heroVisible = entries[0]?.isIntersecting ?? true;
        },
        { threshold: 0 },
      );
      heroObserver.observe(hero);
    }

    let mouseBoost = 0;
    if (hero) {
      on(hero, "pointermove", () => {
        mouseBoost = Math.min(mouseBoost + 0.6, 4);
      }, { passive: true });
    }

    const emitSparks = () => {
      if (!hero || !wheelBox) return;
      const heroBox = hero.getBoundingClientRect();
      const wheelRect = wheelBox.getBoundingClientRect();
      const cx = wheelRect.left - heroBox.left + wheelRect.width / 2;
      const cy = wheelRect.top - heroBox.top + wheelRect.height / 2;
      const radius = wheelRect.width * 0.39;
      const count = (mobile ? 2 : 4) + Math.floor(mouseBoost + Math.min(Math.abs(velocity) * 0.4, 5));
      for (let i = 0; i < count; i += 1) {
        const sparkAngle = (mobile ? 165 + Math.random() * 30 : 70 + Math.random() * 40) * (Math.PI / 180);
        const px = cx + Math.cos(sparkAngle) * radius;
        const py = cy + Math.sin(sparkAngle) * radius;
        const tangent = sparkAngle + Math.PI / 2;
        const speed = (5 + Math.random() * 8) * (mobile ? 0.75 : 1);
        const spread = (Math.random() - 0.5) * 0.55;
        sparks.push({
          x: px,
          y: py,
          px,
          py,
          vx: Math.cos(tangent + spread) * speed,
          vy: Math.sin(tangent + spread) * speed,
          life: 1,
          decay: 0.012 + Math.random() * 0.02,
          hue: 30 + Math.random() * 25,
        });
      }
    };

    const drawSparks = () => {
      if (!alive) return;
      const y = w.scrollY;
      velocity = velocity * 0.88 + (y - lastY) * 0.12;
      lastY = y;
      if (heroVisible && disc && ring && canvas && context) {
        angle += 1.4 + Math.abs(velocity) * 0.6;
        ringAngle -= 0.12 + Math.abs(velocity) * 0.03;
        disc.style.transform = `rotate(${angle}deg)`;
        ring.style.transform = `rotate(${ringAngle}deg)`;
        mouseBoost *= 0.95;
        emitSparks();
        context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
        context.clearRect(0, 0, canvas.width, canvas.height);
        context.globalCompositeOperation = "source-over";
        context.lineCap = "round";
        for (let i = sparks.length - 1; i >= 0; i -= 1) {
          const spark = sparks[i];
          spark.px = spark.x;
          spark.py = spark.y;
          spark.vy += 0.22;
          spark.vx *= 0.985;
          spark.vy *= 0.985;
          spark.x += spark.vx;
          spark.y += spark.vy;
          spark.life -= spark.decay;
          if (spark.life <= 0) {
            sparks.splice(i, 1);
            continue;
          }
          context.strokeStyle = `hsla(${spark.hue},92%,${38 + spark.life * 10}%,${spark.life * 0.9})`;
          context.lineWidth = 1.2 + spark.life * 1.2;
          context.beginPath();
          context.moveTo(spark.px - spark.vx * 1.4, spark.py - spark.vy * 1.4);
          context.lineTo(spark.x, spark.y);
          context.stroke();
        }
        if (sparks.length > 700) sparks.splice(0, sparks.length - 700);
      }
      sparksFrame = requestAnimationFrame(drawSparks);
    };

    const tracks = $$<HTMLElement>(".mq-track");
    const marqueeX = [0, 0];
    let marqueeDirection = 1;
    const drawMarquee = () => {
      if (!alive) return;
      if (Math.abs(velocity) > 0.5) marqueeDirection = velocity > 0 ? 1 : -1;
      tracks.forEach((track, index) => {
        const half = track.scrollWidth / 2;
        const speed = (index ? 0.45 : 0.7) + Math.min(Math.abs(velocity) * 0.25, 8);
        marqueeX[index] -= speed * marqueeDirection * (index ? -1 : 1);
        if (marqueeX[index] <= -half) marqueeX[index] += half;
        if (marqueeX[index] > 0) marqueeX[index] -= half;
        track.style.transform = `translate3d(${marqueeX[index]}px,0,0)`;
      });
      marqueeFrame = requestAnimationFrame(drawMarquee);
    };

    if (!reduce) {
      sparksFrame = requestAnimationFrame(drawSparks);
      marqueeFrame = requestAnimationFrame(drawMarquee);
    }

    const splitWords = (heading: HTMLElement) => {
      if (heading.querySelector(".wi")) return;
      const walk = (node: Node) => {
        Array.from(node.childNodes).forEach((child) => {
          if (child.nodeType === Node.TEXT_NODE) {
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
            return;
          }
          if (child.nodeType === Node.ELEMENT_NODE) walk(child);
        });
      };
      walk(heading);
    };

    const initMotion = async () => {
      if (reduce) return;
      const [{ default: gsap }, { ScrollTrigger }, { default: Lenis }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
        import("lenis"),
      ]);
      if (!alive) return;

      gsap.registerPlugin(ScrollTrigger);
      d.documentElement.classList.add("anim");

      if (fine) {
        lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
        lenis.on("scroll", ScrollTrigger.update);
        const tick = (time: number) => lenis?.raf(time * 1000);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);
        cleanups.push(() => gsap.ticker.remove(tick));
        if (d.body.classList.contains("menu-open")) lenis.stop();
        if (location.hash.length > 1) {
          const hashed = $(location.hash);
          if (hashed) {
            const offset = hashed.classList.contains("chapter") ? 140 : 72;
            const top = Math.max(0, hashed.getBoundingClientRect().top + w.scrollY - offset);
            lenis.scrollTo(hashed, { offset: -offset, immediate: true });
            w.scrollTo(0, top);
          }
        }
        $$<HTMLAnchorElement>("a[href]").forEach((anchor) => {
          on(anchor, "click", (event) => {
            const href = anchor.getAttribute("href") ?? "";
            const hash = href.startsWith("#") ? href : href.startsWith("/#") && location.pathname === "/" ? href.slice(1) : "";
            if (!hash || hash.length < 2) return;
            const target = $(hash);
            if (!target || !lenis) return;
            event.preventDefault();
            const offset = target.classList.contains("chapter") ? -140 : -72;
            lenis.scrollTo(target, { offset, duration: 1.4 });
          });
        });
      }

      const context = gsap.context(() => {
        if ($(".hero")) {
        const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
        intro
          .from(".h1 .ln>span", { yPercent: 110, duration: 1.2, stagger: 0.1 })
          .from(".eyebrow", { y: 16, opacity: 0, duration: 0.9 }, 0.1)
          .from(".lead,.hero .cta-row", { y: 24, opacity: 0, duration: 1, stagger: 0.08 }, 0.35)
          .from(".hero-wheel", { scale: 0.6, rotation: -140, opacity: 0, duration: 1.8 }, 0)
          .from(".hero-strip li", { y: 20, opacity: 0, duration: 0.9, stagger: 0.07 }, 0.5);

        if (w.innerWidth > 980) {
          gsap.to(".hero-wheel", {
            yPercent: 18,
            scale: 0.86,
            ease: "none",
            scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
          });
          gsap.to(".hero-copy", {
            yPercent: -12,
            ease: "none",
            scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
          });
        }
        }

        $$<HTMLElement>(".split").forEach((heading) => {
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
          gsap.from(element, {
            y: 22,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: { trigger: element, start: "top 92%", once: true },
          });
        });

        chapters.forEach((chapter) => {
          const flip = chapter.classList.contains("flip") && w.innerWidth > 980;
          $$<HTMLElement>(".w.spin", chapter).forEach((image) => {
            const distance = (flip ? 1 : -1) * (w.innerWidth > 980 ? 70 : 45);
            gsap.fromTo(
              image,
              { xPercent: distance, rotation: distance * 5 },
              {
                xPercent: 0,
                rotation: 0,
                ease: "none",
                scrollTrigger: { trigger: chapter, start: "top 100%", end: "top 35%", scrub: 1.2 },
              },
            );
          });
          $$<HTMLElement>(".w.still", chapter).forEach((image, index) => {
            gsap.fromTo(
              image,
              { yPercent: 14 + index * 8 },
              {
                yPercent: -10 - index * 6,
                ease: "none",
                scrollTrigger: { trigger: chapter, start: "top bottom", end: "bottom top", scrub: true },
              },
            );
          });
          const stageNumber = $(".stage-num", chapter);
          if (stageNumber) {
            gsap.fromTo(
              stageNumber,
              { yPercent: 40 },
              {
                yPercent: -40,
                ease: "none",
                scrollTrigger: { trigger: chapter, start: "top bottom", end: "bottom top", scrub: true },
              },
            );
          }
          const copy = $(".copy", chapter);
          gsap.from($$(".kicker,.ch-title,.aka,.desc,.feats li", chapter), {
            y: 30,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
            stagger: 0.07,
            scrollTrigger: { trigger: copy, start: "top 82%", once: true },
          });
          const gauges = $(".gauges", chapter);
          if (gauges) {
            const segments = $$(".seg", gauges);
            const ticks = $$(".tick", gauges);
            if (segments.length) {
              gsap.from(segments, {
                scaleX: 0,
                duration: 1.3,
                ease: "expo.out",
                stagger: 0.12,
                scrollTrigger: { trigger: gauges, start: "top 88%", once: true },
              });
            }
            if (ticks.length) {
              gsap.from(ticks, {
                scaleY: 0,
                opacity: 0,
                duration: 0.8,
                ease: "back.out(3)",
                stagger: 0.06,
                scrollTrigger: { trigger: gauges, start: "top 88%", once: true },
              });
            }
          }
          $$<HTMLElement>(".apps", chapter).forEach((apps) => {
            gsap.from($$(".apps li", apps), {
              y: 14,
              opacity: 0,
              duration: 0.7,
              ease: "power2.out",
              stagger: 0.04,
              scrollTrigger: { trigger: apps, start: "top 92%", once: true },
            });
          });
        });

        // Sample-style product presentation on the product pages: size cards and SKU galleries.
        $$<HTMLElement>(".product-dark .sku-grid").forEach((grid) => {
          gsap.from($$("li", grid), {
            y: 40,
            opacity: 0,
            duration: 0.9,
            ease: "power3.out",
            stagger: 0.07,
            scrollTrigger: { trigger: grid, start: "top 88%", once: true },
          });
        });
        const skuGallery = $<HTMLElement>(".sku-gallery");
        if (skuGallery) {
          const galleryImages = $$<HTMLElement>("img", skuGallery);
          if (galleryImages.length) {
            gsap.from(galleryImages[0], {
              xPercent: w.innerWidth > 980 ? -45 : 0,
              yPercent: w.innerWidth > 980 ? 0 : 12,
              rotation: w.innerWidth > 980 ? -120 : -20,
              scale: 0.85,
              duration: 1.6,
              ease: "expo.out",
            });
            if (galleryImages.length > 1) {
              gsap.from(galleryImages.slice(1), {
                y: 40,
                opacity: 0,
                duration: 1,
                ease: "power3.out",
                stagger: 0.1,
                scrollTrigger: { trigger: galleryImages[1], start: "top 92%", once: true },
              });
            }
          }
          const galleryHalo = $(".halo", skuGallery);
          if (galleryHalo) gsap.from(galleryHalo, { scale: 0.6, duration: 1.8, ease: "expo.out" });
        }
        const skuCopy = $(".sku-copy");
        if (skuCopy) {
          gsap.from($$(".kicker,.sku-copy h1,.sku-copy p:not(.sec-lead),.cta-row .btn", skuCopy), {
            y: 30,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
            stagger: 0.07,
          });
          const skuGauges = $(".gauges", skuCopy);
          if (skuGauges) {
            gsap.from($$(".seg", skuGauges), {
              scaleX: 0,
              duration: 1.3,
              ease: "expo.out",
              stagger: 0.12,
              scrollTrigger: { trigger: skuGauges, start: "top 88%", once: true },
            });
            gsap.from($$(".tick", skuGauges), {
              scaleY: 0,
              opacity: 0,
              duration: 0.8,
              ease: "back.out(3)",
              stagger: 0.06,
              scrollTrigger: { trigger: skuGauges, start: "top 88%", once: true },
            });
          }
          const specRows = $$(".spec-table tbody tr", skuCopy);
          if (specRows.length) {
            gsap.from(specRows, {
              y: 18,
              opacity: 0,
              duration: 0.7,
              ease: "power2.out",
              stagger: 0.04,
              scrollTrigger: { trigger: ".spec-table", start: "top 88%", once: true },
            });
          }
        }

        if ($(".size-table")) {
          gsap.from(".size-table tbody tr", {
            y: 18,
            opacity: 0,
            duration: 0.7,
            ease: "power2.out",
            stagger: 0.04,
            scrollTrigger: { trigger: ".size-table", start: "top 85%", once: true },
          });
        }
        if ($(".range-overview")) {
          gsap.from(".range-overview", {
            y: 40,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: { trigger: ".range-overview", start: "top 88%", once: true },
          });
        }
        if ($(".storage-list")) {
          gsap.from(".storage-list li", {
            y: 30,
            opacity: 0,
            duration: 0.9,
            ease: "power3.out",
            stagger: 0.08,
            scrollTrigger: { trigger: ".storage-list", start: "top 85%", once: true },
          });
        }
        if ($(".safety-icons")) {
          gsap.from(".safety-icons li", {
            y: 24,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.06,
            scrollTrigger: { trigger: ".safety-icons", start: "top 88%", once: true },
          });
        }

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
        if ($(".about-photo img")) {
          gsap.fromTo(
            ".about-photo img",
            { scale: 1.25, yPercent: -6 },
            {
              scale: 1.04,
              yPercent: 6,
              ease: "none",
              scrollTrigger: { trigger: ".about", start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        }
        if ($(".about-photo")) {
          gsap.from(".about-photo", {
            clipPath: "inset(30% 30% 30% 30% round 200px)",
            duration: 1.6,
            ease: "expo.out",
            scrollTrigger: { trigger: ".about-photo", start: "top 85%", once: true },
          });
        }
        if ($(".about-p")) {
          gsap.from(".about-p,.about-make li,.about-facts li", {
            y: 26,
            opacity: 0,
            duration: 1,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: { trigger: ".about-p", start: "top 88%", once: true },
          });
        }

        const industryWords = $$<HTMLElement>(".ind-words span");
        if ($(".ind-words")) {
          ScrollTrigger.create({
            trigger: ".ind-words",
            start: "top 85%",
            end: "bottom 45%",
            onUpdate: (self) => {
              const count = Math.round(self.progress * industryWords.length);
              industryWords.forEach((word, index) => word.classList.toggle("lit", index < count));
            },
            onLeave: () => industryWords.forEach((word) => word.classList.add("lit")),
          });
        }

        $$<HTMLElement>(".std").forEach((card, index) => {
          gsap.from(card, {
            y: 60,
            opacity: 0,
            duration: 1.1,
            delay: index * 0.1,
            ease: "expo.out",
            scrollTrigger: { trigger: ".std-grid", start: "top 85%", once: true },
          });
          const ringCircle = $(".std-ring circle", card);
          if (ringCircle) {
            gsap.fromTo(
              ringCircle,
              { strokeDashoffset: 340 },
              {
                strokeDashoffset: 0,
                ease: "none",
                scrollTrigger: { trigger: card, start: "top 90%", end: "bottom 50%", scrub: true },
              },
            );
          }
        });
        if ($(".std-notes")) {
          gsap.from(".std-notes li", {
            x: 30,
            opacity: 0,
            duration: 0.9,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: { trigger: ".std-notes", start: "top 88%", once: true },
          });
        }
        if ($(".c-grid")) {
          gsap.from(".c-card", {
            y: 40,
            opacity: 0,
            duration: 1,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: { trigger: ".c-grid", start: "top 90%", once: true },
          });
        }
        if ($(".contact .cta-row")) {
          gsap.from(".contact .cta-row .btn", {
            y: 20,
            opacity: 0,
            duration: 0.9,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: { trigger: ".contact .cta-row", start: "top 92%", once: true },
          });
        }
        gsap.fromTo(
          ".foot-big",
          { yPercent: 35 },
          {
            yPercent: 0,
            ease: "none",
            scrollTrigger: { trigger: ".foot", start: "top bottom", end: "bottom bottom", scrub: true },
          },
        );
      });

      revertGsap = () => context.revert();
      if (!alive) {
        lenis?.destroy();
        lenis = null;
        context.revert();
        revertGsap = null;
        return;
      }
      const refresh = () => ScrollTrigger.refresh();
      on(w, "load", refresh);
      if (d.readyState === "complete") refresh();
    };

    void initMotion();

    return () => {
      alive = false;
      cancelAnimationFrame(sparksFrame);
      cancelAnimationFrame(marqueeFrame);
      heroObserver?.disconnect();
      cleanups.forEach((cleanup) => cleanup());
      lenis?.destroy();
      revertGsap?.();
      d.documentElement.classList.remove("anim");
      d.body.classList.remove("menu-open");
    };
  }, []);

  return null;
}
