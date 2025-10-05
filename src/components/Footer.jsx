import React from "react";
import { Link } from "react-router";
import {
  FaInstagram,
  FaFacebook,
  FaTwitter,
  FaLinkedin,
  FaPhone,
  FaEnvelope,
  FaCcMastercard,
  FaCcVisa,
  FaPaypal,
} from "react-icons/fa";

export default function Footer() {
  const navigationLinks = [
    { to: "/", name: "الرئيسية" },
    { to: "/shop", name: "تسوق" },
    { to: "/about", name: "عننا" },
    { to: "/contact", name: "تواصل معنا" },
  ];

  const socialMedia = [
    { icon: FaInstagram, href: "#", label: "Instagram" },
    { icon: FaFacebook, href: "#", label: "Facebook" },
    { icon: FaTwitter, href: "#", label: "Twitter" },
  ];

  return (
    <footer dir="rtl" className="w-full bg-[#FF702026] mt-8">
      <div className="container mx-auto px-4 py-8 lg:py-12">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 mb-8">
          <div className="w-full lg:w-2/3">
            <div className="flex items-center gap-3 mb-4">
              <img
                className="w-8 h-8 sm:w-10 sm:h-10"
                src="Furniter.svg"
                alt="Furniter"
              />
              <h2 className=" font-extrabold text-3xl sm:text-3xl ">
                Furniter
              </h2>
            </div>

            <p
              className=" mb-6 font-normal leading-relaxed text-sm sm:text-base"
              style={{
                fontFamily: "Poppins",
              }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor.
            </p>

            <div className="flex gap-3">
              {socialMedia.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="w-10 h-10 bg-[#FFAD7F] flex items-center justify-center bg-opacity-10 hover:bg-opacity-20 transition-all duration-300 rounded-lg"
                  aria-label={social.label}>
                  <social.icon className="text-white w-6 h-6 " />
                </a>
              ))}
            </div>
          </div>

          <div className="w-full lg:w-1/3 flex flex-col sm:flex-row gap-8">
            <div className="flex-1">
              <h3
                className=" font-bold mb-4 text-lg sm:text-xl"
                style={{
                  fontFamily: "Montserrat",
                }}>
                المتجر
              </h3>
              <nav className="space-y-3" dir="rtl">
                {navigationLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="block font-normal text-sm sm:text-base"
                    style={{
                      fontFamily: "Poppins",
                    }}>
                    {link.name}
                  </Link>
                ))}
              </nav>
            </div>

            <div className="flex-1">
              <h3
                className=" font-bold mb-4 text-lg sm:text-xl"
                style={{
                  fontFamily: "Montserrat",
                }}>
                تواصل معنا
              </h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3 ">
                  <FaPhone className="text-[var(--main-color)] w-4 h-4 sm:w-5 sm:h-5" />
                  <span className="text-sm sm:text-base font-normal">
                    +012 345 6789
                  </span>
                </div>
                <div className="flex items-center gap-3 ">
                  <FaEnvelope className=" text-[var(--main-color)] w-4 h-4 sm:w-5 sm:h-5" />
                  <span className="text-sm sm:text-base font-normal">
                    support@furniter.com
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Second Horizontal Section */}
        <div className="border-t border-white border-opacity-20 pt-6 lg:pt-8">
          <div
            dir="ltr"
            className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-4">
              <FaCcMastercard className=" text-3xl sm:text-4xl hover:opacity-80 transition-opacity" />
              <FaCcVisa className=" text-3xl sm:text-4xl hover:opacity-80 transition-opacity" />
              <FaPaypal className=" text-3xl sm:text-4xl hover:opacity-80 transition-opacity" />
            </div>

            {/* Copyright */}
            <div className=" text-center sm:text-right">
              <p className="text-sm sm:text-base font-normal">
                Copyright © 2025 Furniter. All Right Reserved
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
