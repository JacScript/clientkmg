import React, { useRef, useState, useEffect, useCallback } from "react";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import Link from "../../LinkComponent";
import Reveal from "../../Reveal";
import FeatureCard from "./FeatureCard";

const AUTOPLAY_MS = 5000;

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/**
 * Native scroll-snap carousel: real touch swiping, no clipped hover effects,
 * no react-slick. Arrows and dots page through it; autoplay pauses on hover,
 * focus and touch.
 */
function useSnapCarousel(count) {
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);
  const [maxStart, setMaxStart] = useState(0);

  const getStep = useCallback(() => {
    const track = trackRef.current;
    const first = track?.children[0];
    if (!first) return 0;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    return first.getBoundingClientRect().width + gap;
  }, []);

  const measure = useCallback(() => {
    const track = trackRef.current;
    const step = getStep();
    if (!track || !step) return;
    const visible = Math.max(1, Math.round((track.clientWidth + 1) / step));
    setMaxStart(Math.max(0, count - visible));
    setActive(Math.round(track.scrollLeft / step));
  }, [count, getStep]);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const goTo = useCallback(
    (i) => {
      const track = trackRef.current;
      if (!track) return;
      const idx = Math.min(Math.max(i, 0), maxStart);
      track.scrollTo({ left: idx * getStep(), behavior: prefersReducedMotion() ? "auto" : "smooth" });
    },
    [maxStart, getStep]
  );

  const next = useCallback(() => goTo(active >= maxStart ? 0 : active + 1), [active, maxStart, goTo]);
  const prev = useCallback(() => goTo(active <= 0 ? maxStart : active - 1), [active, maxStart, goTo]);

  const onScroll = () => {
    const step = getStep();
    if (step) setActive(Math.min(Math.round(trackRef.current.scrollLeft / step), maxStart));
  };

  return { trackRef, active, maxStart, goTo, next, prev, onScroll };
}

const NavArrow = ({ direction, onClick }) => {
  const Icon = direction === "prev" ? IoIosArrowBack : IoIosArrowForward;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={direction === "prev" ? "Previous tours" : "Next tours"}
      className="flex h-12 w-12 items-center justify-center rounded-full border border-[#000080]/15 bg-white text-[#000080] shadow-sm transition-all duration-300 hover:scale-105 hover:border-[#000080] hover:bg-[#000080] hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#000080]/20"
    >
      <Icon size={22} />
    </button>
  );
};

