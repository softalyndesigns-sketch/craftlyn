"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  Globe,
  Pause,
  Play,
  Sparkles,
} from "lucide-react";
import { HERO_SLIDES, HERO_AUTOPLAY_MS } from "@/lib/hero-slides";
import { QuoteForm } from "@/components/store/quote-form";
import { cn } from "@/lib/utils";

const TRUST_BADGES = [
  { icon: CheckCircle, label: "Free Digital Proof" },
  { icon: CheckCircle, label: "MOQ from 10 pcs" },
  { icon: Globe, label: "Worldwide Shipping" },
];

export function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [contentKey, setContentKey] = useState(0);
  const touchStart = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(Date.now());

  const slideCount = HERO_SLIDES.length;
  const slide = HERO_SLIDES[current];

  const goTo = useCallback(
    (index: number, dir?: 1 | -1) => {
      const next = (index + slideCount) % slideCount;
      if (next === current) return;
      setDirection(dir ?? (next > current ? 1 : -1));
      setCurrent(next);
      setContentKey((k) => k + 1);
      setProgress(0);
      startTimeRef.current = Date.now();
    },
    [current, slideCount]
  );

  const next = useCallback(() => goTo(current + 1, 1), [current, goTo]);
  const prev = useCallback(() => goTo(current - 1, -1), [current, goTo]);

  useEffect(() => {
    if (isPaused) return;

    const tick = () => {
      const elapsed = Date.now() - startTimeRef.current;
      const pct = Math.min((elapsed / HERO_AUTOPLAY_MS) * 100, 100);
      setProgress(pct);

      if (elapsed >= HERO_AUTOPLAY_MS) {
        goTo(current + 1, 1);
      } else {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [current, isPaused, goTo]);

  function handleTouchStart(clientX: number) {
    touchStart.current = clientX;
  }

  function handleTouchEnd(clientX: number) {
    if (touchStart.current === null) return;
    const diff = touchStart.current - clientX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) next();
      else prev();
    }
    touchStart.current = null;
  }

  function pauseAutoplay() {
    startTimeRef.current = Date.now() - (progress / 100) * HERO_AUTOPLAY_MS;
    setIsPaused(true);
  }

  function togglePause() {
    if (isPaused) {
      startTimeRef.current = Date.now() - (progress / 100) * HERO_AUTOPLAY_MS;
    }
    setIsPaused((p) => !p);
  }

  return (
    <section
      className="group/hero relative min-h-[580px] overflow-hidden sm:min-h-[640px] lg:min-h-[780px]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => {
        startTimeRef.current = Date.now() - (progress / 100) * HERO_AUTOPLAY_MS;
        setIsPaused(false);
      }}
      onTouchStart={(e) => handleTouchStart(e.touches[0].clientX)}
      onTouchEnd={(e) => handleTouchEnd(e.changedTouches[0].clientX)}
      aria-roledescription="carousel"
      aria-label="Featured products"
    >
      {/* Background slides with Ken Burns */}
      {HERO_SLIDES.map((s, i) => (
        <div
          key={s.title}
          className={cn(
            "absolute inset-0 transition-opacity duration-1000 ease-out",
            i === current ? "opacity-100 z-[1]" : "opacity-0 z-0 pointer-events-none"
          )}
          aria-hidden={i !== current}
        >
          <div
            className={cn(
              "absolute inset-0 scale-100 transition-transform duration-[9000ms] ease-out",
              i === current && !isPaused && "animate-hero-ken-burns"
            )}
          >
            <Image
              src={s.image}
              alt=""
              fill
              priority={i === 0}
              className="object-cover object-center"
              sizes="100vw"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-secondary/92 via-secondary/60 to-secondary/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-secondary/70 via-secondary/10 to-transparent" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,transparent_0%,rgba(45,74,62,0.35)_100%)]" />
        </div>
      ))}

      {/* Texture overlay */}
      <div
        className="pointer-events-none absolute inset-0 z-[2] opacity-[0.04] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Decorative orbs */}
      <div className="pointer-events-none absolute -right-24 top-1/4 z-[2] h-72 w-72 rounded-full bg-primary/20 blur-3xl animate-hero-float" />
      <div className="pointer-events-none absolute -left-16 bottom-1/4 z-[2] h-56 w-56 rounded-full bg-accent/15 blur-3xl animate-hero-float-delayed" />

      {/* Main content */}
      <div className="relative z-[3] mx-auto flex h-full min-h-[inherit] max-w-7xl items-center px-4 pb-28 pt-16 sm:px-6 sm:pb-32 lg:px-8 lg:py-20">
        <div className="grid w-full items-start gap-10 lg:grid-cols-[1fr_420px] lg:gap-12">
          <div
            key={contentKey}
            className={cn(
              "max-w-2xl",
              direction === 1 ? "animate-hero-content-in" : "animate-hero-content-in-reverse"
            )}
          >
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-white/90 backdrop-blur-md">
                <Sparkles className="h-3.5 w-3.5 text-accent" />
                {slide.eyebrow}
              </span>
              <span className="rounded-full bg-primary px-3 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-primary/30">
                {slide.tag}
              </span>
            </div>

            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.08] text-white sm:text-5xl lg:text-[3.5rem] xl:text-6xl">
              <span className="hero-title-line block overflow-hidden">
                <span className="hero-title-word inline-block">{slide.title}</span>
              </span>
            </h1>

            <p className="hero-subtitle mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
              {slide.subtitle}
            </p>

            <div className="hero-badges mt-7 flex flex-wrap gap-2.5 text-sm">
              {TRUST_BADGES.map(({ icon: Icon, label }) => (
                <span
                  key={label}
                  className="flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-white/90 backdrop-blur-md transition-colors hover:bg-white/15"
                >
                  <Icon className="h-4 w-4 shrink-0 text-accent" />
                  {label}
                </span>
              ))}
            </div>

            <div className="hero-ctas mt-9 flex flex-wrap gap-4">
              <Link
                href={slide.href}
                className="group/btn relative overflow-hidden rounded-xl bg-primary px-8 py-3.5 font-semibold text-white shadow-xl shadow-primary/25 transition-all hover:-translate-y-0.5 hover:bg-primary-dark hover:shadow-2xl hover:shadow-primary/30"
              >
                <span className="relative z-10">{slide.primaryCta}</span>
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover/btn:translate-x-full" />
              </Link>
              <Link
                href={slide.secondaryHref}
                className="rounded-xl border-2 border-white/30 bg-white/10 px-8 py-3.5 font-semibold text-white backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-white/50 hover:bg-white/20"
              >
                {slide.secondaryCta}
              </Link>
            </div>
          </div>

          {/* Quote form */}
          <div className="w-full lg:max-w-md lg:ml-auto">
            <div className="relative">
              <div className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-white/15 to-white/5 blur-xl" />
              <div className="relative overflow-hidden rounded-2xl border border-white/25 bg-white/95 p-5 shadow-2xl backdrop-blur-xl sm:p-6">
                <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-primary/10" />
                <div className="absolute -bottom-4 -left-4 h-16 w-16 rounded-full bg-accent/10" />
                <div className="relative">
                  <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                    Free Quote
                  </p>
                  <h2 className="mt-1 font-display text-xl font-bold text-foreground sm:text-2xl">
                    Get a Custom Quote
                  </h2>
                  <p className="mt-1 text-xs text-muted sm:text-sm">
                    Free digital proof within 24 hours · MOQ from 10 pcs
                  </p>
                  <div className="mt-4">
                    <QuoteForm variant="hero" onInteract={pauseAutoplay} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Controls bar */}
      <div className="absolute bottom-0 left-0 right-0 z-[4] border-t border-white/10 bg-gradient-to-t from-secondary/80 to-transparent backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <span className="font-display text-2xl font-bold tabular-nums text-white">
              {String(current + 1).padStart(2, "0")}
            </span>
            <span className="text-sm text-white/40">/</span>
            <span className="text-sm tabular-nums text-white/60">
              {String(slideCount).padStart(2, "0")}
            </span>
          </div>

          <div className="hidden flex-1 items-center justify-center gap-3 sm:flex">
            {HERO_SLIDES.map((s, i) => (
              <button
                key={s.title}
                type="button"
                onClick={() => goTo(i, i > current ? 1 : -1)}
                className="group/prog relative h-1.5 w-16 overflow-hidden rounded-full bg-white/20 cursor-pointer sm:w-20 lg:w-24"
                aria-label={`Slide ${i + 1}: ${s.title}`}
                aria-current={i === current ? "true" : undefined}
              >
                <span
                  className={cn(
                    "absolute inset-y-0 left-0 rounded-full bg-primary transition-all",
                    i === current ? "opacity-100" : "w-0 opacity-0 group-hover/prog:w-full group-hover/prog:opacity-40"
                  )}
                  style={
                    i === current
                      ? { width: `${progress}%`, transition: "width 50ms linear" }
                      : undefined
                  }
                />
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={togglePause}
              className="rounded-full border border-white/20 bg-white/10 p-2.5 text-white backdrop-blur-md transition-all hover:bg-white/20 cursor-pointer"
              aria-label={isPaused ? "Play slideshow" : "Pause slideshow"}
            >
              {isPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={prev}
              className="rounded-full border border-white/20 bg-white/10 p-2.5 text-white backdrop-blur-md transition-all hover:bg-white/20 cursor-pointer"
              aria-label="Previous slide"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={next}
              className="rounded-full border border-white/20 bg-white/10 p-2.5 text-white backdrop-blur-md transition-all hover:bg-white/20 cursor-pointer"
              aria-label="Next slide"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile dot indicators */}
      <div className="absolute bottom-[4.5rem] left-1/2 z-[4] flex -translate-x-1/2 gap-2 sm:hidden">
        {HERO_SLIDES.map((s, i) => (
          <button
            key={s.title}
            type="button"
            onClick={() => goTo(i)}
            className={cn(
              "h-2 rounded-full transition-all cursor-pointer",
              i === current ? "w-8 bg-primary" : "w-2 bg-white/50"
            )}
            aria-label={`Slide: ${s.title}`}
          />
        ))}
      </div>
    </section>
  );
}
