import React, { useState } from "react";
import { Link, useLocation } from "react-router";
import { PiLampFill } from "react-icons/pi";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  const links = [
    { to: "/", name: "الرئيسية" },
    { to: "/store", name: "تسوق", icon: "downArrow.svg" },
    { to: "/about", name: "عننا" },
    { to: "/contact", name: "تواصل معنا" },
  ];

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <>
      <section
        className={`${
          isHome ? "bg-transparent" : "bg-[var(--main-color)]"
        } w-full relative z-30`}>
        <header
          dir="rtl"
          className="container flex justify-between items-center h-[48.83px]">
          {/* Logo Section */}
          <section className="flex items-center gap-2">
            <span className="text-white text-lg sm:text-xl font-bold">
              Furniter
            </span>
            <PiLampFill
              className={`w-8 h-8 sm:w-10 sm:h-10 text-[var(--main-color)] ${
                !isHome ? "text-white" : ""
              }`}
            />
          </section>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-4 xl:gap-6">
            {links.map((link) => (
              <Link
                className="text-white text-sm xl:text-base font-bold flex items-center gap-1 hover:text-gray-200 transition-colors duration-200"
                key={link.to}
                to={link.to}>
                {link.icon && <img className={`w-2 h-2 `} src={link.icon} />}
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Desktop Actions */}
          <section className="hidden md:flex items-center gap-2 lg:gap-3">
            <section className="flex items-center gap-2 lg:gap-4">
              <img
                className={`w-4 h-4 lg:w-5 lg:h-5 cursor-pointer hover:opacity-80 transition-opacity 
                `}
                src="Search.svg"
                alt="search"
              />
              <img
                className={`w-4 h-4 lg:w-5 lg:h-5 cursor-pointer hover:opacity-80 transition-opacity `}
                src="fav.svg"
                alt="fav"
              />
              <section className="relative">
                <span className="absolute border-2 border-white top-[-10px] right-[-8px] lg:top-[-15px] lg:right-[-12px] bg-[var(--main-color)] text-white text-[6px] font-bold rounded-full px-0.5 lg:px-1 py-0.25 lg:py-0.5">
                  4
                </span>
                <img
                  className={`w-4 h-4 lg:w-5 lg:h-5 cursor-pointer hover:opacity-80 transition-opacity `}
                  src="basket.svg"
                  alt="basket"
                />
              </section>
              <section className="relative">
                <span className="absolute border-2 border-white top-[-10px] right-[-8px] lg:top-[-15px] lg:right-[-12px] bg-[var(--main-color)] text-white text-[6px] font-bold rounded-full px-0.5 lg:px-1 py-0.25 lg:py-0.5">
                  2
                </span>
                <img
                  className={`w-4 h-4 lg:w-5 lg:h-5 cursor-pointer hover:opacity-80 transition-opacity `}
                  src="notification.svg"
                  alt="notification"
                />
              </section>
            </section>
            <section
              className={`flex items-center gap-1 lg:gap-2 cursor-pointer rounded-md px-2 lg:px-3 py-1 hover:opacity-90 transition-opacity ${
                isHome ? "bg-[var(--main-color)]" : "bg-white"
              }`}>
              <span
                className={`text-sm lg:text-base font-bold ${
                  isHome ? "text-white" : "text-[var(--main-color)]"
                }`}>
                حسابى
              </span>
              <img
                className="w-6 h-6 lg:w-8 lg:h-8 rounded-full"
                src="./Mask group.png"
                alt="user"
              />
            </section>
          </section>

          {/* Mobile Actions & Burger Menu */}
          <section className="flex items-center gap-3 md:hidden">
            {/* Essential mobile icons */}
            <section className="relative">
              <span className="border-2 absolute top-[-10px] right-[-10px] bg-[var(--main-color)] text-white text-[6px] font-bold rounded-full px-1 py-0.5">
                4
              </span>
              <img
                className={`w-4 h-4 cursor-pointer `}
                src="basket.svg"
                alt="basket"
              />
            </section>

            {/* Burger Menu Button */}
            <button
              onClick={toggleMenu}
              className="text-white focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50 rounded p-1"
              aria-label="Toggle menu">
              <svg
                className="w-6 h-6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor">
                {isMenuOpen ? (
                  <path d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </section>
        </header>
      </section>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-black opacity-60 z-40 md:hidden"
          onClick={toggleMenu}
        />
      )}

      {/* Mobile Menu */}
      <div
        className={`fixed bg-gray-900 top-0 right-0 h-full w-80 transform transition-transform duration-300 ease-in-out z-50 md:hidden ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}>
        <div className="p-6">
          {/* Mobile Menu Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2">
              <span className="text-white text-lg font-bold">Furniter</span>
              <img
                className={`w-8 h-8 ${!isHome ? "invert" : ""}`}
                src="Furniter.svg"
                alt="Furniter"
              />
            </div>
            <button
              onClick={toggleMenu}
              className="text-white hover:text-gray-300">
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Mobile Navigation Links */}
          <nav className="space-y-4 mb-8" dir="rtl">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={toggleMenu}
                className="flex items-center gap-2 text-white text-lg font-bold py-3 px-4 rounded-lg hover:bg-gray-800 transition-colors duration-200">
                {link.icon && <img className="w-3 h-3" src={link.icon} />}
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Mobile Actions */}
          <div className="space-y-4 border-t border-gray-700 pt-6">
            <div className="flex items-center justify-around">
              <img
                className={`w-6 h-6 cursor-pointer hover:opacity-80 `}
                src="Search.svg"
                alt="search"
              />
              <img
                className={`w-6 h-6 cursor-pointer hover:opacity-80 `}
                src="fav.svg"
                alt="fav"
              />
              <div className="relative">
                <span className="absolute top-[-8px] right-[-8px] bg-[var(--main-color)] text-white text-[8px] font-bold rounded-full px-2 py-1">
                  4
                </span>
                <img
                  className={`w-6 h-6 cursor-pointer hover:opacity-80 `}
                  src="basket.svg"
                  alt="basket"
                />
              </div>
              <div className="relative">
                <span className="absolute top-[-8px] right-[-8px] bg-[var(--main-color)] text-white text-[8px] font-bold rounded-full px-2 py-1">
                  2
                </span>
                <img
                  className={`w-6 h-6 cursor-pointer hover:opacity-80 `}
                  src="notification.svg"
                  alt="notification"
                />
              </div>
            </div>

            <div
              className={`flex items-center justify-center gap-2 cursor-pointer rounded-md px-4 py-3 hover:opacity-90 transition-opacity bg-[var(--main-color)]`}>
              <span className={`text-base font-bold text-white`}>حسابى</span>
              <img
                className="w-8 h-8 rounded-full"
                src="./Mask group.png"
                alt="user"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
