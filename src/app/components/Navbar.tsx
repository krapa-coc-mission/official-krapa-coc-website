"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Gallery", href: "#gallery" },
    { name: "Contact", href: "#contact" },
    { name: "Donate", href: "#donate" },
  ];

  return (
    <nav className="bg-white/70 backdrop-blur-md shadow-sm fixed top-0 left-0 w-full z-50 border-b border-white/30">
      <div className="container mx-auto flex justify-between items-center px-4 py-2">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <Image
            src="/logo.png"
            alt="Church of Christ Krapa Logo"
            width={42}
            height={42}
            className="rounded-full shadow-sm"
          />
          <span className="text-lg md:text-xl font-bold text-blue-900 tracking-tight">
            Church of Christ Krapa
          </span>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden text-blue-900 focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d={
                isOpen
                  ? "M6 18L18 6M6 6l12 12"
                  : "M4 6h16M4 12h16M4 18h16"
              }
            />
          </svg>
        </button>

        {/* Desktop Links */}
        <ul className="hidden lg:flex lg:space-x-6 font-medium text-blue-900">
          {navLinks.map((link) => (
            <li key={link.name} className="relative group">
              <Link href={link.href} className="transition-colors duration-300">
                {link.name}
              </Link>
              {/* Underline Animation */}
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-yellow-500 transition-all duration-300 group-hover:w-full" />
            </li>
          ))}
        </ul>
      </div>

      {/* Mobile Menu Animation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden bg-white/95 shadow-md rounded-b-xl border-t border-gray-100"
          >
            <ul className="flex flex-col space-y-3 py-4 px-6 font-medium text-blue-900">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="block hover:text-yellow-500 transition"
                    onClick={() => setIsOpen(false)}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
