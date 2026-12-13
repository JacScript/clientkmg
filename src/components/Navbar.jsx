import React, { useState, useEffect } from "react";
import { IoMdMenu, IoMdClose, IoMdCart, IoMdHome, IoMdBriefcase } from "react-icons/io";
import { NavLink, useLocation } from "react-router-dom";
import Logo from "../assets/kmnew.png";
import { useCart } from "../context/CartContext";
import CartDrawer from "./Cartdrawer";
import NavDropdown, { isPathActive } from "./NavDropdown";

const NavbarMenu = [
  { id: 6, title: "About Us", path: "/about-us" },
  {
    id: 1,
    title: "Travel And Tours",
    children: [
      { title: "Home", path: "/", description: "Start your journey with KM Group", icon: IoMdHome },
      { title: "Packages", path: "/packages", description: "Curated trips and tour packages", icon: IoMdBriefcase },
    ],
  },
  { id: 3, title: "Kiswahili", path: "/kiswahili" },
  { id: 5, title: "Holiday Home", path: "/holiday-home" },
  { id: 7, title: "Nespresso", path: "/nespresso" },
];

// Plain functions of a boolean, so they work on React Router v5 and v6
const desktopLinkClass = (isActive) =>
  `block whitespace-nowrap rounded-full px-3 xl:px-4 py-2 text-sm xl:text-[15px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#000080]/40 ${
    isActive
      ? "bg-[#000080]/[0.07] text-[#000080]"
      : "text-[#000080]/75 hover:bg-[#000080]/[0.04] hover:text-[#000080]"
  }`;

const mobileLinkClass = (isActive) =>
  `block rounded-xl px-4 py-3 text-base font-semibold transition-colors ${
    isActive ? "bg-[#000080]/[0.06] text-[#000080]" : "text-[#000080]/80 hover:bg-[#000080]/[0.04]"
  }`;

function CartButton({ count, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Open cart${count ? `, ${count} items` : ""}`}
      className="relative flex h-10 w-10 items-center justify-center rounded-full text-[#000080] transition-colors hover:bg-[#000080]/[0.06]"
    >
      <IoMdCart className="text-2xl" />
      {count > 0 && (
        <span className="absolute -top-0.5 -right-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#C9A24B] px-1 text-[11px] font-bold text-white ring-2 ring-white">
          {count}
        </span>
      )}
    </button>
  );
}

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const location = useLocation();
  const isNespressoPage = location.pathname.startsWith("/nespresso");
  const { totalCount } = useCart();

  const closeMenu = () => setIsMenuOpen(false);

  // Bottom shadow once the page scrolls
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  // Close mobile menu on Escape
  useEffect(() => {
    if (!isMenuOpen) return;
    const onKey = (e) => e.key === "Escape" && setIsMenuOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isMenuOpen]);

  const showShadow = scrolled || isMenuOpen;

  return (
    <div
      className={`relative w-full bg-white/95 backdrop-blur-md
        after:pointer-events-none after:absolute after:inset-x-0 after:top-full after:h-5
        after:bg-gradient-to-b after:from-[#000040]/15 after:to-transparent
        after:transition-opacity after:duration-300 ${showShadow ? "after:opacity-100" : "after:opacity-0"}`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 lg:h-[72px] lg:px-8">
        {/* Logo: sized to fit inside the bar */}
        <NavLink to="/" className="flex h-full shrink-0 items-center" aria-label="KM Group home">
          <img src={Logo} alt="KM Group" className="h-11 w-auto object-contain lg:h-14" />
        </NavLink>

        {/* Desktop menu */}
        <div className="hidden items-center gap-2 lg:flex">
          <ul className="flex items-center gap-0.5 xl:gap-1">
            {NavbarMenu.map((menu) => (
              <li key={menu.id}>
                {menu.children ? (
                  <NavDropdown title={menu.title} items={menu.children} variant="desktop" />
                ) : (
                  <NavLink
                    to={menu.path}
                    className={desktopLinkClass(isPathActive(location.pathname, menu.path))}
                  >
                    {menu.title}
                  </NavLink>
                )}
              </li>
            ))}
          </ul>

          {isNespressoPage && (
            <>
              <span className="mx-1 h-6 w-px bg-[#000080]/15" />
              <CartButton count={totalCount} onClick={() => setIsCartOpen(true)} />
            </>
          )}
        </div>

        {/* Mobile: cart + hamburger */}
        <div className="flex items-center gap-1 lg:hidden">
          {isNespressoPage && <CartButton count={totalCount} onClick={() => setIsCartOpen(true)} />}
          <button
            type="button"
            onClick={() => setIsMenuOpen((o) => !o)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-[#000080] transition-colors hover:bg-[#000080]/[0.06]"
          >
            <IoMdMenu
              className={`absolute text-3xl transition-all duration-300 ${
                isMenuOpen ? "rotate-90 scale-50 opacity-0" : "rotate-0 scale-100 opacity-100"
              }`}
            />
            <IoMdClose
              className={`absolute text-3xl transition-all duration-300 ${
                isMenuOpen ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-50 opacity-0"
              }`}
            />
          </button>
        </div>
      </nav>

      {/* Mobile menu (scrolls if taller than the screen) */}
      <div
        id="mobile-menu"
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out lg:hidden ${
          isMenuOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <ul className="flex max-h-[calc(100dvh-100px)] flex-col gap-1 overflow-y-auto border-t border-[#000080]/10 px-4 py-4">
            {NavbarMenu.map((menu) => (
              <li key={menu.id}>
                {menu.children ? (
                  <NavDropdown
                    title={menu.title}
                    items={menu.children}
                    variant="mobile"
                    onNavigate={closeMenu}
                  />
                ) : (
                  <NavLink
                    to={menu.path}
                    onClick={closeMenu}
                    tabIndex={isMenuOpen ? 0 : -1}
                    className={mobileLinkClass(isPathActive(location.pathname, menu.path))}
                  >
                    {menu.title}
                  </NavLink>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </div>
  );
};

export default Navbar;