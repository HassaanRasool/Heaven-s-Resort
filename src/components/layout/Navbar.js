"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-white/80 backdrop-blur-md shadow-sm py-4"
          : "bg-transparent py-6"
      )}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-2xl font-serif font-bold tracking-wider hover:opacity-80 transition-opacity">
          <span className={cn("text-gold-700", !isScrolled && "text-gray-800 drop-shadow-md")}>
            HEAVENS
          </span>
          <span className={cn("text-gray-800 ml-2", !isScrolled && "text-gold-700 drop-shadow-md")}>
            RESORT
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8">
          {["Home", "Rooms", "Dining", "Wellness", "Contact"].map((item) => (
            <Link
              key={item}
              href={`/${item.toLowerCase() === "home" ? "" : item.toLowerCase()}`}
              className={cn(
                "text-sm font-medium tracking-wide transition-colors",
                isScrolled ? "text-gray-600 hover:text-gold-600" : "text-gold-500 hover:text-gold-700"
              )}
            >
              {item}
            </Link>
          ))}
          <Link
            href="/book"
            className={cn(
              "px-6 py-2.5 rounded-full text-sm font-semibold transition-all transform hover:scale-105 active:scale-95 border",
              isScrolled
                ? "bg-gold-600 text-white hover:bg-gold-700"
                : "bg-white text-gold-900 hover:bg-gray-100"
            )}
          >
            Book Now
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 text-gray-600"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
            <X className={cn("w-6 h-6", !isScrolled && "text-white")} />
          ) : (
            <Menu className={cn("w-6 h-6", !isScrolled && "text-white")} />
          )}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white border-t border-gray-100 shadow-lg md:hidden flex flex-col p-6 space-y-4"
          >
            {["Home", "Rooms", "Dining", "Wellness", "Contact"].map((item) => (
              <Link
                key={item}
                href={`/${item.toLowerCase() === "home" ? "" : item.toLowerCase()}`}
                className="text-lg text-gray-800 font-medium hover:text-gold-600"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item}
              </Link>
            ))}
            <Link
              href="/book"
              className="w-full text-center py-3 bg-gold-600 text-white rounded-lg font-semibold hover:bg-gold-700 transition"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Book Now
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