const FeatureTour = ({ data }) => {
  const tours = Array.isArray(data?.backgroundImage) ? data.backgroundImage : [];
  const { trackRef, active, maxStart, goTo, next, prev, onScroll } = useSnapCarousel(tours.length);
  const [paused, setPaused] = useState(false);
  const resumeTimer = useRef(null);

  // Autoplay
  useEffect(() => {
    if (paused || maxStart === 0 || prefersReducedMotion()) return;
    const id = setInterval(next, AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [paused, maxStart, next]);

  useEffect(() => () => clearTimeout(resumeTimer.current), []);

  const pause = () => {
    clearTimeout(resumeTimer.current);
    setPaused(true);
  };
  const resumeLater = (ms = 0) => {
    clearTimeout(resumeTimer.current);
    resumeTimer.current = setTimeout(() => setPaused(false), ms);
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); next(); }
    if (e.key === "ArrowLeft")  { e.preventDefault(); prev(); }
  };

  return (
    <section className="relative isolate w-full overflow-hidden bg-gradient-to-br from-[#eef1ff] via-[#f6f7ff] to-[#e3e8fb] text-[#000080] py-16 md:py-24">
      {/* ===== Background ===== */}
      {/* Glows */}
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 -top-40 -z-10 h-[32rem] w-[32rem] rounded-full bg-blue-500/25 blur-[120px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-48 -right-32 -z-10 h-[36rem] w-[36rem] rounded-full bg-indigo-400/20 blur-[130px]" />
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/3 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-sky-300/10 blur-[100px]" />
      {/* Grid, faded toward the edges */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 [background-image:linear-gradient(to_right,rgba(0,0,128,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,128,0.06)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]"
      />
      {/* Dashed flight path across the section */}
      <svg aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-20" preserveAspectRatio="none" viewBox="0 0 1200 600">
        <path d="M-50 480 C 250 380, 420 560, 700 360 S 1100 120, 1260 160" fill="none" stroke="#000080" strokeWidth="1.5" strokeDasharray="6 10" />
      </svg>
      {/* Soft light edges top and bottom */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#000080]/20 to-transparent" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#000080]/20 to-transparent" />

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ============ Header ============ */}
        <div className="mb-10 flex flex-col items-center gap-6 text-center md:mb-12 md:flex-row md:items-end md:justify-between md:text-left">
          <div className="max-w-2xl">
           
            <Reveal delay={0.25}>
              <h2 className="mb-4 font-roboto text-3xl font-black leading-tight tracking-tight text-[#000080] md:text-4xl">
                {data?.heading || "Amazing Tour Places"}
              </h2>
            </Reveal>
            <Reveal delay={0.4}>
              <p className="text-base leading-relaxed text-slate-600 md:text-lg">
                {data?.subheading ||
                  "Discover breathtaking destinations and create unforgettable memories with our curated tour experiences."}
              </p>
            </Reveal>
          </div>

          {/* Desktop arrows next to the heading */}
          {maxStart > 0 && (
            <div className="hidden shrink-0 gap-3 md:flex">
              <NavArrow direction="prev" onClick={prev} />
              <NavArrow direction="next" onClick={next} />
            </div>
          )}
        </div>

        {/* ============ Carousel ============ */}
        {tours.length > 0 && (
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Featured tours"
            onMouseEnter={pause}
            onMouseLeave={() => resumeLater(0)}
            onFocus={pause}
            onBlur={() => resumeLater(0)}
            onTouchStart={pause}
            onTouchEnd={() => resumeLater(8000)}
            onKeyDown={onKeyDown}
          >
            <ul
              ref={trackRef}
              onScroll={onScroll}
              className="-mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-4 px-4 pb-6 pt-3 [scrollbar-width:none] sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:mx-0 lg:scroll-px-0 lg:px-0 [&::-webkit-scrollbar]:hidden"
            >
              {tours.map((tour, idx) => (
                <li
                  key={tour?.url || idx}
                  aria-roledescription="slide"
                  aria-label={`${idx + 1} of ${tours.length}`}
                  className="shrink-0 snap-start basis-[85%] sm:basis-[calc((100%-1.25rem)/2)] lg:basis-[calc((100%-2.5rem)/3)]"
                >
                  <FeatureCard data={tour} />
                </li>
              ))}
            </ul>

            {/* Dots + mobile arrows */}
            {maxStart > 0 && (
              <div className="mt-2 flex items-center justify-center gap-4">
                <div className="md:hidden">
                  <NavArrow direction="prev" onClick={prev} />
                </div>
                <div className="flex items-center gap-2">
                  {Array.from({ length: maxStart + 1 }, (_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => goTo(i)}
                      aria-label={`Go to tour ${i + 1}`}
                      aria-current={i === active ? "true" : undefined}
                      className="flex h-6 items-center"
                    >
                      <span
                        className={`block h-2 rounded-full transition-all duration-500 ${
                          i === active ? "w-8 bg-[#000080]" : "w-2 bg-[#000080]/20 hover:bg-[#000080]/40"
                        }`}
                      />
                    </button>
                  ))}
                </div>
                <div className="md:hidden">
                  <NavArrow direction="next" onClick={next} />
                </div>
              </div>
            )}
          </div>
        )}

        {/* ============ Actions ============ */}
        <div className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
          <Link
            href="/packages"
            title="View all packages"
            className="group inline-flex w-full items-center justify-center gap-3 rounded-full border-2 border-[#000080] bg-[#000080] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_15px_35px_-12px_rgba(0,0,128,0.7)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-[#000080] sm:w-auto sm:text-base"
          >
            <span className="flex items-center gap-3 whitespace-nowrap">
              View Packages
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 transition-all duration-300 group-hover:translate-x-1 group-hover:bg-[#000080] group-hover:text-white">
                <IoIosArrowForward size={16} />
              </span>
            </span>
          </Link>

          <Link
            href="/gallery"
            title="See more in our gallery"
            className="inline-flex w-full items-center justify-center rounded-full border-2 border-[#000080]/20 bg-white px-7 py-3.5 text-sm font-semibold text-[#000080] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#000080] sm:w-auto sm:text-base"
          >
            <span className="whitespace-nowrap">View Gallery</span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeatureTour;