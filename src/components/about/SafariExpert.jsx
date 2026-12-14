import React, { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { IoMdRocket, IoMdEye, IoMdCheckmarkCircle } from "react-icons/io";
import kms from "../../assets/kms.png";
import kml from "../../assets/kml.png";
import kmb from "../../assets/kmb.png";
import kmt from "../../assets/kmt.png";

const DEFAULT_VALUES = [
  {
    id: 1,
    title: "Our Mission",
    description:
      "To deliver reliable, inclusive, and forward-thinking services that connect people and create opportunity across Tanzania and France.",
  },
  {
    id: 2,
    title: "Our Vision",
    description:
      "To be a trusted cross-cultural brand known for excellence, impact, and connection—locally grounded, globally minded.",
  },
];

const DEFAULT_DIVISIONS = [
  {
    id: 1,
    title: "KM Travel & Tours",
    description:
      "Tailored travel experiences for Tanzanians exploring Europe, especially France and neighboring countries, with full support from visa to airport pick-up.",
  },
  {
    id: 2,
    title: "KM Logistics",
    description: "Reliable freight and cargo solutions connecting local and regional markets.",
  },
  {
    id: 3,
    title: "KM Kiswahili Institute",
    description:
      "A center dedicated to promoting the Swahili language and Tanzanian culture to global learners and researchers.",
  },
  {
    id: 4,
    title: "KM Bahari Beach Holiday Home",
    description: "A tranquil coastal escape offering personalized accommodation on Tanzania's beautiful shores.",
  },
];

// Local logos, in the same order as the divisions
const LOCAL_LOGOS = [kmt, kml, kms, kmb];
const VALUE_ICONS = [IoMdRocket, IoMdEye];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut", delay },
  viewport: { once: true, margin: "-60px" },
});

