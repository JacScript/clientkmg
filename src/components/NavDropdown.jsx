import { useState, useRef, useEffect, useId } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { IoIosArrowDown } from "react-icons/io";

// "/" only matches exactly; other paths also match their sub-routes
// (e.g. /packages/zanzibar keeps "Packages" active).
export const isPathActive = (pathname, path) =>
  path === "/" ? pathname === "/" : pathname === path || pathname.startsWith(`${path}/`);

/**
 * Reusable nav dropdown. Works with React Router v5 and v6
 * (active state is computed here, not via NavLink render props).
 *
 * Props:
 *  - title:      trigger label
 *  - items:      [{ title, path, description?, icon? }]
 *  - variant:    "desktop" (floating panel, hover + click + keyboard)
 *                "mobile"  (inline accordion)
 *  - onNavigate: called after an item is clicked (e.g. close the mobile menu)
 */
export default function NavDropdown({ title, items = [], variant = "desktop", onNavigate }) {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const itemRefs = useRef([]);
  const closeTimer = useRef(null);
  const lastPointerType = useRef(null);
  const panelId = useId();

  const isActive = items.some((item) => isPathActive(pathname, item.path));
  const isDesktop = variant === "desktop";

  // Close whenever the route changes
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Desktop: close on outside click / Escape
  useEffect(() => {
    if (!open || !isDesktop) return;

    const onPointerDown = (e) => {
      if (!rootRef.current?.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, isDesktop]);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  /* ---------- hover (mouse only) ---------- */
  const onPointerEnter = (e) => {
    if (!isDesktop || e.pointerType !== "mouse") return;
    clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const onPointerLeave = (e) => {
    if (!isDesktop || e.pointerType !== "mouse") return;
    closeTimer.current = setTimeout(() => setOpen(false), 160);
  };

  /* ---------- trigger click ---------- */
  // Mouse: hover already opened it, so a click keeps it open instead of
  // toggling it shut. Touch / keyboard: click toggles.
  const onTriggerClick = () => {
    if (lastPointerType.current === "mouse") {
      setOpen(true);
    } else {
      setOpen((o) => !o);
    }
    lastPointerType.current = null;
  };

  /* ---------- keyboard ---------- */
  const focusItem = (i) => {
    const n = items.length;
    itemRefs.current[((i % n) + n) % n]?.focus();
  };

  const onTriggerKeyDown = (e) => {
    if (!isDesktop) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
      requestAnimationFrame(() => focusItem(0));
    }
  };

  const onItemKeyDown = (e, idx) => {
    if (e.key === "ArrowDown") { e.preventDefault(); focusItem(idx + 1); }
    if (e.key === "ArrowUp")   { e.preventDefault(); focusItem(idx - 1); }
    if (e.key === "Tab" && !e.shiftKey && idx === items.length - 1) setOpen(false);
  };

  const handleNavigate = () => {
    setOpen(false);
    onNavigate?.();
  };

  /* ================================================================ */
  /* Mobile: accordion                                                */
  /* ================================================================ */
  if (!isDesktop) {
    return (
      <div>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls={panelId}
          className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-base font-semibold transition-colors ${
            isActive ? "bg-[#000080]/[0.06] text-[#000080]" : "text-[#000080]/80 hover:bg-[#000080]/[0.04]"
          }`}
        >
          {title}
          <IoIosArrowDown
            className={`text-lg transition-transform duration-300 ${open ? "rotate-180" : ""}`}
          />
        </button>

        <div
          id={panelId}
          className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
            open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <ul className="overflow-hidden">
            {items.map((item) => {
              const Icon = item.icon;
              const active = isPathActive(pathname, item.path);
              return (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    onClick={handleNavigate}
                    tabIndex={open ? 0 : -1}
                    className={`ml-4 mt-1 flex items-center gap-3 rounded-xl border-l-2 px-4 py-2.5 text-sm font-medium transition-colors ${
                      active
                        ? "border-[#000080] bg-[#000080]/[0.05] text-[#000080]"
                        : "border-[#000080]/15 text-[#000080]/70 hover:text-[#000080]"
                    }`}
                  >
                    {Icon && <Icon className="text-lg shrink-0" />}
                    <span>{item.title}</span>
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    );
  }

  /* ================================================================ */
  /* Desktop: floating panel                                          */
  /* ================================================================ */
  return (
    <div
      ref={rootRef}
      className="relative"
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
    >
      <button
        ref={triggerRef}
        type="button"
        onPointerDown={(e) => (lastPointerType.current = e.pointerType)}
        onClick={onTriggerClick}
        onKeyDown={onTriggerKeyDown}
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls={panelId}
        className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-sm xl:text-[15px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#000080]/40 ${
          isActive || open
            ? "bg-[#000080]/[0.07] text-[#000080]"
            : "text-[#000080]/75 hover:bg-[#000080]/[0.04] hover:text-[#000080]"
        }`}
      >
        {title}
        <IoIosArrowDown
          className={`text-sm transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {/* pt-3 bridges the gap so the panel doesn't close while the mouse travels to it */}
      <div
        id={panelId}
        className={`absolute left-1/2 top-full z-[60] -translate-x-1/2 pt-3 transition-all duration-200 ease-out ${
          open
            ? "visible translate-y-0 opacity-100"
            : "invisible pointer-events-none -translate-y-1 opacity-0"
        }`}
      >
        {/* caret */}
        <div className="absolute left-1/2 top-[7px] h-3 w-3 -translate-x-1/2 rotate-45 rounded-[2px] bg-white ring-1 ring-black/5" />

        <ul className="relative w-72 rounded-2xl bg-white p-2 shadow-[0_20px_50px_-12px_rgba(0,0,64,0.25)] ring-1 ring-black/5">
          {items.map((item, idx) => {
            const Icon = item.icon;
            const active = isPathActive(pathname, item.path);
            return (
              <li key={item.path}>
                <NavLink
                  ref={(el) => (itemRefs.current[idx] = el)}
                  to={item.path}
                  onClick={handleNavigate}
                  onKeyDown={(e) => onItemKeyDown(e, idx)}
                  tabIndex={open ? 0 : -1}
                  className={`group/item flex items-start gap-3 rounded-xl p-3 transition-colors focus-visible:outline-none focus-visible:bg-[#000080]/[0.05] ${
                    active ? "bg-[#000080]/[0.06]" : "hover:bg-[#000080]/[0.04]"
                  }`}
                >
                  {Icon && (
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-colors ${
                        active
                          ? "bg-[#000080] text-white"
                          : "bg-[#000080]/[0.07] text-[#000080] group-hover/item:bg-[#000080] group-hover/item:text-white"
                      }`}
                    >
                      <Icon className="text-xl" />
                    </span>
                  )}
                  <span className="min-w-0 text-left">
                    <span className="block text-sm font-semibold text-[#000080]">
                      {item.title}
                    </span>
                    {item.description && (
                      <span className="mt-0.5 block text-xs leading-snug text-slate-500">
                        {item.description}
                      </span>
                    )}
                  </span>
                </NavLink>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}