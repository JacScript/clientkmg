// import React, { useRef, useState, useEffect, useLayoutEffect } from "react";
// import { createPortal } from "react-dom";
// import { FaPersonHiking, FaLocationDot } from "react-icons/fa6";
// import { IoMdMail } from "react-icons/io";
// import { ChevronDown, Check } from "lucide-react";
// import { motion, AnimatePresence } from "framer-motion";
// import { toast } from 'react-toastify';
// import emailjs from "@emailjs/browser";
// import { createRequests } from "../http";
// import { useMutation, useQueryClient } from '@tanstack/react-query';

// const DEFAULT_DESTINATIONS = ["France", "German", "Spain", "Netherlands", "Italy"];
// const DEFAULT_ACTIVITIES = ["City Tour", "Cultural Experience", "Beach Activities"];

// // Drops any option that's just a repeat of the placeholder text (e.g. the
// // "Select an Activity" entry that snuck into the CMS options array — with
// // or without stray whitespace, which is why this trims before comparing),
// // and de-dupes the rest. Defensive on the frontend even though the real
// // fix is cleaning the entry out of the data itself.
// const cleanOptions = (options, placeholder) => {
//   if (!Array.isArray(options)) return [];
//   const seen = new Set();
//   const normalizedPlaceholder = (placeholder || '').trim();
//   return options
//     .map((opt) => (opt || '').trim())
//     .filter((trimmed) => {
//       if (!trimmed || trimmed === normalizedPlaceholder || seen.has(trimmed)) return false;
//       seen.add(trimmed);
//       return true;
//     });
// };

// // Custom animated dropdown. The panel is rendered through a portal into
// // document.body with `position: fixed`, positioned from the button's real
// // on-screen coordinates — NOT as a simple absolutely-positioned child.
// // That's deliberate: this dropdown lives inside a card with
// // `overflow-hidden` (needed to keep the navy button's square corners from
// // poking out past the card's rounded edges), and a normal `absolute`
// // child gets silently clipped by that ancestor the moment it extends
// // past the card's height. A portal escapes that entirely, here and
// // anywhere else this component ends up being used.
// const Dropdown = ({ name, placeholder, options, value, onChange }) => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [position, setPosition] = useState({ top: 0, left: 0, width: 0 });
//   const buttonRef = useRef(null);
//   const panelRef = useRef(null);

//   const updatePosition = () => {
//     if (!buttonRef.current) return;
//     const rect = buttonRef.current.getBoundingClientRect();
//     setPosition({ top: rect.bottom + 8, left: rect.left, width: rect.width });
//   };

//   useLayoutEffect(() => {
//     if (isOpen) updatePosition();
//   }, [isOpen]);

//   useEffect(() => {
//     if (!isOpen) return;

//     const handleClickOutside = (e) => {
//       if (buttonRef.current?.contains(e.target) || panelRef.current?.contains(e.target)) {
//         return;
//       }
//       setIsOpen(false);
//     };
//     // Closes on scroll rather than continuously repositioning — simpler,
//     // and avoids the panel drifting out of sync with the button mid-scroll.
//     const handleScroll = () => setIsOpen(false);
//     const handleResize = () => updatePosition();

//     document.addEventListener('mousedown', handleClickOutside);
//     window.addEventListener('scroll', handleScroll, true);
//     window.addEventListener('resize', handleResize);
//     return () => {
//       document.removeEventListener('mousedown', handleClickOutside);
//       window.removeEventListener('scroll', handleScroll, true);
//       window.removeEventListener('resize', handleResize);
//     };
//   }, [isOpen]);

//   return (
//     <div className="relative">
//       <input type="hidden" name={name} value={value} readOnly />

//       <motion.button
//         ref={buttonRef}
//         type="button"
//         whileTap={{ scale: 0.98 }}
//         onClick={() => setIsOpen((prev) => !prev)}
//         className={`w-full flex items-center justify-between gap-2 px-3 py-2 border rounded-lg text-sm font-medium transition-colors focus:outline-none ${
//           isOpen ? 'border-[#000080] ring-2 ring-[#000080]/30' : 'border-[#000080a4]'
//         } ${value ? 'text-[#000080]' : 'text-gray-400'}`}
//       >
//         <span className="truncate">{value || placeholder}</span>
//         <motion.span animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.2 }} className="flex-shrink-0">
//           <ChevronDown className="w-4 h-4 text-[#000080]" />
//         </motion.span>
//       </motion.button>

