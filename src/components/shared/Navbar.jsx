"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@heroui/react";
import { FiMenu, FiX } from "react-icons/fi";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const path = usePathname();
  const navItems = [
     { label: "Home", href: "/" },
    { label: "Courses", href: "/courses" },
    { label: "About", href: "/about" },
   
  ];
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-[#E2E8F0] bg-white">
      <div className="mx-auto flex h-[76px] max-w-[1280px] items-center justify-between px-5 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          className="text-[20px] font-semibold tracking-[-0.02em] text-[#0F172A]"
        >
          CourseHub
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden h-full items-center md:flex">
          <ul className="flex h-full items-center gap-1">
            {navItems.map((item) => (
              <li key={item.label} className="h-full">
                <Link
                  href={item.href}
                  className={`relative flex h-full items-center px-4 text-[14px] font-medium transition-colors duration-200 ${
                    path === item.href
                      ? "text-[#2563EB]"
                      : "text-[#475569] hover:text-[#0F172A]"
                  }`}
                >
                  {item.label}

                  {path === item.href && (
                    <span className="absolute bottom-0 left-0 right-0 mx-auto h-[2px] w-[49px] bg-[#2563EB]" />
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Sign In */}
        <div className="hidden md:block">
          <Link href="/signin">
            <Button
              radius="sm"
              className="h-[36px] min-w-[65px] bg-[#2563EB] px-4 text-[12px] font-medium text-white shadow-none hover:bg-[#1D4ED8]"
            >
              Sign In
            </Button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          className="flex h-10 w-10 items-center justify-center rounded-md text-[#0F172A] transition-colors hover:bg-[#F8FAFC] md:hidden"
        >
          {isMenuOpen ? (
            <FiX className="h-5 w-5" />
          ) : (
            <FiMenu className="h-5 w-5" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="border-t border-[#E2E8F0] bg-white md:hidden">
          <div className="mx-auto max-w-[1280px] px-5 py-3 sm:px-6">
            <ul className="flex flex-col">
              {navItems.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className={`flex items-center rounded-md px-3 py-3 text-[14px] font-medium transition-colors ${
                      item.active
                        ? "bg-[#EEF2FF] text-[#2563EB]"
                        : "text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0F172A]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}

              <li className="mt-2 border-t border-[#E2E8F0] pt-3">
                <Link href={"/login"}>
                  <Button
                    as={Link}
                    href="/signin"
                    onClick={() => setIsMenuOpen(false)}
                    radius="sm"
                    className="h-10 w-full bg-[#2563EB] text-sm font-medium text-white shadow-none hover:bg-[#1D4ED8]"
                  >
                    Sign In
                  </Button>
                </Link>
              </li>
            </ul>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
