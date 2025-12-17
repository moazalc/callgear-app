"use client";

import { useState } from "react";
import Link from "next/link";

export default function FeaturesMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button className="text-md  text-gray-800 px-5 py-3 rounded-xl transition-all ease-in-out duration-300 hover:text-black hover:bg-white hover:shadow-md ">
        Features
      </button>

      {open && (
        <div className="top-full absolute left-0 mt-2 w-225 rounded-lg bg-white shadow-lg border border-gray-200 p-6 z-50">
          <div className="grid grid-cols-3 gap-8 divide-x divide-gray-200">
            {/* Column 1 */}
            <div className="px-6">
              <p className="mb-4 font-semibold">Top Features</p>
              <ul className="space-y-3 text-gray-700">
                <li>Virtual Numbers</li>
                <li>Voice Greeting</li>
                <li>Interactive Voice Response</li>
                <li>Callback for Missed Calls</li>
                <li>Call Recording</li>
                <li>Statistics and Reporting</li>
                <li>Integrations</li>
              </ul>
              <Link href="#" className="mt-4 inline-block text-pink-500">
                All Features →
              </Link>
            </div>

            {/* Column 2 */}
            <div className="px-6">
              <p className="mb-4 font-semibold">By industries</p>
              <ul className="space-y-3 text-gray-700">
                <li>IT</li>
                <li>Real Estate</li>
                <li>Auto</li>
                <li>Digital Marketing Agencies</li>
                <li>E-commerce</li>
                <li>Education</li>
                <li>Healthcare</li>
                <li>Call Center</li>
              </ul>
              <Link href="#" className="mt-4 inline-block text-pink-500">
                More →
              </Link>
            </div>

            {/* Column 3 */}
            <div className="px-6">
              <p className="mb-4 font-semibold">By departments</p>
              <ul className="space-y-3 text-gray-700">
                <li>For CEO</li>
                <li>For CTO</li>
                <li>For Head of Marketing</li>
                <li>For Head of Sales</li>
                <li>For Office Manager</li>
                <li>For CRM Administrator</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
