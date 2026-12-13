// import React, { useState } from "react";
// import { IoMdClose, IoMdAdd, IoMdRemove, IoMdTrash } from "react-icons/io";
// import { FaWhatsapp } from "react-icons/fa";
// import { useCart } from "../context/CartContext";
// import { formatTZS } from "../utils/currency";
// import { createOrder, markOrderSent } from "../http";

// // Same WhatsApp number used by the Nespresso Accessories "Enquire" button.
// const WHATSAPP_NUMBER = "33771948786";

// const CartDrawer = ({ isOpen, onClose }) => {
//   const { items, removeFromCart, updateQty, totalPrice, clearCart } = useCart();

//   const [name, setName] = useState("");
//   const [phone, setPhone] = useState("");
//   const [submitting, setSubmitting] = useState(false);
//   const [error, setError] = useState("");
//   const [sentInvoice, setSentInvoice] = useState(null);

//   const canSubmit = items.length > 0 && name.trim() && phone.trim() && !submitting;

//   const handleSendOrder = async () => {
//     if (!canSubmit) return;

//     setSubmitting(true);
//     setError("");

//     try {
//       const payload = {
//         customer: { name: name.trim(), phone: phone.trim() },
//         items: items.map((item) => ({
//           name: item.name,
//           unitPrice: item.price,
//           quantity: item.qty,
//         })),
//       };

//       const response = await createOrder(payload);
//       const result = response.data;

//       if (!result.success) {
//         throw new Error(result.message || "Could not create the order.");
//       }

//       const order = result.data;
//       const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
//         result.whatsappMessage
//       )}`;

//       window.open(whatsappUrl, "_blank", "noopener,noreferrer");

//       // Best-effort — don't block the user on this; the order already
//       // exists either way.
//       markOrderSent(order._id).catch(() => {});

