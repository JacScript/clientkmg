import React, { useState, useEffect } from "react";
import { FaXTwitter, FaWhatsapp, FaInstagram } from "react-icons/fa6";
import { MdLocationOn } from "react-icons/md";
import { CiMail } from "react-icons/ci";
import IconComponent from "./IconComponent";
import DotGrid from "./DotGrid";
import Navbar from "./Navbar";

const LOCATIONS = [
  {
    address: "14 Nakwambela Street, Bahari Beach, Dar Es Salaam, Tanzania",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=14+Nakwambela+Street,+Bahari+Beach,+Dar+Es+Salaam,+Tanzania",
  },
  {
    address: "74 Rue Du Marechal Foch, 76350 Oissel, France",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=74+Rue+Du+Marechal+Foch,+76350+Oissel,+France",
  },
];

const BOOK_NOW_URL =
  "https://wa.me/33771948786?text=" +
  encodeURIComponent(
    "Good day, I am interested in booking travel arrangements and would like to inquire about your available tour packages."
  );

/**
 * Fixed site header = thin info strip (h-9 / 36px) + Navbar (64px mobile, 72px desktop).
 * Total height: 100px mobile, 108px desktop. Pages must leave that much space
 * at the top: pt-[100px] lg:pt-[108px] on the page wrapper (or the hero).
 */
const TopBar = () => {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  // Swap address every 10s with a quick fade/slide
  useEffect(() => {
    let swapTimer;
    const interval = setInterval(() => {
      setVisible(false);
      swapTimer = setTimeout(() => {
        setIndex((i) => (i + 1) % LOCATIONS.length);
        setVisible(true);
      }, 300);
    }, 10000);
    return () => {
      clearInterval(interval);
      clearTimeout(swapTimer);
    };
  }, []);

  const location = LOCATIONS[index];

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* ===== Info strip ===== */}
      <div className="relative h-9 overflow-hidden bg-blue-400 text-white">
        <div className="pointer-events-none absolute inset-0 opacity-60">
          <DotGrid className="h-full w-full" />
        </div>

        <div className="relative mx-auto flex h-full max-w-7xl items-center justify-center gap-4 px-4 text-xs sm:text-sm md:justify-between lg:px-8">
          {/* Left: address + email */}
          <div className="hidden min-w-0 items-center gap-6 md:flex">
            <a
              href={location.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="Open in Google Maps"
              className="hidden min-w-0 items-center gap-1.5 transition-colors hover:text-blue-100 lg:flex"
            >
              <MdLocationOn className="shrink-0" size={16} />
              <span
                className={`truncate transition-all duration-300 ${
                  visible ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"
                }`}
              >
                {location.address}
              </span>
            </a>

            <a
              href="mailto:info@kaimaembe.com"
              className="flex shrink-0 items-center gap-1.5 transition-colors hover:text-blue-100"
            >
              <CiMail className="shrink-0" size={16} />
              info@kaimaembe.com
            </a>
          </div>

          {/* Right: Book Now + socials */}
          <div className="flex shrink-0 items-center gap-4">
            <a
              href={BOOK_NOW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-white/15 px-3 py-0.5 font-semibold ring-1 ring-white/30 transition-colors hover:bg-white hover:text-blue-500"
            >
              Book Now
            </a>
            <span className="h-4 w-px bg-white/30" />
            <div className="flex items-center gap-3">
              <IconComponent link="https://wa.me/33771948786?text=Hello" icon={FaWhatsapp} />
              <IconComponent link="#" icon={FaXTwitter} />
              <IconComponent link="https://instagram.com/kmgroup.travel_and_tours/" icon={FaInstagram} />
            </div>
          </div>
        </div>
      </div>

      {/* ===== Main navbar ===== */}
      <Navbar />
    </header>
  );
};

export default TopBar;