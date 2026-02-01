"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

interface HeaderProps {
  variant?: "dark" | "light";
}

export function Header({ variant = "dark" }: HeaderProps) {
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);

  const isDark = variant === "dark";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 ${
        isDark ? "bg-[#1e1e1f]/80" : "bg-[#f7f7ef]/80"
      } backdrop-blur-md`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <img
            src="https://ext.same-assets.com/143046761/681129598.svg"
            alt="Lovable"
            className="h-7"
          />
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-1">
          {/* Solutions Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setSolutionsOpen(true)}
            onMouseLeave={() => setSolutionsOpen(false)}
          >
            <button
              className={`flex items-center gap-1 px-4 py-2 text-sm font-medium ${
                isDark
                  ? "text-white/90 hover:text-white"
                  : "text-[#1e1e1f]/90 hover:text-[#1e1e1f]"
              } transition-colors`}
            >
              Solutions
              <ChevronDown className="w-4 h-4" />
            </button>
            {solutionsOpen && (
              <div
                className={`absolute top-full left-0 mt-1 w-48 rounded-lg shadow-lg border ${
                  isDark
                    ? "bg-[#2a2a2b] border-white/10"
                    : "bg-white border-[#1e1e1f]/10"
                } py-2`}
              >
                {[
                  { href: "/founders", label: "Founders" },
                  { href: "/product-managers", label: "Product Managers" },
                  { href: "/designers", label: "Designers" },
                  { href: "/marketers", label: "Marketers" },
                  { href: "/prototypes", label: "Prototyping" },
                  { href: "/tools", label: "Internal Tools" },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`block px-4 py-2 text-sm ${
                      isDark
                        ? "text-white/80 hover:text-white hover:bg-white/5"
                        : "text-[#1e1e1f]/80 hover:text-[#1e1e1f] hover:bg-[#1e1e1f]/5"
                    } transition-colors`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Resources Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setResourcesOpen(true)}
            onMouseLeave={() => setResourcesOpen(false)}
          >
            <button
              className={`flex items-center gap-1 px-4 py-2 text-sm font-medium ${
                isDark
                  ? "text-white/90 hover:text-white"
                  : "text-[#1e1e1f]/90 hover:text-[#1e1e1f]"
              } transition-colors`}
            >
              Resources
              <ChevronDown className="w-4 h-4" />
            </button>
            {resourcesOpen && (
              <div
                className={`absolute top-full left-0 mt-1 w-40 rounded-lg shadow-lg border ${
                  isDark
                    ? "bg-[#2a2a2b] border-white/10"
                    : "bg-white border-[#1e1e1f]/10"
                } py-2`}
              >
                {[
                  { href: "/discover", label: "Discover" },
                  { href: "/blog", label: "Blog" },
                  { href: "/partners", label: "Partners" },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`block px-4 py-2 text-sm ${
                      isDark
                        ? "text-white/80 hover:text-white hover:bg-white/5"
                        : "text-[#1e1e1f]/80 hover:text-[#1e1e1f] hover:bg-[#1e1e1f]/5"
                    } transition-colors`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Direct Links */}
          {[
            { href: "/enterprise", label: "Enterprise" },
            { href: "/pricing", label: "Pricing" },
            { href: "/community", label: "Community" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`px-4 py-2 text-sm font-medium ${
                isDark
                  ? "text-white/90 hover:text-white"
                  : "text-[#1e1e1f]/90 hover:text-[#1e1e1f]"
              } transition-colors`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Auth Buttons */}
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className={`px-4 py-2 text-sm font-medium rounded-lg border ${
              isDark
                ? "text-white border-white/20 hover:bg-white/5"
                : "text-[#1e1e1f] border-[#1e1e1f]/20 hover:bg-[#1e1e1f]/5"
            } transition-colors`}
          >
            Log in
          </Link>
          <Link
            href="/signup"
            className={`px-4 py-2 text-sm font-medium rounded-lg ${
              isDark
                ? "bg-white text-[#1e1e1f] hover:bg-white/90"
                : "bg-[#1e1e1f] text-white hover:bg-[#1e1e1f]/90"
            } transition-colors`}
          >
            Get started
          </Link>
        </div>
      </div>
    </header>
  );
}
