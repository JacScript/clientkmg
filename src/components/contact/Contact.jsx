import React, { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaXTwitter, FaWhatsapp, FaInstagram } from "react-icons/fa6";
import { IoMdMail, IoMdPin, IoMdPerson, IoMdCall, IoMdChatboxes, IoMdText, IoMdCheckmark, IoMdSend } from "react-icons/io";
import emailjs from "@emailjs/browser";
import { toast } from "react-toastify";

const CONTACT = {
  email: "info@kaimaembe.com",
  whatsappDisplay: "+33 7 71 94 87 86",
  whatsappUrl: "https://wa.me/33771948786?text=" + encodeURIComponent("Hello KM Group, I have a question."),
  offices: [
    {
      label: "Tanzania",
      address: "14 Nakwambela Street, Bahari Beach, Dar Es Salaam",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=14+Nakwambela+Street,+Bahari+Beach,+Dar+Es+Salaam,+Tanzania",
    },
    {
      label: "France",
      address: "74 Rue Du Marechal Foch, 76350 Oissel",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=74+Rue+Du+Marechal+Foch,+76350+Oissel,+France",
    },
  ],
  socials: [
    { label: "WhatsApp", href: "https://wa.me/33771948786?text=Hello", icon: FaWhatsapp },
    { label: "Instagram", href: "https://instagram.com/kmgroup.travel_and_tours/", icon: FaInstagram },
    { label: "X", href: "#", icon: FaXTwitter },
  ],
};

// Asks Cloudinary for a resized copy in the best format each browser supports
// (AVIF/WebP/JPEG). Raw .avif files show as blank on older iPhones/Safari,
// and full-size originals load slowly.
const cld = (url, width) =>
  url.replace("/image/upload/", `/image/upload/f_auto,q_auto,c_limit,w_${width}/`);

// `position` controls which part of the photo stays visible when cropped
const PANEL_PHOTOS = [
  {
    label: "Paris",
    src: "https://res.cloudinary.com/dtl9dvdc8/image/upload/v1797175022/photo-1684095911812-e119e3e25562_pmvgl2.avif",
    position: "50% 30%", // keep the top of the Eiffel Tower in frame
  },
  {
    label: "Europe",
    src: "https://res.cloudinary.com/dtl9dvdc8/image/upload/v1797175023/photo-1723152720678-da4ee06f4505_epyq4o.avif",
    position: "50% 50%",
  },
  {
    label: "Tanzania",
    src: "https://res.cloudinary.com/dtl9dvdc8/image/upload/v1797175023/crispin-jones-OjRZ6WTghsY-unsplash_ofdc9w.jpg",
    position: "50% 50%",
  },
];
const PHOTO_MS = 5000;

const STYLES = `
@keyframes contact-kb { from { transform: scale(1); } to { transform: scale(1.12); } }
.contact-kb { animation: contact-kb 14s ease-in-out infinite alternate; }
@media (prefers-reduced-motion: reduce) { .contact-kb { animation: none; } }
`;

const fieldWrap =
  "group relative flex items-center rounded-2xl border border-[#000080]/15 bg-white transition focus-within:border-[#000080] focus-within:ring-4 focus-within:ring-[#000080]/10";
const fieldIcon =
  "pointer-events-none absolute left-4 text-lg text-[#000080]/40 transition-colors group-focus-within:text-[#000080]";
const fieldInput =
  "w-full rounded-2xl bg-transparent py-3.5 pl-11 pr-4 text-sm font-medium text-[#000080] placeholder:text-slate-400 outline-none border-0 focus:ring-0";

function Field({ icon: Icon, label, ...props }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-bold uppercase tracking-[0.12em] text-[#000080]/60">
        {label}
      </span>
      <span className={fieldWrap}>
        <Icon className={fieldIcon} />
        <input className={fieldInput} {...props} />
      </span>
    </label>
  );
}

