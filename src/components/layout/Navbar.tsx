import { useState, useEffect, useRef } from "react";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const navLinks = [
    "HOME",
    "ABOUT US",
    "ROOMS",
    "SERVICES",
    "GALLERY",
    "OFFERS",
    "CONTACT",
  ];

  return (
    <nav
      ref={menuRef}
      className="sticky top-0 z-50 flex justify-between px-4 py-3 bg-hotel-green text-white shadow-md items-center"
    >
      {/* Logo */}
      <div className="font-bold text-lg tracking-wider text-hotel-gold">
        DIREDAWA RAS HOTEL
      </div>

      {/* Desktop Menu */}
      <div className="hidden md:flex gap-6 text-xs font-medium pt-1">
        {navLinks.map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase().replace(" ", "-")}`}
            className="relative group hover:text-hotel-gold transition-colors"
          >
            {item}
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-hotel-gold transition-all duration-300 group-hover:w-full"></span>
          </a>
        ))}
      </div>

      {/* Mobile Trigger Actions */}
      <div className="flex md:hidden gap-6 items-center">
        <a href="tel:+251251111223">
          <svg
            className="w-6 h-6 text-hotel-gold"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M6.62 10.79c1.44 2.83 3.76 5.15 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
          </svg>
        </a>
        <button onClick={() => setIsOpen(!isOpen)}>
          <svg
            className="w-8 h-8"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </div>

      {/* Transparent Mobile Dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-hotel-green/90 backdrop-blur-sm p-6 flex flex-col gap-4 md:hidden border-t border-white/10">
          {navLinks.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(" ", "-")}`}
              className="text-white hover:text-hotel-gold transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {item}
            </a>
          ))}
        </div>
      )}

      {/* Desktop Actions */}
      <div className="hidden md:flex items-center gap-6">
        <a
          href="tel:+251251111223"
          className="flex items-center gap-2 text-xs hover:text-hotel-gold transition-colors"
        >
          <svg
            className="w-4 h-4 text-hotel-gold"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M6.62 10.79c1.44 2.83 3.76 5.15 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
          </svg>
          <span>+251 251 111 223</span>
        </a>
        <button className="border border-hotel-gold px-4 py-1.5 text-xs hover:bg-hotel-gold transition-all">
          BOOK NOW
        </button>
      </div>
    </nav>
  );
};
