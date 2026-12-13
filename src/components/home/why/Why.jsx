import React, { useState, useId } from "react";
import { IoIosArrowForward, IoIosArrowDown, IoMdGlobe, IoMdChatbubbles, IoMdAirplane } from "react-icons/io";
import Reveal from "../../Reveal";
import FadeInImage from "../../FadeInImage";
import Link from "../../LinkComponent";

const DEFAULT_IMAGE =
  "https://res.cloudinary.com/dwkivuqts/image/upload/v1750389279/img11_rlgher.jpg";

const DEFAULT_BODY =
  "With firsthand experience living, working, and studying across France, Scandinavia, and other EU cities, Kai brings unmatched insight into what Tanzanian travelers truly need abroad.\n\nFluent in Swahili, English, and French, Kai offers warm, personalized support from the moment you start your visa process to the day you land in Europe. Whether it's your first international trip or your fifth, KM Travel & Tours makes you feel informed, prepared, and right at home anywhere in Europe.\n\nFrom Tanzania to Europe—travel confidently, travel with Kai.";

// Pulled from the section's own copy; override with whySection.highlights
const DEFAULT_HIGHLIGHTS = [
  { icon: IoMdGlobe, title: "Lived it", text: "France, Scandinavia & the EU" },
  { icon: IoMdChatbubbles, title: "3 languages", text: "Swahili, English, French" },
  { icon: IoMdAirplane, title: "End to end", text: "From visa to landing" },
];

const STYLES = `
@keyframes why-float {
  0%, 100% { transform: translateY(0); }
  50%      { transform: translateY(-12px); }
}
.why-float { animation: why-float 5s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .why-float { animation: none; } }
`;

const ctaClass =
  "group inline-block rounded-full border-2 border-[#000080] bg-[#000080] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_15px_35px_-12px_rgba(0,0,128,0.7)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-[#000080] sm:text-base";

