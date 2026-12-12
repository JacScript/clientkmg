


// import React, { useState } from "react";
// import { IoMdMenu, IoMdClose, IoMdCart } from "react-icons/io";
// import { NavLink, useLocation } from "react-router-dom";
// import Logo from "../assets/kmnew.png";
// import { useCart } from "../context/CartContext";
// import CartDrawer from "./CartDrawer";

// const NavbarMenu = [
//   { id: 6, title: "About Us", path: "/about-us" },
//   { id: 1, title: "Travel And Tours", path: "/" },
//   { id: 3, title: "Kiswahili", path: "/kiswahili" },
//   { id: 5, title: "Holiday Home", path: "/holiday-home" },
//   { id: 7, title: "Nespresso", path: "/nespresso" },
// ];

// const Navbar = () => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [isCartOpen, setIsCartOpen] = useState(false);
//   const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

//   const location = useLocation();
//   const isNespressoPage = location.pathname.startsWith("/nespresso");
//   const { totalCount } = useCart();

//   const CartButton = () => (
//     <button
//       onClick={() => setIsCartOpen(true)}
//       aria-label="Open cart"
//       className="relative text-[#000080]"
//     >
//       <IoMdCart className="text-3xl" />
//       {totalCount > 0 && (
//         <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#C9A24B] text-xs font-bold text-white">
//           {totalCount}
//         </span>
//       )}
//     </button>
//   );

//   return (
//     <nav className="z-20 text-white sticky h-[95%]">
//       <div className="container mx-auto flex justify-between items-center px-4 py-2 h-full">
//         {/* Logo — h-auto with w-auto so the image scales naturally at each
//             breakpoint instead of being forced into a fixed box; shrink-0
//             keeps it from getting squashed when the nav links + cart icon
//             crowd the row on medium-width screens. */}
//         <div className="flex justify-center items-center h-full">
//           <NavLink to="/">
//             <img
//               src={Logo}
//               className="h-12 w-auto shrink-0 object-contain sm:h-14 md:h-16 lg:h-20 xl:h-[110px]"
//               alt="logo"
//             />
//           </NavLink>
//         </div>

//         {/* Desktop Menu */}
//         <div className="hidden lg:flex items-center gap-4">
//           <ul className="flex items-center text-[#000080] font-bold gap-2">
//             {NavbarMenu.map((menu) => (
//               <li key={menu.id}>
//                 <NavLink
//                   to={menu.path}
//                   exact
//                   className="inline-block py-2 relative px-3 group md:text-lg lg:text-sm xl:text-base"
//                 >
//                   <span className="relative z-10">{menu.title}</span>
//                   <div className="absolute left-1/2 w-0 h-0.5 bg-[#000080] transform -translate-x-1/2 group-hover:w-full transition-all duration-300 ease-in-out"></div>
//                 </NavLink>
//               </li>
//             ))}
//           </ul>

//           {isNespressoPage && <CartButton />}
//         </div>

//         {/* Mobile Cart + Hamburger */}
//         <div className="flex items-center gap-4 lg:hidden">
//           {isNespressoPage && <CartButton />}

//           {isMenuOpen ? (
//             <IoMdClose className="text-4xl cursor-pointer text-[#000080]" onClick={toggleMenu} />
//           ) : (
//             <IoMdMenu className="text-4xl cursor-pointer text-[#000080]" onClick={toggleMenu} />
//           )}
//         </div>
//       </div>

//       {/* Mobile Menu */}
//       {isMenuOpen && (
//         <div className="lg:hidden bg-white text-[#000080] py-4 px-8">
//           <ul className="flex flex-col gap-4 font-semibold">
//             {NavbarMenu.map((menu) => (
//               <li key={menu.id}>
//                 <NavLink
//                   to={menu.path}
//                   exact
//                   activeClassName="underline text-[#000080]"
//                   className="py-2 px-3 flex items-center justify-center"
//                   onClick={toggleMenu}
//                 >
//                   {menu.title}
//                 </NavLink>
//               </li>
//             ))}
//           </ul>
//         </div>
//       )}

//       <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
//     </nav>
//   );
// };

// export default Navbar;




import React, { useState, useEffect } from "react";
import { IoMdMenu, IoMdClose, IoMdCart, IoMdHome, IoMdBriefcase } from "react-icons/io";
import { NavLink, useLocation } from "react-router-dom";
import Logo from "../assets/kmnew.png";
import { useCart } from "../context/CartContext";
import CartDrawer from "./CartDrawer";
import NavDropdown from "./NavDropdown";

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

const desktopLinkClass = ({ isActive }) =>
  `rounded-full px-4 py-2 text-sm xl:text-[15px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#000080]/40 ${
    isActive
      ? "bg-[#000080]/[0.07] text-[#000080]"
      : "text-[#000080]/75 hover:bg-[#000080]/[0.04] hover:text-[#000080]"
  }`;

const mobileLinkClass = ({ isActive }) =>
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

  // Shadow + stronger background once the page scrolls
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

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled || isMenuOpen
          ? "bg-white/90 shadow-[0_8px_30px_-12px_rgba(0,0,64,0.18)] backdrop-blur-md"
          : "bg-white"
      }`}
    >
      <nav className="container mx-auto flex h-16 lg:h-[72px] items-center justify-between px-4">
        {/* Logo */}
        <NavLink to="/" className="flex h-full shrink-0 items-center" aria-label="KM Group home">
          <img src={Logo} alt="KM Group" className="h-10 w-auto object-contain md:h-24" />
        </NavLink>

        {/* Desktop menu */}
        <div className="hidden lg:flex items-center gap-2">
          <ul className="flex items-center gap-1">
            {NavbarMenu.map((menu) => (
              <li key={menu.id}>
                {menu.children ? (
                  <NavDropdown title={menu.title} items={menu.children} variant="desktop" />
                ) : (
                  <NavLink to={menu.path} end className={desktopLinkClass}>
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

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`grid lg:hidden transition-[grid-template-rows,opacity] duration-300 ease-out ${
          isMenuOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <ul className="flex flex-col gap-1 border-t border-[#000080]/10 px-4 py-4">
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
                    end
                    onClick={closeMenu}
                    tabIndex={isMenuOpen ? 0 : -1}
                    className={mobileLinkClass}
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
    </header>
  );
};

export default Navbar;