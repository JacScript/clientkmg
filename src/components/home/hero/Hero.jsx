// import { useState, useEffect } from 'react';
// import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io';
// import Link from "../../LinkComponent";
// import Reveal from "../../Reveal";

// const DEFAULT_HEADINGS = ["from Tanzania to France", "from France to Tanzania"];

// // Pulls {from, to} out of a "from X to Y" heading so the two words can be
// // styled/faded separately, like the original hardcoded version did. Falls
// // back to rendering the whole string plain if a CMS heading doesn't match
// // that shape (e.g. free-text copy instead of "from X to Y").
// const parseFromTo = (heading) => {
//   const match = heading?.match(/^from\s+(.+?)\s+to\s+(.+)$/i);
//   if (match) {
//     return { from: match[1], to: match[2], full: null };
//   }
//   return { from: null, to: null, full: heading };
// };

// export default function Hero({ res }) {
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [isAutoPlay, setIsAutoPlay] = useState(true);
//   const [headingIndex, setHeadingIndex] = useState(0);
//   const [fadeIn, setFadeIn] = useState(true);

//   const slides = res?.backgroundImage?.length ? res.backgroundImage : data;
//   // Now actually driven by heroSection.heading from the API, instead of a
//   // hardcoded Tanzania/France pair. Cycles through every entry in the
//   // array, not just two.
//   const headings = res?.heading?.length ? res.heading : DEFAULT_HEADINGS;

//   useEffect(() => {
//     if (headings.length <= 1) return;

//     const wordInterval = setInterval(() => {
//       setFadeIn(false);
//       setTimeout(() => {
//         setHeadingIndex((prev) => (prev + 1) % headings.length);
//         setFadeIn(true);
//       }, 400);
//     }, 10000);

//     return () => clearInterval(wordInterval);
//   }, [headings.length]);

//   const currentHeading = headings[headingIndex] ?? DEFAULT_HEADINGS[0];
//   const { from: fromWord, to: toWord, full: fullHeading } = parseFromTo(currentHeading);

//   // Handle next slide
//   const nextSlide = () => {
//     setCurrentIndex((prevIndex) =>
//       prevIndex === slides.length - 1 ? 0 : prevIndex + 1
//     );
//   };

//   // Handle previous slide
//   const prevSlide = () => {
//     setCurrentIndex((prevIndex) =>
//       prevIndex === 0 ? slides.length - 1 : prevIndex - 1
//     );
//   };

//   // Auto-play functionality
//   useEffect(() => {
//     let slideInterval;

//     if (isAutoPlay) {
//       slideInterval = setInterval(() => {
//         nextSlide();
//       }, 5000);
//     }

//     return () => {
//       if (slideInterval) clearInterval(slideInterval);
//     };
//   }, [isAutoPlay, currentIndex]);

//   // Go to specific slide
//   const goToSlide = (index) => {
//     setCurrentIndex(index);
//   };

//   const wordStyle = {
//     display: "inline-block",
//     transition: "opacity 0.4s ease, transform 0.4s ease",
//     opacity: fadeIn ? 1 : 0,
//     transform: fadeIn ? "translateY(0px)" : "translateY(-10px)",
//   };

//   return (
//     <section
//       className="relative w-full md:h-screen min-h-[600px] overflow-hidden group mt-30"
//       onMouseEnter={() => setIsAutoPlay(false)}
//       onMouseLeave={() => setIsAutoPlay(true)}
//     >
//       {/* Carousel Images */}
//       <div
//         className="absolute inset-0 z-0 flex transition-transform duration-700 ease-out"
//         style={{ transform: `translateX(-${currentIndex * 100}%)` }}
//       >
//         {slides.map((slide, idx) => (
//           <div key={idx} className="flex-shrink-0 w-full h-full">
//             <img
//               src={slide.url}
//               alt={slide.title || `Slide ${idx + 1}`}
//               className="w-full h-full object-cover"
//             />
//           </div>
//         ))}
//       </div>

//       {/* Gradient Overlay */}
//       <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-black/60 z-10" />

//       {/* Navigation Arrows */}
//       <button
//         onClick={prevSlide}
//         className="absolute left-4 top-1/2 transform -translate-y-1/2 z-30 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full transition-all duration-300 group-hover:opacity-100 opacity-0 md:opacity-100"
//         aria-label="Previous slide"
//       >
//         <IoIosArrowBack size={24} />
//       </button>
//       <button
//         onClick={nextSlide}
//         className="absolute right-4 top-1/2 transform -translate-y-1/2 z-40 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full transition-all duration-300 group-hover:opacity-100 opacity-0 md:opacity-100"
//         aria-label="Next slide"
//       >
//         <IoIosArrowForward size={24} />
//       </button>