//       {typeof document !== 'undefined' &&
//         createPortal(
//           <AnimatePresence>
//             {isOpen && (
//               <motion.ul
//                 ref={panelRef}
//                 initial={{ opacity: 0, y: -8, scale: 0.97 }}
//                 animate={{ opacity: 1, y: 0, scale: 1 }}
//                 exit={{ opacity: 0, y: -8, scale: 0.97 }}
//                 transition={{ duration: 0.15, ease: "easeOut" }}
//                 style={{
//                   position: 'fixed',
//                   top: position.top,
//                   left: position.left,
//                   width: position.width,
//                 }}
//                 className="z-50 max-h-56 overflow-y-auto rounded-lg border border-[#000080a4] bg-white shadow-xl py-1 origin-top"
//               >
//                 {options.map((option) => (
//                   <li key={option}>
//                     <button
//                       type="button"
//                       onClick={() => {
//                         onChange(option);
//                         setIsOpen(false);
//                       }}
//                       className={`w-full flex items-center justify-between gap-2 px-3 py-2 text-sm text-left transition-colors ${
//                         value === option ? 'bg-[#000080] text-white font-semibold' : 'text-[#000080] hover:bg-[#00008011]'
//                       }`}
//                     >
//                       <span className="truncate">{option}</span>
//                       {value === option && <Check className="w-4 h-4 flex-shrink-0" />}
//                     </button>
//                   </li>
//                 ))}
//               </motion.ul>
//             )}
//           </AnimatePresence>,
//           document.body
//         )}
//     </div>
//   );
// };

// const SendRequestForm = ({ searchBar }) => {
//   const queryClient = useQueryClient();

//   const form = useRef();
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [destination, setDestination] = useState('');
//   const [activity, setActivity] = useState('');

//   const destinationOptions = searchBar?.destination?.options?.length
//     ? cleanOptions(searchBar.destination.options, searchBar.destination.placeholder)
//     : DEFAULT_DESTINATIONS;

//   const activityOptions = searchBar?.activity?.options?.length
//     ? cleanOptions(searchBar.activity.options, searchBar.activity.placeholder)
//     : DEFAULT_ACTIVITIES;

//   const destinationPlaceholder = searchBar?.destination?.placeholder || "Select a Destination";
//   const activityPlaceholder = searchBar?.activity?.placeholder || "Select an Activity";
//   const destinationLabel = searchBar?.destination?.label || "Destination";
//   const activityLabel = searchBar?.activity?.label || "Activity";

//   const sendEmail = async (e) => {
//     e.preventDefault();
    
//     // Get form data for validation
//     const formData = new FormData(form.current);
//     const destinationValue = formData.get('destination');
//     const activityValue = formData.get('activity');
//     const email = formData.get('user_email');

//     // Basic validation
//     if (!destinationValue || !activityValue || !email) {
//       toast.error('Please fill in all fields');
//       return;
//     }

//     setIsSubmitting(true);

//     try {
//       await emailjs.sendForm(
//         import.meta.env.VITE_SERVICE_ID,
//         import.meta.env.VITE_TEMPLATE_ID2,
//         form.current,
//         import.meta.env.VITE_PUBLIC_KEY
//       );

//        // ✅ 2. Then create database entry
//     await requestMutation.mutateAsync({ destination: destinationValue, activity: activityValue, email });
      
//       toast.success("Request sent successfully! We'll get back to you soon.");
      
//       // Reset form — the email input resets natively, but the dropdowns
//       // are React-controlled, so they need to be reset explicitly too.
//       e.target.reset();
//       setDestination('');
//       setActivity('');
//     } catch (error) {
//       toast.error("❌ Failed to send request. Please try again.");
//       console.error("Email sending failed:", error.text);
//     }

//     setIsSubmitting(false);
//   };

