"use client";

import Link from "next/link";
import { NAV_LINKS } from "@/lib/constants";

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function MobileMenu({ open, onClose }: Props) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-white p-6">
      <button onClick={onClose} className="mb-6 text-sm">
        Close ✕
      </button>

      <nav className="flex flex-col gap-6 text-lg font-medium">
        {NAV_LINKS.map((link) => (
          <Link key={link.label} href={link.href} onClick={onClose}>
            {link.label}
          </Link>
        ))}

        <Link
          href="#demo"
          className="mt-6 rounded-full bg-black px-6 py-3 text-white text-center"
        >
          Get a Demo
        </Link>
      </nav>
    </div>
  );
}