//       {/* Slide Indicators */}
//       <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-30 flex space-x-2">
//         {slides.map((_, idx) => (
//           <button
//             key={idx}
//             onClick={() => goToSlide(idx)}
//             className={`w-3 h-3 rounded-full transition-all duration-300 ${
//               idx === currentIndex ? 'bg-white' : 'bg-white/50'
//             }`}
//             aria-label={`Go to slide ${idx + 1}`}
//           />
//         ))}
//       </div>

//       {/* Hero Content */}
//       <div className="relative z-10 h-full flex items-center lg:items-start pt-60 justify-center px-4 sm:px-6 lg:px-8">
//         <div className="text-center max-w-4xl mx-auto flex flex-col items-center justify-center">

//           {/* Tour & Travel Badge */}
//           <div className="z-30 left-4 sm:left-8 lg:left-12" style={{ top: '90%' }}>
//             <div className="bg-orange-500 text-white px-4 py-2 rounded-lg shadow-lg transform -rotate-2 hover:rotate-0 transition-transform duration-300">
//               <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl 2xl:text-7xl font-bold uppercase tracking-wide">
//                 KM GROUP
//                 {/* {res?.badge || "Travel And Tours"} */}
//               </p>
//             </div>
//           </div>

       

        

//           <div className="mt-6 sm:mt-8 flex justify-center">
//             <Link
//               href={res?.buttonLink || "/about-us"}
//               className="rounded-md bg-[#000080] px-4 sm:px-6 py-2 sm:py-3 lg:py-4 text-sm sm:text-base lg:text-lg font-semibold text-white hover:text-[#000080] hover:border-white shadow-lg hover:bg-white/80 border-2 border-[#000080] transition ease-in duration-150 cursor-pointer"
//             >
//               {res?.buttonText || "Find out more"}
//             </Link>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

















import { useState, useEffect, useCallback, useRef } from "react";
import { IoIosArrowBack, IoIosArrowForward, IoIosPause, IoIosPlay } from "react-icons/io";
import Link from "../../LinkComponent";

/* ------------------------------------------------------------------ */
/* Config                                                              */
/* ------------------------------------------------------------------ */

const SLIDE_DURATION = 6500; // ms each slide stays up (drives the progress bar)
const SWIPE_THRESHOLD = 50; // px

// Used only if the CMS sends no images. An empty list renders a navy
// gradient instead of crashing.
const DEFAULT_SLIDES = [];

// Slow drift directions for the Ken Burns effect, cycled per slide
const KB_ORIGINS = ["center", "left top", "right bottom", "right top", "left bottom"];

