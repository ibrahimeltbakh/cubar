import React, { useState } from "react";
import { Link } from "react-router";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const links = [
    { to: "/", name: "الرئيسية" },
    { to: "shop", name: "تسوق", icon: "downArrow.svg" },
    { to: "about", name: "عننا" },
    { to: "/contact", name: "تواصل معنا" },
  ];

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <>
      {/* <header
      dir="rtl"
      className="container  flex justify-between items-center h-[48.83px] bg-transparent ">
      <section className="flex items-center gap-2">
        <span className="text-white text-[20px] font-bold">Furniter</span>
        <img className="w-10 h-10" src="Furniter.svg" alt="Furniter" />
      </section>
      <nav className="flex items-center gap-4">
        {links.map((link) => (
          <Link
            className="text-white text-[16px] font-bold flex items-center gap-1"
            key={link.to}
            to={link.to}>
            {link.icon && <img className="w-2 h-2" src={link.icon} />}
            {link.name}
          </Link>
        ))}
      </nav>
      <section className="flex items-center gap-3">
        <section className="flex items-center gap-4">
          <img className="w-5 h-5" src="Search.svg" alt="search" />
          <img className="w-5 h-5" src="fav.svg" alt="fav" />
          <section className="relative">
            <span className="absolute top-[-15px]  right-[-15px] bg-[var(--main-color)] text-white text-[8px] font-bold rounded-full px-2 py-1">
              4
            </span>
            <img className="w-5 h-5" src="basket.svg" alt="basket" />
          </section>
          <section className="relative">
            <span className="absolute top-[-15px]  right-[-15px] bg-[var(--main-color)] text-white text-[8px] font-bold rounded-full px-2 py-1">
              2
            </span>
            <img
              className="w-5 h-5"
              src="notification.svg"
              alt="notification"
            />
          </section>
        </section>
        <section className="flex items-center gap-2 cursor-pointer bg-[var(--main-color)] rounded-md px-3 py-1">
          <span className="text-white text-[16px] font-bold">حسابى</span>
          <img className="w-8 h-8" src="./Mask group.png" alt="user" />
        </section>
      </section>
    </header> */}
      <header
        dir="rtl"
        className="container flex justify-between items-center h-[48.83px] bg-transparent relative z-30">
        {/* Logo Section */}
        <section className="flex items-center gap-2">
          <span className="text-white text-lg sm:text-xl font-bold">
            Furniter
          </span>
          <img
            className="w-8 h-8 sm:w-10 sm:h-10"
            src="Furniter.svg"
            alt="Furniter"
          />
        </section>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-4 xl:gap-6">
          {links.map((link) => (
            <Link
              className="text-white text-sm xl:text-base font-bold flex items-center gap-1 hover:text-gray-200 transition-colors duration-200"
              key={link.to}
              to={link.to}>
              {link.icon && <img className="w-2 h-2" src={link.icon} />}
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Desktop Actions */}
        <section className="hidden md:flex items-center gap-2 lg:gap-3">
          <section className="flex items-center gap-2 lg:gap-4">
            <img
              className="w-4 h-4 lg:w-5 lg:h-5 cursor-pointer hover:opacity-80 transition-opacity"
              src="Search.svg"
              alt="search"
            />
            <img
              className="w-4 h-4 lg:w-5 lg:h-5 cursor-pointer hover:opacity-80 transition-opacity"
              src="fav.svg"
              alt="fav"
            />
            <section className="relative">
              <span className="absolute top-[-8px] right-[-8px] lg:top-[-15px] lg:right-[-15px] bg-[var(--main-color)] text-white text-[6px] lg:text-[8px] font-bold rounded-full px-1 lg:px-2 py-0.5 lg:py-1">
                4
              </span>
              <img
                className="w-4 h-4 lg:w-5 lg:h-5 cursor-pointer hover:opacity-80 transition-opacity"
                src="basket.svg"
                alt="basket"
              />
            </section>
            <section className="relative">
              <span className="absolute top-[-8px] right-[-8px] lg:top-[-15px] lg:right-[-15px] bg-[var(--main-color)] text-white text-[6px] lg:text-[8px] font-bold rounded-full px-1 lg:px-2 py-0.5 lg:py-1">
                2
              </span>
              <img
                className="w-4 h-4 lg:w-5 lg:h-5 cursor-pointer hover:opacity-80 transition-opacity"
                src="notification.svg"
                alt="notification"
              />
            </section>
          </section>
          <section className="flex items-center gap-1 lg:gap-2 cursor-pointer bg-[var(--main-color)] rounded-md px-2 lg:px-3 py-1 hover:opacity-90 transition-opacity">
            <span className="text-white text-sm lg:text-base font-bold">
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
            <span className="absolute top-[-8px] right-[-8px] bg-[var(--main-color)] text-white text-[6px] font-bold rounded-full px-1 py-0.5">
              4
            </span>
            <img
              className="w-4 h-4 cursor-pointer"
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

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={toggleMenu}
        />
      )}

      {/* Mobile Menu */}
      <div
        className={`fixed top-0 right-0 h-full w-80 bg-gray-900 transform transition-transform duration-300 ease-in-out z-50 md:hidden ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}>
        <div className="p-6">
          {/* Mobile Menu Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2">
              <span className="text-white text-lg font-bold">Furniter</span>
              <img className="w-8 h-8" src="Furniter.svg" alt="Furniter" />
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
                className="w-6 h-6 cursor-pointer hover:opacity-80"
                src="Search.svg"
                alt="search"
              />
              <img
                className="w-6 h-6 cursor-pointer hover:opacity-80"
                src="fav.svg"
                alt="fav"
              />
              <div className="relative">
                <span className="absolute top-[-8px] right-[-8px] bg-[var(--main-color)] text-white text-[8px] font-bold rounded-full px-2 py-1">
                  4
                </span>
                <img
                  className="w-6 h-6 cursor-pointer hover:opacity-80"
                  src="basket.svg"
                  alt="basket"
                />
              </div>
              <div className="relative">
                <span className="absolute top-[-8px] right-[-8px] bg-[var(--main-color)] text-white text-[8px] font-bold rounded-full px-2 py-1">
                  2
                </span>
                <img
                  className="w-6 h-6 cursor-pointer hover:opacity-80"
                  src="notification.svg"
                  alt="notification"
                />
              </div>
            </div>

            <div className="flex items-center justify-center gap-2 cursor-pointer bg-[var(--main-color)] rounded-md px-4 py-3 hover:opacity-90 transition-opacity">
              <span className="text-white text-base font-bold">حسابى</span>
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