function InfoRow({ icon: Icon, title, children, href }) {
  const Wrapper = href ? "a" : "div";
  return (
    <Wrapper
      {...(href ? { href, target: href.startsWith("http") ? "_blank" : undefined, rel: "noopener noreferrer" } : {})}
      className="group flex items-start gap-4 rounded-2xl p-3 -mx-3 transition-colors hover:bg-white/10"
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white ring-1 ring-white/15 transition-colors group-hover:bg-white group-hover:text-[#000080]">
        <Icon className="text-xl" />
      </span>
      <span className="min-w-0">
        <span className="block text-xs font-bold uppercase tracking-[0.14em] text-blue-200/80">{title}</span>
        <span className="mt-0.5 block text-sm font-medium leading-snug text-white">{children}</span>
      </span>
    </Wrapper>
  );
}

export default function ContactUs({ id }) {
  const form = useRef(null);
  const [status, setStatus] = useState("idle"); // idle | sending | sent
  const [photoIdx, setPhotoIdx] = useState(0);
  const [failed, setFailed] = useState({}); // label -> true if the image failed to load

  const photos = PANEL_PHOTOS.filter((p) => !failed[p.label]);
  const activeIdx = photos.length ? photoIdx % photos.length : 0;
  const markFailed = (label) => setFailed((f) => (f[label] ? f : { ...f, [label]: true }));

  // Rotate the panel photo; restarts the timer after a thumbnail click
  useEffect(() => {
    if (photos.length < 2) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setPhotoIdx((i) => (i + 1) % photos.length), PHOTO_MS);
    return () => clearInterval(id);
  }, [photoIdx, photos.length]);

  useEffect(() => {
    if (status !== "sent") return;
    const t = setTimeout(() => setStatus("idle"), 3000);
    return () => clearTimeout(t);
  }, [status]);

  const sendEmail = async (e) => {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_SERVICE_ID,
        import.meta.env.VITE_TEMPLATE_ID,
        form.current,
        import.meta.env.VITE_PUBLIC_KEY
      );
      toast.success("Message sent! We'll get back to you soon.");
      form.current.reset();
      setStatus("sent");
    } catch (error) {
      // Keep what they typed so they can retry
      toast.error("Failed to send message. Please try again.");
      console.error("Email sending failed:", error?.text || error);
      setStatus("idle");
    }
  };

  return (
    <section
      id={id}
      className="relative isolate scroll-mt-[100px] overflow-hidden bg-gradient-to-br from-[#eef1ff] via-[#f6f7ff] to-[#e3e8fb] py-8 md:py-16 lg:scroll-mt-[108px]"
    >
      <style>{STYLES}</style>

      {/* Background */}
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-32 -z-10 h-[28rem] w-[28rem] rounded-full bg-[#000080]/10 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 -left-24 -z-10 h-80 w-80 rounded-full bg-blue-400/20 blur-3xl" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="mx-auto mb-12 max-w-2xl text-center"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
        >
      
          <h2 className="mb-4 font-roboto text-3xl font-black leading-tight tracking-tight text-[#000080] md:text-4xl">
            Let's plan your next journey
          </h2>
          <p className="text-base leading-relaxed text-slate-600 md:text-lg">
            Questions about visas, tours or packages? Send us a message and we'll reply as soon as we can.
          </p>
        </motion.div>

        {/* Card */}
        <motion.div
          className="grid overflow-hidden rounded-[2rem] bg-white shadow-[0_40px_80px_-30px_rgba(0,0,64,0.35)] ring-1 ring-[#000080]/5 lg:grid-cols-5"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
          viewport={{ once: true }}
        >
          {/* ===== Info panel ===== */}
          <div className="relative isolate flex flex-col overflow-hidden bg-[#2f2f5a] p-8 text-white sm:p-10 lg:col-span-2">
            {/* Rotating destination photos */}
            {photos.map((photo, i) => (
              <img
                key={photo.label}
                src={cld(photo.src, 1400)}
                alt=""
                aria-hidden="true"
                loading={i === 0 ? "eager" : "lazy"}
                decoding="async"
                onError={() => markFailed(photo.label)}
                style={{ objectPosition: photo.position }}
                className={`contact-kb absolute inset-0 -z-20 h-full w-full object-cover transition-opacity duration-1000 ease-in-out ${
                  i === activeIdx ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
            {/* Navy overlay keeps the text readable */}
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-br from-[#000080]/50 via-[#000066]/40 to-[#00003a]/30" />
            <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-1/3 bg-gradient-to-b from-[#00002a]/70 to-transparent" />
            <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-gradient-to-t from-[#00002a]/95 to-transparent" />

            <h3 className="text-2xl font-bold [text-shadow:0_2px_12px_rgba(0,0,0,0.5)]">Get in touch</h3>
            <p className="mt-2 text-sm leading-relaxed text-blue-100/80">
              Reach us directly or visit one of our offices.
            </p>

            <div className="mt-8 space-y-2">
              <InfoRow icon={IoMdMail} title="Email" href={`mailto:${CONTACT.email}`}>
                {CONTACT.email}
              </InfoRow>
              <InfoRow icon={FaWhatsapp} title="WhatsApp" href={CONTACT.whatsappUrl}>
                {CONTACT.whatsappDisplay}
              </InfoRow>
              {CONTACT.offices.map((office) => (
                <InfoRow key={office.label} icon={IoMdPin} title={office.label} href={office.mapsUrl}>
                  {office.address}
                </InfoRow>
              ))}
            </div>

            {/* Destination thumbnails */}
            <div
              className="mt-8 grid gap-2.5"
              style={{ gridTemplateColumns: `repeat(${Math.max(photos.length, 1)}, minmax(0, 1fr))` }}
            >
              {photos.map((photo, i) => {
                const active = i === activeIdx;
                return (
                  <button
                    key={photo.label}
                    type="button"
                    onClick={() => setPhotoIdx(i)}
                    aria-label={`Show ${photo.label}`}
                    aria-pressed={active}
                    className={`group relative aspect-[4/3] overflow-hidden rounded-xl transition-all duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                      active ? "ring-2 ring-white ring-offset-2 ring-offset-[#000040]" : "opacity-60 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={cld(photo.src, 400)}
                      alt={photo.label}
                      loading="lazy"
                      decoding="async"
                      onError={() => markFailed(photo.label)}
                      style={{ objectPosition: photo.position }}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                    <span className="absolute inset-x-0 bottom-1.5 text-center text-[11px] font-bold tracking-wide">
                      {photo.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-auto flex items-center gap-3 pt-8">
              {CONTACT.socials.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/15 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-[#000080]"
                >
                  <Icon className="text-lg" />
                </a>
              ))}
            </div>
          </div>

          {/* ===== Form ===== */}
          <form ref={form} onSubmit={sendEmail} className="space-y-5 p-8 sm:p-10 lg:col-span-3">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <Field icon={IoMdPerson} label="Name" id="name" name="user_name" type="text" autoComplete="name" placeholder="Your full name" required />
              <Field icon={IoMdCall} label="Phone" id="phoneNumber" name="user_phoneNumber" type="tel" inputMode="tel" autoComplete="tel" placeholder="+255 7XX XXX XXX" required />
              <Field icon={IoMdMail} label="Email" id="email" name="user_email" type="email" autoComplete="email" placeholder="you@example.com" required />
              <Field icon={IoMdText} label="Subject" id="subject" name="user_subject" type="text" placeholder="How can we help?" required />
            </div>

            <label className="block">
              <span className="mb-1.5 block text-xs font-bold uppercase tracking-[0.12em] text-[#000080]/60">
                Message
              </span>
              <span className={`${fieldWrap} items-start`}>
                <IoMdChatboxes className={`${fieldIcon} top-4`} />
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Tell us about your trip: where, when, how many people…"
                  required
                  className={`${fieldInput} resize-none`}
                />
              </span>
            </label>

            <div className="flex flex-col-reverse items-center gap-4 pt-2 sm:flex-row sm:justify-between">
              <p className="text-xs text-slate-500">We usually reply within one business day.</p>

              <motion.button
                type="submit"
                disabled={status === "sending"}
                whileHover={{ scale: status === "sending" ? 1 : 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#000080] px-8 text-sm font-semibold text-white shadow-[0_15px_35px_-12px_rgba(0,0,128,0.7)] transition-colors hover:bg-[#000060] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#000080]/30 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={status}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.15 }}
                    className="flex items-center gap-2"
                  >
                    {status === "sending" && (
                      <>
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                        Sending…
                      </>
                    )}
                    {status === "sent" && (
                      <>
                        <IoMdCheckmark className="text-lg" />
                        Message sent
                      </>
                    )}
                    {status === "idle" && (
                      <>
                        <IoMdSend className="text-base" />
                        Send Message
                      </>
                    )}
                  </motion.span>
                </AnimatePresence>
              </motion.button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}