//   const requestMutation = useMutation({
//     mutationFn: createRequests,
//     onSuccess: () => {
//       queryClient.invalidateQueries({ queryKey: ['requests'] });
//       toast.success("Request created successfully!");
//     },
//     onError: (error) => {
//       toast.error(`Error creating request: ${error.message}`);
//     }
//   })

//   return (
//     <div className="w-full max-w-6xl mx-auto p-4">
//       <form ref={form} onSubmit={sendEmail}>
//         <div className="bg-white shadow-lg rounded-lg overflow-hidden">
//           <div className="flex flex-col lg:flex-row">
//             {/* Destination */}
//             <div className="flex-1 p-4 border-b lg:border-b-0 lg:border-r border-gray-200">
//               <div className="flex items-center space-x-3">
//                 <div className="flex-shrink-0">
//                   <FaLocationDot className="text-[#000080] w-6 h-6" />
//                 </div>
//                 <div className="flex-1 min-w-0">
//                   <label className="block text-sm font-bold text-[#000080] mb-2">
//                     {destinationLabel}
//                   </label>
//                   <Dropdown
//                     name="destination"
//                     placeholder={destinationPlaceholder}
//                     options={destinationOptions}
//                     value={destination}
//                     onChange={setDestination}
//                   />
//                 </div>
//               </div>
//             </div>

//             {/* Activity */}
//             <div className="flex-1 p-4 border-b lg:border-b-0 lg:border-r border-gray-200">
//               <div className="flex items-center space-x-3">
//                 <div className="flex-shrink-0">
//                   <FaPersonHiking className="text-[#000080] w-6 h-6" />
//                 </div>
//                 <div className="flex-1 min-w-0">
//                   <label className="block text-sm font-bold text-[#000080] mb-2">
//                     {activityLabel}
//                   </label>
//                   <Dropdown
//                     name="activity"
//                     placeholder={activityPlaceholder}
//                     options={activityOptions}
//                     value={activity}
//                     onChange={setActivity}
//                   />
//                 </div>
//               </div>
//             </div>

//             {/* Email */}
//             <div className="flex-1 p-4 border-b lg:border-b-0 lg:border-r border-gray-200">
//               <div className="flex items-center space-x-3">
//                 <div className="flex-shrink-0">
//                   <IoMdMail className="text-[#000080] w-6 h-6" />
//                 </div>
//                 <div className="flex-1 min-w-0">
//                   <label
//                     htmlFor="email"
//                     className="block text-sm font-bold text-[#000080] mb-2"
//                   >
//                     Email
//                   </label>
//                   <input
//                     type="email"
//                     id="email"
//                     name="user_email"
//                     className="w-full px-3 py-2 border border-[#000080a4] text-[#000080] text-sm font-medium rounded-lg focus:ring-2 focus:ring-[#000080] focus:border-[#000080] focus:outline-none transition-colors"
//                     placeholder="your.email@example.com"
//                     required
//                   />
//                 </div>
//               </div>
//             </div>

//             {/* Button */}
//             <div className="flex-shrink-0 flex items-center">
//               <button 
//                 type="submit"
//                 disabled={isSubmitting}
//                 className="w-full lg:w-auto bg-[#000080] hover:bg-[#000060] disabled:bg-gray-400 disabled:cursor-not-allowed text-white h-full font-bold py-3 px-6 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#000080] focus:ring-offset-2"
//               >
//                 <span className="text-sm lg:text-base">
//                   {isSubmitting ? 'Sending...' : 'Send Request'}
//                 </span>
//               </button>
//             </div>
//           </div>
//         </div>
//       </form>

//     </div>
//   );
// };

// export default SendRequestForm;






