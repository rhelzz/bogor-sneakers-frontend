"use client";

import { Menu, Search, ShoppingCart, User } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export default function Navbar() {
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollY = useRef(0);
  const ticking = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      if (!ticking.current) {
        window.requestAnimationFrame(() => {
          const currentScrollY = window.scrollY;

          if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
            // Scrolling down
            setIsVisible(false);
          } else {
            // Scrolling up
            setIsVisible(true);
          }

          lastScrollY.current = currentScrollY;
          ticking.current = false;
        });

        ticking.current = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const promoItems = [
    "Free shipping this winter season",
    "Special offer: 25% discount on purchases for toddlers",
    "Black Friday sale: save up to 60%",
    "Enjoy free shipping this week",
  ];

  const navItems = ["Collections", "Men", "Women", "Kids", "Baby", "Unisex"];

  return (
    <header className={`sticky top-0 z-50 transition-transform duration-300 ${
      isVisible ? "translate-y-0" : "-translate-y-full"
    }`}>
      <div className="hidden border-b border-[#cfe0ff] bg-[#f7fbff] lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-5 py-1 text-center text-[10px] font-semibold uppercase tracking-[0.16em] text-[#2f66ae]">
          {promoItems.map((item) => (
            <p key={item} className="truncate">
              {item}
            </p>
          ))}
        </div>
      </div>

      <div className="border-b border-white/10 bg-[#08090d]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <a href="#" className="leading-none text-white">
            <p className="font-heading text-[34px] font-extrabold uppercase italic tracking-tight">
              Bogor
            </p>
            <p className="text-[9px] uppercase tracking-[0.25em] text-[#9ea5b8]">Sneakers</p>
          </a>

          <nav className="hidden items-center gap-6 md:flex">
            {navItems.map((item) => (
              <a
                key={item}
                href="#"
                className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#ebedf2] transition hover:text-[#f33552]"
              >
                {item}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 text-white">
            <button
              type="button"
              aria-label="Search"
              className="rounded-full border border-white/15 p-2 transition hover:border-[#f33552] hover:text-[#f33552]"
            >
              <Search size={16} />
            </button>
            <button
              type="button"
              aria-label="Profile"
              className="rounded-full border border-white/15 p-2 transition hover:border-[#f33552] hover:text-[#f33552]"
            >
              <User size={16} />
            </button>
            <button
              type="button"
              aria-label="Cart"
              className="rounded-full border border-white/15 p-2 transition hover:border-[#f33552] hover:text-[#f33552]"
            >
              <ShoppingCart size={16} />
            </button>
            <button
              type="button"
              aria-label="Open menu"
              className="rounded-full border border-white/15 p-2 md:hidden"
            >
              <Menu size={16} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