const CtaContent = ({ label }) => (
  <span className="flex items-center justify-center gap-3 whitespace-nowrap">
    <span>{label}</span>
    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/15 transition-all duration-300 group-hover:translate-x-1 group-hover:bg-[#000080] group-hover:text-white">
      <IoIosArrowForward size={16} />
    </span>
  </span>
);

function Why({ data }) {
  const res = data?.whySection;
  const [isExpanded, setIsExpanded] = useState(false);
  const moreId = useId();

  const heading = res?.heading || "WHY CHOOSE KM TRAVEL AND TOUR";
  const body = res?.subheading || DEFAULT_BODY;
  const buttonHref = res?.buttonLink || "#homecontact";
  const buttonText = res?.buttonText || "Contact Us";
  const highlights = res?.highlights?.length ? res.highlights : DEFAULT_HIGHLIGHTS;

  // "WHY CHOOSE KM TRAVEL AND TOUR" → "WHY CHOOSE" / "KM TRAVEL AND TOUR"
  const kmIndex = heading.indexOf("KM");
  const headingLead = kmIndex > 0 ? heading.slice(0, kmIndex).trim() : heading;
  const headingBrand = kmIndex > 0 ? heading.slice(kmIndex) : null;

  // First paragraph always shows; the middle ones expand; a short closing
  // line is treated as the tagline and always shows.
  const paragraphs = body.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
  const lead = paragraphs[0] || "";
  let more = paragraphs.slice(1);
  let tagline = null;
  if (more.length && more[more.length - 1].length <= 90) {
    tagline = more[more.length - 1];
    more = more.slice(0, -1);
  }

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
    <section className="w-full overflow-hidden bg-white py-16 text-[#000080] md:py-24">
      <style>{STYLES}</style>

      <div className="mx-auto flex max-w-7xl flex-col-reverse items-center gap-16 px-4 sm:px-6 md:flex-row lg:gap-20 lg:px-8">
        {/* ============ Image ============ */}
        <div className="relative w-full pb-8 pl-6 pr-2 sm:pr-10 md:w-1/2">
          <div className="relative mx-auto max-w-xl md:max-w-none">
            {/* Offset frame (mirrors Discover) */}
            <div
              aria-hidden="true"
              className="absolute -bottom-4 -left-4 h-full w-full rounded-[2rem] border-2 border-[#000080]/15 sm:-bottom-6 sm:-left-6"
            />
            {/* Dot pattern */}
            <div
              aria-hidden="true"
              className="absolute -right-6 -top-6 hidden h-28 w-28 bg-[radial-gradient(#000080_1.5px,transparent_1.5px)] opacity-20 [background-size:14px_14px] sm:block"
            />

            <Reveal delay={0.2}>
              <div className="group relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-[0_30px_70px_-25px_rgba(0,0,64,0.5)] sm:aspect-[5/4] md:aspect-[4/5]">
                <FadeInImage
                  src={res?.image || DEFAULT_IMAGE}
                  alt={res?.imageAlt || "Travelling in Europe with KM Travel & Tours"}
                  className="h-full w-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#000040]/55 via-transparent to-transparent" />

                {/* Route caption on the photo */}
                <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 p-5 text-white sm:p-6">
                  <span className="text-sm font-bold sm:text-base">Tanzania</span>
                  <span className="relative h-px flex-1 border-t border-dashed border-white/60">
                    <IoMdAirplane className="absolute -top-2.5 left-1/2 -translate-x-1/2 rotate-90 text-lg" />
                  </span>
                  <span className="text-sm font-bold sm:text-base">Europe</span>
                </div>
              </div>
            </Reveal>

            {/* Floating language card */}
            <div className="why-float absolute -right-2 -top-6 z-20 sm:-right-10 sm:top-12">
              <div className="rounded-2xl bg-white p-4 shadow-[0_25px_50px_-12px_rgba(0,0,64,0.45)] ring-1 ring-[#000080]/10">
                <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#000080]/55">
                  We speak
                </p>
                <div className="flex gap-1.5">
                  {["SW", "EN", "FR"].map((lang) => (
                    <span
                      key={lang}
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-[#000080] text-xs font-bold text-white"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ============ Text ============ */}
        <div className="w-full text-center md:w-1/2 md:text-left">
          <Reveal delay={0.1}>
           
          </Reveal>

          <Reveal delay={0.25}>
            <h2 className="mb-6 font-roboto text-3xl font-black leading-tight tracking-tight">
              {headingLead}
              {headingBrand && (
                <>
                  <br className="hidden md:block" /> {headingBrand}
                </>
              )}
            </h2>
          </Reveal>

          <Reveal delay={0.4}>
            <div className="mx-auto max-w-prose text-left md:mx-0">
              <p className="text-base leading-relaxed text-slate-600 md:text-lg">{lead}</p>

              {more.length > 0 && (
                <div
                  id={moreId}
                  className={`grid transition-[grid-template-rows,opacity] duration-500 ease-in-out ${
                    isExpanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    {more.map((para, i) => (
                      <p key={i} className="mt-4 text-base leading-relaxed text-slate-600 md:text-lg">
                        {para}
                      </p>
                    ))}
                  </div>
                </div>
              )}

              {more.length > 0 && (
                <button
                  type="button"
                  onClick={() => setIsExpanded((v) => !v)}
                  aria-expanded={isExpanded}
                  aria-controls={moreId}
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-[#000080] underline-offset-4 transition hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#000080]/30"
                >
                  {isExpanded ? "Read less" : "Read more"}
                  <IoIosArrowDown
                    className={`transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`}
                  />
                </button>
              )}

              {tagline && (
                <p className="mt-6 border-l-4 border-[#000080] pl-4 font-serif text-lg italic text-[#000080]">
                  {tagline}
                </p>
              )}
            </div>
          </Reveal>

          {/* Highlights */}
          <Reveal delay={0.55}>
            <ul className="mx-auto mt-8 grid max-w-xl grid-cols-1 gap-3 text-left sm:grid-cols-3 md:mx-0">
              {highlights.map(({ icon: Icon = IoMdGlobe, title, text }) => (
                <li
                  key={title}
                  className="group flex items-center gap-3 rounded-2xl bg-white p-3 ring-1 ring-[#000080]/10 transition hover:-translate-y-0.5 hover:shadow-[0_15px_30px_-15px_rgba(0,0,64,0.35)] sm:flex-col sm:items-start sm:p-4"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#000080]/[0.07] text-[#000080] transition-colors group-hover:bg-[#000080] group-hover:text-white">
                    <Icon className="text-xl" />
                  </span>
                  <span>
                    <span className="block text-sm font-bold">{title}</span>
                    <span className="block text-xs leading-snug text-slate-500">{text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* CTA (outside Reveal so it never slides in sideways) */}
          <div className="mt-10 flex justify-center md:justify-start">
            {buttonHref.startsWith("#") ? (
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
      </div>
    </section>
  );
}

export default Why;