import React, { useRef, useState, useEffect, useLayoutEffect, useCallback, useId } from "react";
import { createPortal } from "react-dom";
import { FaPersonHiking, FaLocationDot } from "react-icons/fa6";
import { IoMdMail } from "react-icons/io";
import { ChevronDown, Check, Send, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "react-toastify";
import emailjs from "@emailjs/browser";
import { createRequests } from "../http";
import { useMutation, useQueryClient } from "@tanstack/react-query";

const DEFAULT_DESTINATIONS = ["France", "Germany", "Spain", "Netherlands", "Italy"];
const DEFAULT_ACTIVITIES = ["City Tour", "Cultural Experience", "Beach Activities"];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Drops options that repeat the placeholder text (with or without stray
// whitespace) and de-dupes the rest.
const cleanOptions = (options, placeholder) => {
  if (!Array.isArray(options)) return [];
  const seen = new Set();
  const normalizedPlaceholder = (placeholder || "").trim();
  return options
    .map((opt) => (opt || "").trim())
    .filter((trimmed) => {
      if (!trimmed || trimmed === normalizedPlaceholder || seen.has(trimmed)) return false;
      seen.add(trimmed);
      return true;
    });
};

/* ------------------------------------------------------------------ */
/* Shared bits                                                         */
/* ------------------------------------------------------------------ */

const labelClass = (invalid) =>
  `block text-[10px] font-bold uppercase tracking-[0.14em] transition-colors ${
    invalid ? "text-red-500" : "text-[#000080]/55"
  }`;

const FieldIcon = ({ icon: Icon, invalid }) => (
  <span
    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${
      invalid
        ? "bg-red-50 text-red-500"
        : "bg-[#000080]/[0.07] text-[#000080] group-hover:bg-[#000080] group-hover:text-white"
    }`}
  >
    <Icon className="h-4 w-4" />
  </span>
);

const Divider = () => (
  <span aria-hidden="true" className="mx-4 h-px bg-[#000080]/10 lg:mx-0 lg:h-8 lg:w-px" />
);

/* ------------------------------------------------------------------ */
/* Dropdown                                                            */
/* ------------------------------------------------------------------ */

// The panel is portalled to <body> with position: fixed so no ancestor's
// overflow can clip it. It flips above the field when there's no room below.
const Dropdown = ({ name, label, icon, placeholder, options, value, onChange, invalid }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(-1);
  const [pos, setPos] = useState({ left: 0, width: 0, top: null, bottom: null });
  const buttonRef = useRef(null);
  const panelRef = useRef(null);
  const listId = useId();

  const updatePosition = useCallback(() => {
    const rect = buttonRef.current?.getBoundingClientRect();
    if (!rect) return;
    const panelH = Math.min(options.length * 40 + 12, 248);
    const spaceBelow = window.innerHeight - rect.bottom;
    const openUp = spaceBelow < panelH + 16 && rect.top > spaceBelow;
    const width = Math.max(rect.width, 220);
    const left = Math.max(8, Math.min(rect.left, window.innerWidth - width - 8));
    setPos({
      left,
      width,
      top: openUp ? null : rect.bottom + 8,
      bottom: openUp ? window.innerHeight - rect.top + 8 : null,
    });
  }, [options.length]);

  const open = () => {
    setActiveIdx(Math.max(0, options.indexOf(value)));
    setIsOpen(true);
  };
  const close = () => setIsOpen(false);

  const select = (option) => {
    onChange(option);
    close();
    buttonRef.current?.focus();
  };

  useLayoutEffect(() => {
    if (isOpen) updatePosition();
  }, [isOpen, updatePosition]);

  useEffect(() => {
    if (!isOpen) return;

    const onPointerDown = (e) => {
      if (buttonRef.current?.contains(e.target) || panelRef.current?.contains(e.target)) return;
      close();
    };
    // Scrolling the list itself must not close it
    const onScroll = (e) => {
      if (panelRef.current?.contains(e.target)) return;
      close();
    };

    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("scroll", onScroll, true);
    window.addEventListener("resize", updatePosition);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("resize", updatePosition);
    };
  }, [isOpen, updatePosition]);

  // Keep the keyboard-highlighted option in view
  useEffect(() => {
    if (!isOpen || activeIdx < 0) return;
    panelRef.current
      ?.querySelector(`[data-idx="${activeIdx}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [activeIdx, isOpen]);

  const onKeyDown = (e) => {
    const n = options.length;
    if (!n) return;

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        if (!isOpen) open();
        else setActiveIdx((i) => (i + 1) % n);
        break;
      case "ArrowUp":
        e.preventDefault();
        if (!isOpen) open();
        else setActiveIdx((i) => (i - 1 + n) % n);
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        if (isOpen && activeIdx >= 0) select(options[activeIdx]);
        else open();
        break;
      case "Escape":
        if (isOpen) { e.preventDefault(); close(); }
        break;
      case "Tab":
        close();
        break;
      default:
    }
  };

  return (
    <div className="relative">
      <input type="hidden" name={name} value={value} readOnly />

      <button
        ref={buttonRef}
        type="button"
        onClick={() => (isOpen ? close() : open())}
        onKeyDown={onKeyDown}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listId}
        aria-invalid={invalid || undefined}
        className={`group flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left transition-colors hover:bg-[#000080]/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#000080]/25 lg:rounded-full ${
          isOpen ? "bg-[#000080]/[0.05]" : ""
        }`}
      >
        <FieldIcon icon={icon} invalid={invalid} />
        <span className="min-w-0 flex-1">
          <span className={labelClass(invalid)}>{label}</span>
          <span
            className={`block truncate text-sm ${
              value ? "font-semibold text-[#000080]" : "font-medium text-slate-400"
            }`}
          >
            {value || placeholder}
          </span>
        </span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="shrink-0 text-[#000080]/60"
        >
          <ChevronDown className="h-4 w-4" />
        </motion.span>
      </button>

      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {isOpen && (
              <motion.ul
                ref={panelRef}
                id={listId}
                role="listbox"
                aria-label={label}
                initial={{ opacity: 0, y: pos.bottom != null ? 6 : -6, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: pos.bottom != null ? 6 : -6, scale: 0.97 }}
                transition={{ duration: 0.15, ease: "easeOut" }}
                style={{
                  position: "fixed",
                  left: pos.left,
                  width: pos.width,
                  top: pos.top ?? "auto",
                  bottom: pos.bottom ?? "auto",
                }}
                className={`z-[70] max-h-60 overflow-y-auto rounded-2xl bg-white p-1.5 shadow-[0_20px_50px_-12px_rgba(0,0,64,0.3)] ring-1 ring-[#000080]/10 ${
                  pos.bottom != null ? "origin-bottom" : "origin-top"
                }`}
              >
                {options.map((option, idx) => {
                  const selected = value === option;
                  const active = idx === activeIdx;
                  return (
                    <li key={option} role="option" aria-selected={selected} data-idx={idx}>
                      <button
                        type="button"
                        tabIndex={-1}
                        onClick={() => select(option)}
                        onMouseEnter={() => setActiveIdx(idx)}
                        className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-sm transition-colors ${
                          selected
                            ? "bg-[#000080] font-semibold text-white"
                            : active
                            ? "bg-[#000080]/[0.06] text-[#000080]"
                            : "text-[#000080]/85"
                        }`}
                      >
                        <span className="truncate">{option}</span>
                        {selected && <Check className="h-4 w-4 shrink-0" />}
                      </button>
                    </li>
                  );
                })}
              </motion.ul>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Form                                                                */
/* ------------------------------------------------------------------ */

const SendRequestForm = ({ searchBar }) => {
  const queryClient = useQueryClient();
  const form = useRef(null);

  const [destination, setDestination] = useState("");
  const [activity, setActivity] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const destinationOptions = searchBar?.destination?.options?.length
    ? cleanOptions(searchBar.destination.options, searchBar.destination.placeholder)
    : DEFAULT_DESTINATIONS;

  const activityOptions = searchBar?.activity?.options?.length
    ? cleanOptions(searchBar.activity.options, searchBar.activity.placeholder)
    : DEFAULT_ACTIVITIES;

  const destinationPlaceholder = searchBar?.destination?.placeholder || "Where to?";
  const activityPlaceholder = searchBar?.activity?.placeholder || "What to do?";
  const destinationLabel = searchBar?.destination?.label || "Destination";
  const activityLabel = searchBar?.activity?.label || "Activity";

  // Toasts are handled in sendEmail so the user sees one message, not two
  const requestMutation = useMutation({
    mutationFn: createRequests,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["requests"] }),
  });

  useEffect(() => {
    if (!sent) return;
    const t = setTimeout(() => setSent(false), 2500);
    return () => clearTimeout(t);
  }, [sent]);

  const clearError = (field) => setErrors((prev) => (prev[field] ? { ...prev, [field]: false } : prev));

  const sendEmail = async (e) => {
    e.preventDefault();

    const trimmedEmail = email.trim();
    const nextErrors = {
      destination: !destination,
      activity: !activity,
      email: !EMAIL_RE.test(trimmedEmail),
    };
    setErrors(nextErrors);

    if (nextErrors.destination || nextErrors.activity || nextErrors.email) {
      const onlyEmailWrong = !nextErrors.destination && !nextErrors.activity && trimmedEmail;
      toast.error(onlyEmailWrong ? "Please enter a valid email address" : "Please fill in all fields");
      return;
    }

    setIsSubmitting(true);
    try {
      await emailjs.sendForm(
        import.meta.env.VITE_SERVICE_ID,
        import.meta.env.VITE_TEMPLATE_ID2,
        form.current,
        import.meta.env.VITE_PUBLIC_KEY
      );

      await requestMutation.mutateAsync({ destination, activity, email: trimmedEmail });

      toast.success("Request sent! We'll get back to you soon.");
      setDestination("");
      setActivity("");
      setEmail("");
      setErrors({});
      setSent(true);
    } catch (error) {
      toast.error("Failed to send request. Please try again.");
      console.error("Request failed:", error?.text || error?.message || error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-4xl px-4">
      <motion.form
        ref={form}
        onSubmit={sendEmail}
        noValidate
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="flex flex-col gap-1 rounded-2xl bg-white/95 p-1.5 shadow-[0_20px_60px_-20px_rgba(0,0,64,0.35)] ring-1 ring-[#000080]/10 backdrop-blur-md lg:flex-row lg:items-center lg:gap-0 lg:rounded-full"
      >
        {/* Destination */}
        <div className="min-w-0 lg:flex-1">
          <Dropdown
            name="destination"
            label={destinationLabel}
            icon={FaLocationDot}
            placeholder={destinationPlaceholder}
            options={destinationOptions}
            value={destination}
            invalid={errors.destination}
            onChange={(v) => { setDestination(v); clearError("destination"); }}
          />
        </div>

        <Divider />

        {/* Activity */}
        <div className="min-w-0 lg:flex-1">
          <Dropdown
            name="activity"
            label={activityLabel}
            icon={FaPersonHiking}
            placeholder={activityPlaceholder}
            options={activityOptions}
            value={activity}
            invalid={errors.activity}
            onChange={(v) => { setActivity(v); clearError("activity"); }}
          />
        </div>

        <Divider />

        {/* Email */}
        <label
          htmlFor="request-email"
          className="group flex min-w-0 cursor-text items-center gap-3 rounded-xl px-3 py-2 transition-colors hover:bg-[#000080]/[0.04] focus-within:bg-[#000080]/[0.05] lg:flex-[1.2] lg:rounded-full"
        >
          <FieldIcon icon={IoMdMail} invalid={errors.email} />
          <span className="min-w-0 flex-1">
            <span className={labelClass(errors.email)}>Email</span>
            <input
              id="request-email"
              type="email"
              name="user_email"
              autoComplete="email"
              value={email}
              onChange={(e) => { setEmail(e.target.value); clearError("email"); }}
              placeholder="you@example.com"
              aria-invalid={errors.email || undefined}
              className="block w-full border-0 bg-transparent p-0 text-sm font-semibold text-[#000080] placeholder:font-medium placeholder:text-slate-400 focus:outline-none focus:ring-0"
            />
          </span>
        </label>

        {/* Submit */}
        <motion.button
          type="submit"
          disabled={isSubmitting}
          whileHover={{ scale: isSubmitting ? 1 : 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="mt-1 flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#000080] px-6 text-sm font-semibold text-white shadow-[0_10px_25px_-8px_rgba(0,0,128,0.7)] transition-colors hover:bg-[#000060] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#000080]/30 disabled:cursor-not-allowed disabled:opacity-70 lg:ml-1 lg:mt-0 lg:rounded-full"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={isSubmitting ? "sending" : sent ? "sent" : "idle"}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.15 }}
              className="flex items-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Sending…
                </>
              ) : sent ? (
                <>
                  <Check className="h-4 w-4" />
                  Sent!
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  Send Request
                </>
              )}
            </motion.span>
          </AnimatePresence>
        </motion.button>
      </motion.form>
    </div>
  );
};

export default SendRequestForm;