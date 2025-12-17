"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { NAV_LINKS, PHONE_NUMBER } from "@/lib/constants";
import FeaturesMenu from "@/components/navigation/FeaturesMenu";
import MobileMenu from "@/components/navigation/MobileMenu";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`relative  inset-x-0 top-4 z-50 w-full transition-all duration-300 ${
        scrolled ? "bg-white/80 backdrop-blur-md shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-5">
            {/* Logo */}
            <Link href="/" className="text-2xl font-semibold">
              call<span className="text-pink-500">manager</span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-3">
              {NAV_LINKS.map((link) =>
                link.hasMega ? (
                  <FeaturesMenu key={link.label} />
                ) : (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="text-md text-gray-800 px-5 py-2 rounded-xl transition-all ease-in-out duration-300 hover:text-black hover:bg-white hover:shadow-md "
                  >
                    {link.label}
                  </Link>
                )
              )}
            </nav>
          </div>

          {/* Right Actions */}
          <div className=" hidden lg:flex items-center gap-4">
            <Link
              href="#demo"
              className="rounded-xl bg-white px-5 py-3 text-sm font-medium shadow-sm hover:bg-gray-100 ease-in-out duration-300"
            >
              Get a Demo
            </Link>

            <span className="rounded-xl bg-white px-5 py-3 text-sm font-medium shadow-sm hover:bg-gray-100 ease-in-out duration-300 cursor-pointer">
              {PHONE_NUMBER}
            </span>

            <span className="rounded-xl bg-white px-3 py-3 text-sm font-medium shadow-sm hover:bg-gray-100 ease-in-out duration-300">
              EN ⮛
            </span>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileOpen(true)}
            className="lg:hidden flex flex-col gap-1"
          >
            <span className="h-0.5 w-6 bg-black" />
            <span className="h-0.5 w-6 bg-black" />
            <span className="h-0.5 w-6 bg-black" />
          </button>
        </div>
      </div>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </header>
  );
}
