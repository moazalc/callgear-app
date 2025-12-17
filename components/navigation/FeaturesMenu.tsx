"use client";

import Link from "next/link";
import { useState } from "react";

export default function FeaturesMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      {/* Trigger */}
      <button
        className="
          text-md text-gray-800 px-5 py-2 rounded-xl
          transition-all duration-300
          hover:text-black hover:bg-white hover:shadow-md
        "
      >
        Features
      </button>

      {/* Mega menu */}
      <div
        className={`
          absolute left-0 top-full w-full
          bg-muted border-b border-border z-50
          transition-opacity duration-200
          ${open ? "opacity-100 visible" : "opacity-0 invisible"}
        `}
      >
        <div className="mx-auto max-w-7xl px-4 py-10">
          <div className="flex">
            <div className="flex-1 border-r border-border">
              <h3 className="mb-6 font-semibold text-foreground">
                Top Features
              </h3>
              <ul className="space-y-4">
                <li>
                  <Link
                    href="#"
                    className="text-sm text-foreground hover:text-accent-primary transition-colors"
                  >
                    Virtual Numbers
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="text-sm text-foreground hover:text-accent-primary transition-colors"
                  >
                    Voice Greeting
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="text-sm text-foreground hover:text-accent-primary transition-colors"
                  >
                    Interactive Voice Response
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="text-sm text-foreground hover:text-accent-primary transition-colors"
                  >
                    Callback for Missed Calls
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="text-sm text-foreground hover:text-accent-primary transition-colors"
                  >
                    Call Recording
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="text-sm text-foreground hover:text-accent-primary transition-colors"
                  >
                    Statistics and Reporting
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="text-sm text-foreground hover:text-accent-primary transition-colors"
                  >
                    Whisper Messages
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="text-sm text-foreground hover:text-accent-primary transition-colors"
                  >
                    Integrations
                  </Link>
                </li>
                <li className="pt-4">
                  <Link
                    href="#"
                    className="inline-flex items-center gap-1 text-sm font-medium text-accent-primary"
                  >
                    All Features <span>→</span>
                  </Link>
                </li>
              </ul>
            </div>

            <div className="flex-1 px-16 border-r border-border">
              <h3 className="mb-6 font-semibold text-foreground">
                By industries
              </h3>
              <ul className="space-y-4">
                <li>
                  <Link
                    href="#"
                    className="text-sm text-foreground hover:text-accent-primary transition-colors"
                  >
                    IT
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="text-sm text-foreground hover:text-accent-primary transition-colors"
                  >
                    Real Estate
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="text-sm text-foreground hover:text-accent-primary transition-colors"
                  >
                    Auto
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="text-sm text-foreground hover:text-accent-primary transition-colors"
                  >
                    Digital Marketing Agencies
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="text-sm text-foreground hover:text-accent-primary transition-colors"
                  >
                    E-commerce
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="text-sm text-foreground hover:text-accent-primary transition-colors"
                  >
                    Education
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="text-sm text-foreground hover:text-accent-primary transition-colors"
                  >
                    Healthcare
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="text-sm text-foreground hover:text-accent-primary transition-colors"
                  >
                    Call Center
                  </Link>
                </li>
                <li className="pt-4">
                  <Link
                    href="#"
                    className="inline-flex items-center gap-1 text-sm font-medium text-foreground"
                  >
                    More <span>→</span>
                  </Link>
                </li>
              </ul>
            </div>

            <div className="flex-1 pl-16">
              <h3 className="mb-6 font-semibold text-foreground">
                By departments
              </h3>
              <ul className="space-y-4">
                <li>
                  <Link
                    href="#"
                    className="text-sm text-foreground hover:text-accent-primary transition-colors"
                  >
                    for CEO
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="text-sm text-foreground hover:text-accent-primary transition-colors"
                  >
                    for CTO
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="text-sm text-foreground hover:text-accent-primary transition-colors"
                  >
                    for Commercial Director
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="text-sm text-foreground hover:text-accent-primary transition-colors"
                  >
                    for Head of Marketing
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="text-sm text-foreground hover:text-accent-primary transition-colors"
                  >
                    for Head of Sales
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="text-sm text-foreground hover:text-accent-primary transition-colors"
                  >
                    for Office manager
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="text-sm text-foreground hover:text-accent-primary transition-colors"
                  >
                    for CRM Administrator
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