//       setSentInvoice(order.invoiceNumber);
//       clearCart();
//     } catch (err) {
//       setError(
//         err?.response?.data?.message ||
//           err.message ||
//           "Something went wrong sending your order. Please try again."
//       );
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   return (
//     <>
//       {/* backdrop */}
//       <div
//         className={`fixed inset-0 z-40 bg-black/40 transition-opacity ${
//           isOpen ? "opacity-100" : "pointer-events-none opacity-0"
//         }`}
//         onClick={onClose}
//       />

//       {/* drawer */}
//       <aside
//         className={`fixed top-0 right-0 z-40 flex h-full w-full max-w-sm flex-col bg-white text-[#000080] shadow-2xl transition-transform duration-300 ${
//           isOpen ? "translate-x-0" : "translate-x-full"
//         }`}
//       >
//         <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
//           <h2 className="text-lg font-bold">Your Cart</h2>
//           <button onClick={onClose} aria-label="Close cart">
//             <IoMdClose className="text-2xl" />
//           </button>
//         </div>

//         <div className="flex-1 overflow-y-auto px-5 py-4">
//           {items.length === 0 ? (
//             <p className="mt-10 text-center text-gray-500">
//               {sentInvoice
//                 ? `Your cart is empty. Last order sent — invoice ${sentInvoice}.`
//                 : "Your cart is empty."}
//             </p>
//           ) : (
//             <ul className="flex flex-col gap-4">
//               {items.map((item) => (
//                 <li key={item.id} className="flex gap-3 border-b border-gray-100 pb-4">
//                   <img
//                     src={item.image}
//                     alt={item.name}
//                     className="h-16 w-16 rounded-md object-cover"
//                   />
//                   <div className="flex flex-1 flex-col">
//                     <span className="font-semibold text-gray-800">{item.name}</span>
//                     <span className="text-sm text-gray-500">{formatTZS(item.price)}</span>
//                     <div className="mt-2 flex items-center gap-2">
//                       <button
//                         onClick={() => updateQty(item.id, item.qty - 1)}
//                         className="rounded-full border border-gray-300 p-1"
//                         aria-label={`Decrease quantity of ${item.name}`}
//                       >
//                         <IoMdRemove />
//                       </button>
//                       <span className="w-6 text-center">{item.qty}</span>
//                       <button
//                         onClick={() => updateQty(item.id, item.qty + 1)}
//                         className="rounded-full border border-gray-300 p-1"
//                         aria-label={`Increase quantity of ${item.name}`}
//                       >
//                         <IoMdAdd />
//                       </button>
//                       <button
//                         onClick={() => removeFromCart(item.id)}
//                         className="ml-auto text-gray-400 hover:text-red-500"
//                         aria-label={`Remove ${item.name}`}
//                       >
//                         <IoMdTrash className="text-lg" />
//                       </button>
//                     </div>
//                   </div>
//                 </li>
//               ))}
//             </ul>
//           )}

//           {items.length > 0 && (
//             <div className="mt-6 flex flex-col gap-3 border-t border-gray-100 pt-4">
//               <p className="text-sm font-semibold text-gray-700">Your details</p>
//               <input
//                 type="text"
//                 placeholder="Full name"
//                 value={name}
//                 onChange={(e) => setName(e.target.value)}
//                 className="rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-[#000080]"
//               />
//               <input
//                 type="tel"
//                 placeholder="Phone number"
//                 value={phone}
//                 onChange={(e) => setPhone(e.target.value)}
//                 className="rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-[#000080]"
//               />
//               {error && <p className="text-xs text-red-500">{error}</p>}
//             </div>
//           )}
//         </div>

//         <div className="border-t border-gray-200 px-5 py-4">
//           <div className="mb-3 flex items-center justify-between font-semibold text-gray-800">
//             <span>Total</span>
//             <span>{formatTZS(totalPrice)}</span>
//           </div>

//           <button
//             onClick={handleSendOrder}
//             disabled={!canSubmit}
//             className="flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] py-3 font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-40"
//           >
//             <FaWhatsapp className="text-xl" />
//             {submitting ? "Sending…" : "Send Order via WhatsApp"}
//           </button>

//           <p className="mt-2 text-center text-xs text-gray-400">
//             We'll open WhatsApp with your order ready to send — nothing is charged here.
//           </p>
//         </div>
//       </aside>
//     </>
//   );
// };

// export default CartDrawer;


import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { IoMdClose, IoMdAdd, IoMdRemove, IoMdTrash, IoMdCart, IoMdCheckmarkCircle } from "react-icons/io";
import { FaWhatsapp } from "react-icons/fa";
import { useCart } from "../context/CartContext";
import { formatTZS } from "../utils/currency";
import { createOrder, markOrderSent } from "../http";

// Same WhatsApp number used by the Nespresso Accessories "Enquire" button.
const WHATSAPP_NUMBER = "33771948786";

const PHONE_RE = /^\+?[0-9\s-]{9,15}$/;

const inputClass =
  "w-full rounded-xl border border-[#000080]/15 bg-white px-3.5 py-2.5 text-sm font-medium text-[#000080] placeholder:text-slate-400 outline-none transition focus:border-[#000080] focus:ring-4 focus:ring-[#000080]/10";

/**
 * Rendered through a portal into <body>. The navbar uses backdrop-blur,
 * which makes `position: fixed` children position relative to the navbar
 * instead of the viewport, so the drawer must live outside it.
 */
const CartDrawer = ({ isOpen, onClose }) => {
  const { items, removeFromCart, updateQty, totalPrice, clearCart } = useCart();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [sentInvoice, setSentInvoice] = useState(null);
  const closeBtnRef = useRef(null);

  const itemCount = items.reduce((sum, i) => sum + i.qty, 0);
  const phoneValid = PHONE_RE.test(phone.trim());
  const canSubmit = items.length > 0 && name.trim() && phoneValid && !submitting;

  // Lock page scroll, close on Escape, focus the close button
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const t = setTimeout(() => closeBtnRef.current?.focus(), 50);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
      clearTimeout(t);
    };
  }, [isOpen, onClose]);

  // A new item after a sent order hides the old success message
  useEffect(() => {
    if (items.length > 0) setSentInvoice(null);
  }, [items.length]);

  const handleSendOrder = async () => {
    if (!canSubmit) return;

    setSubmitting(true);
    setError("");

    // Open the tab now, while we're still inside the click. Opening it after
    // the await gets blocked as a popup on Safari and many mobile browsers.
    const waWindow = window.open("", "_blank");

    try {
      const payload = {
        customer: { name: name.trim(), phone: phone.trim() },
        items: items.map((item) => ({
          name: item.name,
          unitPrice: item.price,
          quantity: item.qty,
        })),
      };

      const response = await createOrder(payload);
      const result = response.data;

      if (!result.success) {
        throw new Error(result.message || "Could not create the order.");
      }

      const order = result.data;
      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        result.whatsappMessage
      )}`;

      if (waWindow) {
        waWindow.opener = null;
        waWindow.location.href = whatsappUrl;
      } else {
        window.location.href = whatsappUrl; // popup blocked entirely
      }

      // Best-effort; the order already exists either way.
      markOrderSent(order._id).catch(() => {});

      setSentInvoice(order.invoiceNumber);
      clearCart();
    } catch (err) {
      waWindow?.close();
      setError(
        err?.response?.data?.message ||
          err.message ||
          "Something went wrong sending your order. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (typeof document === "undefined") return null;

  return createPortal(
    <>
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className={`fixed inset-0 z-[100] bg-[#000030]/50 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Drawer */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Your cart"
        aria-hidden={!isOpen}
        className={`fixed inset-y-0 right-0 z-[101] flex h-[100dvh] w-full max-w-md flex-col bg-slate-50 text-[#000080] shadow-[-20px_0_60px_-15px_rgba(0,0,64,0.35)] transition-transform duration-300 ease-out sm:rounded-l-3xl ${
          isOpen ? "translate-x-0" : "pointer-events-none translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between bg-white px-5 py-4 shadow-sm sm:rounded-tl-3xl">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#000080] text-white">
              <IoMdCart className="text-xl" />
            </span>
            <div>
              <h2 className="text-lg font-bold leading-tight">Your Cart</h2>
              <p className="text-xs font-medium text-slate-500">
                {itemCount === 0 ? "No items yet" : `${itemCount} item${itemCount > 1 ? "s" : ""}`}
              </p>
            </div>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            className="flex h-10 w-10 items-center justify-center rounded-full text-[#000080] transition hover:rotate-90 hover:bg-[#000080]/[0.07] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#000080]/30"
          >
            <IoMdClose className="text-2xl" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto overscroll-contain px-4 py-4 sm:px-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center px-6 text-center">
              {sentInvoice ? (
                <>
                  <span className="flex h-20 w-20 items-center justify-center rounded-full bg-[#25D366]/15 text-[#25D366]">
                    <IoMdCheckmarkCircle className="text-5xl" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold">Order sent!</h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Invoice <span className="font-semibold text-[#000080]">{sentInvoice}</span>.
                    Finish sending the message in WhatsApp and we'll confirm shortly.
                  </p>
                </>
              ) : (
                <>
                  <span className="flex h-20 w-20 items-center justify-center rounded-full bg-[#000080]/[0.06]">
                    <IoMdCart className="text-4xl text-[#000080]/40" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold">Your cart is empty</h3>
                  <p className="mt-1 text-sm text-slate-500">Add some capsules or accessories to get started.</p>
                </>
              )}
              <button
                type="button"
                onClick={onClose}
                className="mt-6 rounded-full border-2 border-[#000080] px-6 py-2 text-sm font-semibold transition hover:bg-[#000080] hover:text-white"
              >
                Continue shopping
              </button>
            </div>
          ) : (
            <>
              <ul className="flex flex-col gap-3">
                {items.map((item) => (
                  <li
                    key={item.id}
                    className="group flex gap-3 rounded-2xl bg-white p-3 shadow-sm ring-1 ring-[#000080]/5 transition hover:shadow-md"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-20 w-20 shrink-0 rounded-xl bg-slate-100 object-cover"
                    />
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <span className="line-clamp-2 text-sm font-semibold text-slate-800">{item.name}</span>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="shrink-0 rounded-full p-1.5 text-slate-400 transition hover:bg-red-50 hover:text-red-500"
                        >
                          <IoMdTrash className="text-base" />
                        </button>
                      </div>
                      <span className="text-xs text-slate-500">{formatTZS(item.price)} each</span>

                      <div className="mt-auto flex items-center justify-between pt-2">
                        <div className="flex items-center rounded-full bg-slate-100 p-0.5">
                          <button
                            type="button"
                            onClick={() =>
                              item.qty <= 1 ? removeFromCart(item.id) : updateQty(item.id, item.qty - 1)
                            }
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="flex h-7 w-7 items-center justify-center rounded-full text-[#000080] transition hover:bg-white hover:shadow-sm"
                          >
                            <IoMdRemove />
                          </button>
                          <span className="w-8 text-center text-sm font-bold tabular-nums">{item.qty}</span>
                          <button
                            type="button"
                            onClick={() => updateQty(item.id, item.qty + 1)}
                            aria-label={`Increase quantity of ${item.name}`}
                            className="flex h-7 w-7 items-center justify-center rounded-full text-[#000080] transition hover:bg-white hover:shadow-sm"
                          >
                            <IoMdAdd />
                          </button>
                        </div>
                        <span className="text-sm font-bold tabular-nums">{formatTZS(item.price * item.qty)}</span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Customer details */}
              <div className="mt-5 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-[#000080]/5">
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-[#000080]/60">
                  Your details
                </p>
                <div className="flex flex-col gap-2.5">
                  <input
                    type="text"
                    autoComplete="name"
                    placeholder="Full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={inputClass}
                  />
                  <input
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    placeholder="Phone number e.g. +255 7XX XXX XXX"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className={`${inputClass} ${
                      phone && !phoneValid ? "border-red-300 focus:border-red-400 focus:ring-red-100" : ""
                    }`}
                  />
                  {phone && !phoneValid && (
                    <p className="text-xs text-red-500">Enter a valid phone number.</p>
                  )}
                  {error && (
                    <p className="rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-600">{error}</p>
                  )}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-[#000080]/10 bg-white px-5 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
            <div className="mb-3 flex items-baseline justify-between">
              <span className="text-sm font-medium text-slate-500">Total</span>
              <span className="text-xl font-extrabold tabular-nums">{formatTZS(totalPrice)}</span>
            </div>

            <button
              type="button"
              onClick={handleSendOrder}
              disabled={!canSubmit}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] py-3.5 font-semibold text-white shadow-[0_10px_25px_-8px_rgba(37,211,102,0.7)] transition hover:-translate-y-0.5 hover:bg-[#1ebe5b] disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
            >
              {submitting ? (
                <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
              ) : (
                <FaWhatsapp className="text-xl" />
              )}
              {submitting ? "Sending…" : "Send Order via WhatsApp"}
            </button>

            <p className="mt-2 text-center text-[11px] text-slate-400">
              {!name.trim() || !phoneValid
                ? "Add your name and phone number to continue."
                : "We'll open WhatsApp with your order ready to send. Nothing is charged here."}
            </p>
          </div>
        )}
      </aside>
    </>,
    document.body
  );
};

export default CartDrawer;