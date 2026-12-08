import { useState } from "react";

const navLinks = [
  ["Home", "#home"],
  ["About Us", "#about"],
  ["Amenities", "#amenities"],
  ["Approvals", "#approvals"],
  ["Gallery", "#gallery"],
  ["Contact Us", "#contact"],
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="w-full sticky top-0 z-50 bg-white shadow-sm">

      {/* TOP BAR */}
      <div className="hidden lg:block bg-[#102b49] text-white">
        <div className="max-w-[1440px] mx-auto px-8 py-2 flex justify-between items-center">
          <p className="text-[11px] tracking-wide text-gray-200">
            Premium Plotted Development | Sultanpur Road, Lucknow
          </p>

          <div className="flex items-center gap-6 text-[11px]">
            <a
              href="tel:7800340223"
              className="hover:text-[#d9ad63] transition"
            >
              ☎ +91 7800340223
            </a>

            <span className="text-[#d9ad63]">
              Your Dream Destination
            </span>
          </div>
        </div>
      </div>

      {/* MAIN NAVBAR */}
      <div className="max-w-[1440px] mx-auto min-h-[76px] px-4 sm:px-6 lg:px-8 xl:px-12 flex items-center justify-between">

        {/* LOGO */}
        <a
          href="#home"
          onClick={() => setMenuOpen(false)}
          className="flex flex-col shrink-0 leading-none"
        >
          <h1 className="text-[25px] sm:text-[29px] font-extrabold tracking-tight text-[#17365d]">
            APEX <span className="text-[#c99a4a]">CITY</span>
          </h1>

          <span className="text-[7px] sm:text-[8px] tracking-[3px] text-gray-500 mt-2">
            YOUR DREAM DESTINATION
          </span>
        </a>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden xl:flex items-center gap-5 2xl:gap-8">
          {navLinks.map(([name, link]) => (
            <a
              key={name}
              href={link}
              className="relative text-[13px] font-semibold text-[#26384d] hover:text-[#c99a4a] transition-colors duration-300 whitespace-nowrap group"
            >
              {name}

              <span className="absolute left-0 -bottom-2 w-0 h-[2px] bg-[#c99a4a] group-hover:w-full transition-all duration-300"></span>
            </a>
          ))}
        </nav>

        {/* DESKTOP ACTION BUTTONS */}
        <div className="hidden xl:flex items-center gap-3">

          <a
            href="tel:7800340223"
            className="flex items-center gap-2 border border-[#17365d] text-[#17365d] px-4 py-3 text-[12px] font-bold hover:bg-[#17365d] hover:text-white transition duration-300"
          >
            ☎ Call Now
          </a>

          <a
            href="#contact"
            className="bg-[#c99a4a] text-white px-5 py-3 text-[12px] font-bold hover:bg-[#17365d] transition duration-300"
          >
            BOOK SITE VISIT
          </a>

        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="xl:hidden w-11 h-11 flex items-center justify-center text-[#17365d] text-3xl rounded-md hover:bg-gray-100 transition"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? "×" : "☰"}
        </button>

      </div>

      {/* MOBILE / TABLET MENU */}
      {menuOpen && (
        <nav
          id="mobile-navigation"
          className="xl:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-100 px-5 sm:px-8 py-5 flex flex-col gap-1"
        >
          {navLinks.map(([name, link]) => (
            <a
              key={name}
              href={link}
              onClick={() => setMenuOpen(false)}
              className="w-full py-3 px-2 text-[14px] font-semibold text-[#26384d] border-b border-gray-100 hover:text-[#c99a4a] hover:bg-gray-50 transition"
            >
              {name}
            </a>
          ))}

          <a
            href="tel:7800340223"
            className="mt-4 bg-[#17365d] text-white text-center py-3.5 text-sm font-bold hover:bg-[#c99a4a] transition"
          >
            ☎ Call: 7800340223
          </a>

          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="bg-[#c99a4a] text-white text-center py-3.5 text-sm font-bold hover:bg-[#17365d] transition"
          >
            BOOK SITE VISIT
          </a>
        </nav>
      )}

    </header>
  );
}