const SafariExpert = ({ data }) => {
  const sectionRef = useRef(null);

  // Mouse spotlight via CSS variables, so moving the mouse
  // doesn't re-render the whole section (the old version did, on every pixel).
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || window.matchMedia?.("(hover: none)").matches) return;
    let frame;
    const onMove = (e) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        el.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
        el.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
      });
    };
    el.addEventListener("mousemove", onMove);
    return () => {
      el.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  const values = data?.valueSection?.length ? data.valueSection : DEFAULT_VALUES;
  const divisions = (data?.whoweareSection?.service?.length ? data.whoweareSection.service : DEFAULT_DIVISIONS).map(
    (item, idx) => ({ ...item, logo: LOCAL_LOGOS[idx] ?? (typeof item.icon === "string" ? item.icon : null) })
  );
  const bottomText =
    data?.whoweareSection?.bottomtext ||
    "Our team works across continents to create value, build connections, and support community development through everything we do.";

  return (
    <section
      ref={sectionRef}
      className="relative isolate overflow-hidden bg-gradient-to-br from-slate-50 via-white to-[#eef1ff] px-4 py-16 sm:px-6 md:py-12 lg:px-8"
      style={{ "--spot-x": "50%", "--spot-y": "20%" }}
    >
      {/* ===== Background ===== */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-60 transition-opacity"
        style={{
          background:
            "radial-gradient(600px circle at var(--spot-x) var(--spot-y), rgba(96,165,250,0.18), transparent 60%)",
        }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 top-10 -z-10 h-96 w-96 rounded-full bg-blue-400/10 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-24 bottom-20 -z-10 h-80 w-80 rounded-full bg-[#000080]/[0.07] blur-3xl" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 [background-image:linear-gradient(to_right,rgba(0,0,128,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,128,0.05)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_70%_50%_at_50%_0%,black_40%,transparent_100%)]"
      />

      <div className="mx-auto max-w-7xl">
        {/* ============ Header ============ */}
        <div className="mx-auto mb-2 max-w-3xl text-center md:mb-16">
          <motion.span
            {...fadeUp(0)}
            className="mb-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-1 text-xs font-bold uppercase tracking-[0.18em] text-[#000080]/80 shadow-sm ring-1 ring-[#000080]/10"
          >
                       {data?.whoweareSection?.label || "Who We Are"}
          </motion.span>
          <motion.h2
            {...fadeUp(0.1)}
            className="font-roboto text-3xl font-black leading-tight tracking-tight text-[#000080] md:text-4xl"
          >
            {data?.whoweareSection?.heading ? (
              data.whoweareSection.heading
            ) : (
              <>
                We operate through{" "}
                <span className="bg-gradient-to-r from-[#000080] to-blue-500 bg-clip-text text-transparent">
                  four key divisions
                </span>
              </>
            )}
          </motion.h2>
        </div>

        {/* ============ Divisions ============ */}
        <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {divisions.map((division, idx) => (
            <motion.li
              key={division.id ?? idx}
              {...fadeUp(0.1 + idx * 0.08)}
              className="group relative flex flex-col overflow-hidden rounded-3xl bg-white p-6 ring-1 ring-[#000080]/10 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_25px_50px_-20px_rgba(0,0,64,0.35)] hover:ring-[#000080]/25"
            >
              {/* Top accent bar that grows on hover */}
              <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-[#000080] to-blue-500 transition-transform duration-500 group-hover:scale-x-100" />

              <div className="mb-5 flex items-start justify-between">
                <span className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl bg-white shadow-[0_10px_25px_-10px_rgba(0,0,64,0.35)] ring-1 ring-[#000080]/10 transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-3">
                  {division.logo ? (
                    <img src={division.logo} alt={`${division.title} logo`} className="h-12 w-12 object-contain" />
                  ) : (
                    <IoMdCheckmarkCircle className="text-3xl text-[#000080]" />
                  )}
                </span>
                <span className="font-roboto text-3xl font-black text-[#000080]/10 transition-colors duration-500 group-hover:text-[#000080]/20">
                  {String(idx + 1).padStart(2, "0")}
                </span>
              </div>

              <h3 className="mb-2 text-lg font-bold leading-snug text-[#000080]">{division.title}</h3>
              <p className="text-sm leading-relaxed text-slate-600">{division.description}</p>
            </motion.li>
          ))}
        </ul>

        {/* ============ Mission & Vision ============ */}
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {values.map((value, idx) => {
            const Icon = VALUE_ICONS[idx % VALUE_ICONS.length];
            const dark = idx % 2 === 0;
            return (
              <motion.article
                key={value.id ?? idx}
                {...fadeUp(0.15 + idx * 0.1)}
                className={`group relative isolate overflow-hidden rounded-3xl p-8 transition-all duration-500 hover:-translate-y-1 sm:p-10 ${
                  dark
                    ? "bg-gradient-to-br from-[#000080] via-[#000066] to-[#00003a] text-white shadow-[0_30px_60px_-25px_rgba(0,0,128,0.7)]"
                    : "bg-white text-[#000080] ring-1 ring-[#000080]/10 shadow-[0_30px_60px_-30px_rgba(0,0,64,0.35)]"
                }`}
              >
                {/* Decorative rings */}
                <span
                  aria-hidden="true"
                  className={`absolute -right-16 -top-16 -z-10 h-56 w-56 rounded-full border-[24px] transition-transform duration-700 group-hover:scale-110 ${
                    dark ? "border-white/5" : "border-[#000080]/[0.04]"
                  }`}
                />
                {dark && (
                  <span aria-hidden="true" className="absolute -bottom-20 -left-10 -z-10 h-56 w-56 rounded-full bg-blue-400/25 blur-3xl" />
                )}

                <span
                  className={`mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110 ${
                    dark ? "bg-white/10 text-white ring-1 ring-white/20" : "bg-[#000080] text-white"
                  }`}
                >
                  {React.isValidElement(value.icon) ? value.icon : <Icon className="text-2xl" />}
                </span>

                <h3 className="mb-3 font-roboto text-2xl font-black">{value.title}</h3>
                <p className={`text-base leading-relaxed md:text-lg ${dark ? "text-blue-100/85" : "text-slate-600"}`}>
                  {value.description}
                </p>
              </motion.article>
            );
          })}
        </div>

        {/* ============ Closing line ============ */}
        <motion.div {...fadeUp(0.2)} className="mx-auto mt-14 max-w-3xl text-center">
          <div className="mx-auto mb-6 flex items-center justify-center gap-3" aria-hidden="true">
            <span className="h-px w-16 bg-gradient-to-r from-transparent to-[#000080]/30" />
            <span className="h-2 w-2 rotate-45 bg-[#000080]" />
            <span className="h-px w-16 bg-gradient-to-l from-transparent to-[#000080]/30" />
          </div>
          <p className="font-serif text-lg italic leading-relaxed text-[#000080]/85 md:text-xl">{bottomText}</p>
        </motion.div>
      </div>
    </section>
  );
};

export default SafariExpert;