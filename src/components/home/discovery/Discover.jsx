import React from "react";
import { IoIosArrowForward, IoMdCheckmark, IoMdPin, IoMdDocument } from "react-icons/io";
import Reveal from "../../Reveal";
import FadeInImage from "../../FadeInImage";
import Link from "../../LinkComponent";

const DEFAULT_IMAGE =
  "https://res.cloudinary.com/dwkivuqts/image/upload/v1750388539/img19_peizvu.jpg";

// Taken from the section's own copy; override with res.features from the CMS
const DEFAULT_FEATURES = [
  "Visa application support",
  "Guided tours of Paris and nearby EU cities",
  "Local experiences that feel like home",
];

const STYLES = `
@keyframes discover-float {
  0%, 100% { transform: translateY(0); }
  50%      { transform: translateY(-12px); }
}
.discover-float { animation: discover-float 5s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .discover-float { animation: none; } }
`;

// One layout for the button no matter what LinkComponent renders around it:
// the flex row lives on an inner <span>, so the label and arrow always sit
// on one line, side by side, centred.
const CtaContent = ({ label }) => (
  <span className="flex items-center justify-center gap-3 whitespace-nowrap">
    <span>{label}</span>
    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/15 transition-all duration-300 group-hover:translate-x-1 group-hover:bg-[#000080] group-hover:text-white">
      <IoIosArrowForward size={16} />
    </span>
  </span>
);

const ctaClass =
  "group inline-block rounded-full border-2 border-[#000080] bg-[#000080] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_15px_35px_-12px_rgba(0,0,128,0.7)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-[#000080] sm:text-base";

function Discover({ res }) {
  const features = res?.features?.length ? res.features : DEFAULT_FEATURES;
  const buttonHref = res?.buttonLink || "#homecontact";
  const buttonText = res?.buttonText || "Contact Us";
  const isHashLink = buttonHref.startsWith("#");

  // In-page anchors scroll smoothly and leave room for the fixed header
  const scrollToHash = (e) => {
    const target = document.querySelector(buttonHref);
    if (!target) return;
    e.preventDefault();
    const headerOffset = window.innerWidth >= 1024 ? 108 : 100;
    const top = target.getBoundingClientRect().top + window.scrollY - headerOffset - 16;
    window.scrollTo({ top, behavior: "smooth" });
    history.replaceState(null, "", buttonHref);
  };

  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-br from-[#eef1ff] via-[#f6f7ff] to-[#e3e8fb] px-4 py-10 text-[#000080] sm:px-6 md:py-10 lg:px-8">
      <style>{STYLES}</style>

      {/* Faint grid, fading out toward the edges */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:linear-gradient(to_right,rgba(0,0,128,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,128,0.06)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
      />

      {/* Colour glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-20 h-[28rem] w-[28rem] rounded-full bg-[#000080]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-blue-400/20 blur-3xl"
      />

      {/* Thin navy lines marking the section's top and bottom edges */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#000080]/20 to-transparent" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#000080]/20 to-transparent" />

      <div className="relative mx-auto flex max-w-7xl flex-col-reverse items-center gap-16 lg:flex-row lg:gap-20">
        {/* ============ Text ============ */}
        <div className="w-full text-center lg:w-1/2 lg:text-left">
          <Reveal delay={0.1}>
            <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-white px-4 shadow-sm ring-1 ring-[#000080]/10 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#000080]/80">
             
              {res?.eyebrow || "Discover Europe"}
            </span>
          </Reveal>

          <Reveal delay={0.25}>
            <h2 className="mb-5 font-roboto text-3xl font-black leading-tight tracking-tight">
              {res?.heading ||
                "Explore Paris, and the neighbouring EU cities with Kai and KM travel and tours"}
            </h2>
          </Reveal>

          <Reveal delay={0.4}>
            <p className="mx-auto mb-8 max-w-prose font-serif text-base leading-relaxed text-slate-600 md:text-lg lg:mx-0">
              {res?.subheading ||
                "Kai specialises in guiding Tanzanians through unforgettable journeys across France and neighboring EU cities, offering full support from visa application to local experiences that feel like home never missing a spot."}
            </p>
          </Reveal>

          <Reveal delay={0.55}>
            <ul className="mx-auto mb-10 flex max-w-md flex-col gap-3 text-left lg:mx-0">
              {features.map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#000080] text-white">
                    <IoMdCheckmark className="text-sm" />
                  </span>
                  <span className="text-sm font-semibold text-[#000080]/90 sm:text-base">{feature}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* CTA: not wrapped in Reveal, so it never slides in from the side */}
          <div className="flex justify-center lg:justify-start">
            {isHashLink ? (
              <a href={buttonHref} onClick={scrollToHash} className={ctaClass}>
                <CtaContent label={buttonText} />
              </a>
            ) : (
              <Link href={buttonHref} isWhatsApp={false} className={ctaClass}>
                <CtaContent label={buttonText} />
              </Link>
            )}
          </div>
        </div>

        {/* ============ Image ============ */}
        {/* Decorations and the floating card live OUTSIDE Reveal, so
            Reveal's wrapper can't clip or flatten them. */}
        <div className="relative w-full pb-8 pl-2 pr-6 sm:pl-10 lg:w-1/2">
          <div className="relative mx-auto max-w-xl lg:max-w-none">
            {/* Offset navy frame */}
            <div
              aria-hidden="true"
              className="absolute -bottom-4 -right-4 h-full w-full rounded-[2rem] border-2 border-[#000080]/15 sm:-bottom-6 sm:-right-6"
            />
            {/* Dot pattern */}
            <div
              aria-hidden="true"
              className="absolute -left-6 -top-6 hidden h-28 w-28 bg-[radial-gradient(#000080_1.5px,transparent_1.5px)] opacity-20 [background-size:14px_14px] sm:block"
            />

            <Reveal delay={0.2}>
              <div className="group relative aspect-[4/5] overflow-hidden rounded-[2rem] sm:aspect-[5/4] lg:aspect-[4/5]">
                <FadeInImage
                  src={res?.image || DEFAULT_IMAGE}
                  alt={res?.imageAlt || "Exploring Paris and nearby EU cities"}
                  className="h-full w-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#000040]/50 via-transparent to-transparent" />

                {/* Location chip */}
                <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-white/90 px-3.5 py-2 text-xs font-bold text-[#000080] shadow-lg backdrop-blur-md sm:left-6 sm:top-6 sm:text-sm">
                  <IoMdPin className="text-base" />
                  {res?.locationLabel || "Paris & EU cities"}
                </div>
              </div>
            </Reveal>

            {/* Floating card: overlaps the photo's bottom-left corner and bobs gently */}
            <div className="discover-float absolute -bottom-8 -left-2 z-20 sm:-left-10 sm:bottom-12">
              <div className="flex items-center gap-3 rounded-2xl bg-white p-3 pr-5 shadow-[0_25px_50px_-12px_rgba(0,0,64,0.45)] ring-1 ring-[#000080]/10">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#000080] text-white">
                  <IoMdDocument className="text-xl" />
                </span>
                <div className="text-left">
                  <p className="whitespace-nowrap text-sm font-bold leading-tight text-[#000080]">
                    {res?.cardTitle || "Full visa support"}
                  </p>
                  <p className="whitespace-nowrap text-xs text-slate-500">
                    {res?.cardText || "From application to arrival"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Discover;