import React from "react";
import { motion } from "framer-motion";
import { IoMdAirplane, IoMdCube, IoMdSchool, IoMdBed, IoMdCall, IoIosArrowForward } from "react-icons/io";
import { FaWhatsapp } from "react-icons/fa";

const DEFAULT_IMAGE = "https://res.cloudinary.com/dwkivuqts/image/upload/v1750398324/about_n1mhi4.jpg";

const PHONE_DISPLAY = "+33 7 71 94 87 86";
const PHONE_TEL = "+33771948786";
const WHATSAPP_URL =
  "https://wa.me/33771948786?text=" + encodeURIComponent("Hello KM Group, I would like to know more about your services.");

// The four areas named in the description; override with data.services
const DEFAULT_SERVICES = [
  { label: "Travel", icon: IoMdAirplane },
  { label: "Logistics", icon: IoMdCube },
  { label: "Education", icon: IoMdSchool },
  { label: "Hospitality", icon: IoMdBed },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut", delay },
  viewport: { once: true, margin: "-80px" },
});

const STYLES = `
@keyframes about-float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
.about-float { animation: about-float 5s ease-in-out infinite; }
.about-float-slow { animation: about-float 6.5s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .about-float, .about-float-slow { animation: none; } }
`;

const UnchartedBoundlessSection = ({ data }) => {
  const description =
    data?.description ||
    "KM Group is a French-Tanzanian enterprise founded by Kai Maembe, a Tanzanian entrepreneur based in France. The group bridges two worlds—bringing global standards and local insight together to deliver trusted, people-centered services across travel, logistics, education, and hospitality.";
  const subdescription =
    data?.subdescription ||
    "With operations rooted in both Tanzania and Europe, KM Group is built on cross-cultural experience, integrity, and a commitment to quality.";

  const services = data?.services?.length
    ? data.services.map((s, i) =>
        typeof s === "string" ? { label: s, icon: DEFAULT_SERVICES[i % DEFAULT_SERVICES.length].icon } : s
      )
    : DEFAULT_SERVICES;

  return (
    <section className="relative isolate overflow-hidden bg-white py-16 sm:py-24 lg:py-28">
      <style>{STYLES}</style>

      {/* Soft decoration */}
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-1/4 -z-10 h-[28rem] w-[28rem] rounded-full bg-[#000080]/[0.05] blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 bottom-0 -z-10 h-80 w-80 rounded-full bg-blue-400/10 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
          {/* ============ Image ============ */}
          <motion.div {...fadeUp(0.1)} className="relative px-2 pb-10 pt-6 sm:px-6">
            {/* Offset outline with the same signature corners */}
            <div
              aria-hidden="true"
              className="absolute inset-x-6 bottom-4 top-10 rounded-br-[100px] rounded-tl-[100px] border-2 border-[#000080]/15 sm:inset-x-10 sm:rounded-br-[150px] sm:rounded-tl-[150px]"
              style={{ transform: "translate(18px, 18px)" }}
            />
            {/* Dot pattern */}
            <div
              aria-hidden="true"
              className="absolute -top-2 right-0 hidden h-28 w-28 bg-[radial-gradient(#000080_1.5px,transparent_1.5px)] opacity-20 [background-size:14px_14px] sm:block"
            />

            <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-br-[100px] rounded-tl-[100px] shadow-[0_35px_70px_-25px_rgba(0,0,64,0.5)] sm:rounded-br-[150px] sm:rounded-tl-[150px] lg:aspect-[4/5] xl:aspect-[5/6]">
              <img
                src={data?.image || DEFAULT_IMAGE}
                alt={data?.imageAlt || "KM Group: travel and tours between Tanzania and Europe"}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#000040]/40 via-transparent to-transparent" />
            </div>

            {/* Floating card: two countries */}
            <div className="about-float absolute -bottom-2 left-0 z-10 sm:left-2">
              <div className="flex items-center gap-3 rounded-2xl bg-white p-3 pr-5 shadow-[0_25px_50px_-12px_rgba(0,0,64,0.45)] ring-1 ring-[#000080]/10">
                <div className="flex -space-x-2">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#000080] text-xs font-bold text-white ring-2 ring-white">
                    TZ
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-500 text-xs font-bold text-white ring-2 ring-white">
                    FR
                  </span>
                </div>
                <div>
                  <p className="whitespace-nowrap text-sm font-bold leading-tight text-[#000080]">
                    {data?.cardTitle || "Two homes, one team"}
                  </p>
                  <p className="whitespace-nowrap text-xs text-slate-500">
                    {data?.cardText || "Tanzania & Europe"}
                  </p>
                </div>
              </div>
            </div>

            {/* Floating badge: founder */}
            <div className="about-float-slow absolute right-0 top-0 z-10 sm:right-4">
              <div className="rounded-2xl bg-[#000080] px-4 py-3 text-white shadow-[0_20px_40px_-12px_rgba(0,0,128,0.6)]">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-blue-200">Founded by</p>
                <p className="text-sm font-bold">{data?.founder || "Kai Maembe"}</p>
              </div>
            </div>
          </motion.div>

          {/* ============ Text ============ */}
          <div className="text-center lg:text-left">
            {/* <motion.div {...fadeUp(0.05)}>
              <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#000080]/[0.06] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#000080]/80">
                <span className="h-1.5 w-1.5 rounded-full bg-[#000080]" />
                {data?.title || "KM Group"}
              </span>
            </motion.div> */}

            <motion.h2
              {...fadeUp(0.15)}
              className="mb-6 font-roboto text-3xl font-black leading-tight tracking-tight text-[#000080] md:text-4xl"
            >
              {data?.heading || "Bridging Tanzania and Europe"}
            </motion.h2>

            <motion.div {...fadeUp(0.25)} className="mx-auto max-w-xl space-y-4 text-base leading-relaxed text-slate-600 md:text-lg lg:mx-0">
              <p>{description}</p>
              <p className="border-l-4 border-[#000080] pl-4 text-left font-medium text-[#000080]/85">
                {subdescription}
              </p>
            </motion.div>

            {/* Service pillars */}
            <motion.ul {...fadeUp(0.35)} className="mx-auto mt-8 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-4 lg:mx-0">
              {services.map(({ label, icon: Icon = IoMdAirplane }) => (
                <li
                  key={label}
                  className="group flex flex-col items-center gap-2 rounded-2xl bg-white p-4 text-center ring-1 ring-[#000080]/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_15px_30px_-15px_rgba(0,0,64,0.35)]"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#000080]/[0.07] text-[#000080] transition-colors group-hover:bg-[#000080] group-hover:text-white">
                    <Icon className="text-xl" />
                  </span>
                  <span className="text-sm font-bold text-[#000080]">{label}</span>
                </li>
              ))}
            </motion.ul>

            {/* Contact actions */}
            <motion.div
              {...fadeUp(0.45)}
              className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start"
            >
              <a
                href={`tel:${PHONE_TEL}`}
                className="group flex w-full items-center gap-4 rounded-2xl bg-white px-5 py-3.5 shadow-[0_15px_35px_-15px_rgba(0,0,64,0.35)] ring-1 ring-[#000080]/10 transition-all duration-300 hover:-translate-y-0.5 hover:ring-[#000080]/30 sm:w-auto"
              >
                <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#000080] text-white">
                  <span className="absolute inset-0 animate-ping rounded-full bg-[#000080]/30 [animation-duration:2.5s]" />
                  <IoMdCall className="relative text-xl" />
                </span>
                <span className="text-left">
                  <span className="block text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
                    Call our experts
                  </span>
                  <span className="block text-lg font-bold tabular-nums text-[#000080]">{PHONE_DISPLAY}</span>
                </span>
              </a>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex w-full items-center justify-center gap-3 rounded-full border-2 border-[#000080] bg-[#000080] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_15px_35px_-12px_rgba(0,0,128,0.7)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-[#000080] sm:w-auto sm:text-base"
              >
                <span className="flex items-center gap-3 whitespace-nowrap">
                  <FaWhatsapp className="text-lg" />
                  Chat on WhatsApp
                  <IoIosArrowForward className="transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UnchartedBoundlessSection;