const pad = (n) => String(n).padStart(2, "0");

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(() =>
    typeof window !== "undefined" && window.matchMedia
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );

  useEffect(() => {
    if (!window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e) => setReduced(e.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  return reduced;
}

/* ------------------------------------------------------------------ */
/* Scoped styles                                                       */
/* ------------------------------------------------------------------ */

const STYLES = `
@keyframes km-progress { from { transform: scaleX(0); } to { transform: scaleX(1); } }
@keyframes km-kenburns { from { transform: scale(1.14); } to { transform: scale(1); } }
@keyframes km-rise {
  from { transform: translateY(105%); opacity: 0; }
  to   { transform: translateY(0);    opacity: 1; }
}
@keyframes km-fade-up {
  from { opacity: 0; transform: translateY(28px); }
  to   { opacity: 1; transform: none; }
}
@keyframes km-shine {
  from { transform: translateX(-130%) skewX(-20deg); }
  to   { transform: translateX(260%) skewX(-20deg); }
}

.km-kb      { animation: km-kenburns ${SLIDE_DURATION + 2500}ms ease-out forwards; will-change: transform; }
.km-rise    { animation: km-rise 0.6s cubic-bezier(.2,.8,.2,1) both; }
.km-fade-up { animation: km-fade-up 0.9s cubic-bezier(.2,.8,.2,1) both; }

.km-shine { position: relative; overflow: hidden; }
.km-shine::after {
  content: ""; position: absolute; inset: 0; width: 40%;
  background: linear-gradient(90deg, transparent, rgba(0,0,128,.15), transparent);
  transform: translateX(-130%) skewX(-20deg); pointer-events: none;
}
.km-shine:hover::after { animation: km-shine 0.9s ease; }

@media (prefers-reduced-motion: reduce) {
  .km-kb, .km-rise, .km-fade-up, .km-shine::after { animation: none !important; }
}
`;

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

export default function Hero({ res }) {
  const slides = res?.backgroundImage?.length ? res.backgroundImage : DEFAULT_SLIDES;
  const total = slides.length;
  const hasMultiple = total > 1;

  const reducedMotion = usePrefersReducedMotion();

  const [current, setCurrent] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);
  const [loaded, setLoaded] = useState({});

  const touchStartX = useRef(null);

  // Reduced-motion users get no autoplay (WCAG 2.2.2); they can still navigate.
  const paused = !hasMultiple || hovered || userPaused || tabHidden || reducedMotion;

  /* ---------- navigation ---------- */
  const goTo = useCallback(
    (i) => {
      if (!total) return;
      setCurrent(((i % total) + total) % total);
    },
    [total]
  );
  const next = useCallback(() => setCurrent((c) => (total ? (c + 1) % total : 0)), [total]);
  const prev = useCallback(() => setCurrent((c) => (total ? (c - 1 + total) % total : 0)), [total]);

  // Keep index valid if the CMS list shrinks
  useEffect(() => {
    if (current >= total) setCurrent(0);
  }, [total, current]);

  // Pause when the tab is in the background
  useEffect(() => {
    const onVis = () => setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  // Preload the next image so transitions never flash
  useEffect(() => {
    if (!hasMultiple) return;
    const url = slides[(current + 1) % total]?.url;
    if (url) {
      const img = new Image();
      img.src = url;
    }
  }, [current, total, hasMultiple, slides]);

  /* ---------- input ---------- */
  const onKeyDown = (e) => {
    if (!hasMultiple) return;
    if (e.key === "ArrowRight") { e.preventDefault(); next(); }
    if (e.key === "ArrowLeft")  { e.preventDefault(); prev(); }
  };

  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e) => {
    if (touchStartX.current == null || !hasMultiple) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > SWIPE_THRESHOLD) (dx < 0 ? next : prev)();
    touchStartX.current = null;
  };

  return (
    <section
      className="relative w-full h-[88svh] md:h-screen min-h-[640px] overflow-hidden bg-[#000040] mt-27 select-none"
      role="region"
      aria-roledescription="carousel"
      aria-label="KM Group featured destinations"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onKeyDown={onKeyDown}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <style>{STYLES}</style>

      {/* ============ Slides (crossfade + Ken Burns) ============ */}
      <div className="absolute inset-0 z-0">
        {total === 0 && (
          <div className="absolute inset-0 bg-gradient-to-br from-[#000080] via-[#0b1a5c] to-[#000030]" />
        )}

        {slides.map((slide, idx) => {
          const isActive = idx === current;
          return (
            <div
              key={slide.url || idx}
              className={`absolute inset-0 transition-opacity duration-[1400ms] ease-in-out ${
                isActive ? "opacity-100" : "opacity-0"
              }`}
              aria-hidden={!isActive}
              role="group"
              aria-roledescription="slide"
              aria-label={`${idx + 1} of ${total}`}
            >
              {!loaded[idx] && (
                <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-[#0b1a5c] to-[#1e293b]" />
              )}
              <img
                src={slide.url}
                alt={slide.title || `KM Group destination ${idx + 1}`}
                loading={idx === 0 ? "eager" : "lazy"}
                fetchpriority={idx === 0 ? "high" : "auto"}
                decoding="async"
                draggable={false}
                onLoad={() => setLoaded((l) => (l[idx] ? l : { ...l, [idx]: true }))}
                // Re-keying restarts the zoom each time the slide becomes active
                key={isActive ? `kb-${current}` : `idle-${idx}`}
                className={`h-full w-full object-cover ${isActive ? "km-kb" : ""}`}
                style={{ transformOrigin: KB_ORIGINS[idx % KB_ORIGINS.length] }}
              />
            </div>
          );
        })}
      </div>

      {/* ============ Overlays ============ */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-black/20 via-black/10 to-black/50" />
      <div className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,40,0.5)_100%)]" />

      {/* ============ Content: KM GROUP + button ============ */}
      <div className="relative z-20 flex h-full items-center justify-center px-4 pb-24 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          <div className="km-fade-up" style={{ animationDelay: "150ms" }}>
            <div className="km-shine  rounded-xl  px-6 py-3transition-transform duration-500 hover:rotate-0 hover:scale-[1.03]">
              <p className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl 2xl:text-6xl font-black uppercase tracking-wide text-[#FFFFFF]">
                KM GROUP LIMITED
              </p>
            </div>
          </div>

          <div className="km-fade-up mt-10 sm:mt-12" style={{ animationDelay: "400ms" }}>
            <Link
              href={res?.buttonLink || "/about-us"}
              className="group/cta inline-flex items-center gap-3 rounded-full border-2 border-[#000080] bg-[#000080] px-5 py-1.5 sm:px-5 sm:py-2 text-sm sm:text-base lg:text-lg font-semibold text-white shadow-[0_15px_40px_-10px_rgba(0,0,128,0.8)] transition-all duration-300 hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-[#000080] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/60 cursor-pointer"
            >
              {res?.buttonText || "Find out more"}
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 transition-all duration-300 group-hover/cta:translate-x-1 group-hover/cta:bg-[#000080] group-hover/cta:text-white">
                <IoIosArrowForward size={16} />
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* ============ Side arrows (desktop) ============ */}
      {hasMultiple && (
        <>
          <button
            type="button"
            onClick={prev}
            aria-label="Previous slide"
            className="group/arrow absolute left-4 lg:left-8 top-1/2 z-30 hidden md:flex h-12 w-12 lg:h-14 lg:w-14 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-white hover:text-[#000080] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/60"
          >
            <IoIosArrowBack size={24} className="transition-transform group-hover/arrow:-translate-x-0.5" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next slide"
            className="group/arrow absolute right-4 lg:right-8 top-1/2 z-30 hidden md:flex h-12 w-12 lg:h-14 lg:w-14 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-white hover:text-[#000080] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/60"
          >
            <IoIosArrowForward size={24} className="transition-transform group-hover/arrow:translate-x-0.5" />
          </button>
        </>
      )}

      {/* ============ Bottom control bar ============ */}
      {hasMultiple && (
        <div className="absolute inset-x-0 bottom-0 z-30 px-4 pb-6 sm:px-8 sm:pb-8 lg:px-12">
          <div className="mx-auto flex max-w-7xl items-end justify-between gap-6">
            {/* Counter */}
            <div className="flex items-baseline gap-2 font-mono text-white" aria-live="polite" aria-atomic="true">
              <span className="inline-block overflow-hidden">
                <span key={`n-${current}`} className="km-rise inline-block text-2xl sm:text-3xl font-bold">
                  {pad(current + 1)}
                </span>
              </span>
              <span className="text-sm text-white/50">/ {pad(total)}</span>
            </div>

            {/* Progress segments + play/pause */}
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="flex items-center gap-1.5 sm:gap-2">
                {slides.map((_, idx) => {
                  const isActive = idx === current;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => goTo(idx)}
                      aria-label={`Go to slide ${idx + 1}`}
                      aria-current={isActive ? "true" : undefined}
                      className="group/seg flex h-6 items-center focus-visible:outline-none"
                    >
                      <span
                        className={`relative block h-1 overflow-hidden rounded-full bg-white/25 transition-all duration-500 group-hover/seg:bg-white/45 group-focus-visible/seg:ring-2 group-focus-visible/seg:ring-white ${
                          isActive ? "w-12 sm:w-16" : "w-5 sm:w-8"
                        }`}
                      >
                        <span
                          key={isActive ? `active-${current}` : "idle"}
                          className="absolute inset-0 origin-left rounded-full bg-white"
                          style={
                            isActive && !reducedMotion
                              ? {
                                  animation: `km-progress ${SLIDE_DURATION}ms linear forwards`,
                                  animationPlayState: paused ? "paused" : "running",
                                }
                              : { transform: `scaleX(${isActive || idx < current ? 1 : 0})` }
                          }
                          onAnimationEnd={
                            isActive
                              ? (e) => e.animationName === "km-progress" && next()
                              : undefined
                          }
                        />
                      </span>
                    </button>
                  );
                })}
              </div>

              {!reducedMotion && (
                <button
                  type="button"
                  onClick={() => setUserPaused((p) => !p)}
                  aria-label={userPaused ? "Play slideshow" : "Pause slideshow"}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-md transition-colors hover:bg-white hover:text-[#000080] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  {userPaused ? <IoIosPlay size={16} /> : <IoIosPause size={16} />}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}


