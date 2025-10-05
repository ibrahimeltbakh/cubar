import React from "react";

export default function TopNav() {
  const social = [
    { href: "#", src: "instagram.svg", alt: "instagram" },
    { href: "#", src: "facebook.svg", alt: "facebook" },
    { href: "#", src: "Twitter.svg", alt: "Twitter" },
    { href: "#", src: "Linkedin.svg", alt: "Linkedin" },
  ];

  return (
    <section className="bg-[var(--main-color)] h-[50px] sm:h-[60px] hidden sm:block">
      <section className="container flex justify-between items-center h-full px-4">
        {/* Contact Information */}
        <section className="flex justify-between items-center gap-3 sm:gap-4 lg:gap-6">
          <section className="flex justify-center items-center gap-2 sm:gap-3 text-white">
            <img className="w-4 h-4 sm:w-5 sm:h-5" src="Call.svg" alt="call" />
            <span className="font-normal text-xs sm:text-[13px] hidden md:block">
              +012 345 6789
            </span>
            <span className="font-normal text-xs sm:text-[13px] md:hidden">
              Call
            </span>
          </section>
          <section className="flex justify-center items-center gap-2 sm:gap-3 text-white">
            <img
              className="w-4 h-4 sm:w-5 sm:h-5"
              src="Email.svg"
              alt="email"
            />
            <span className="font-normal text-xs sm:text-[13px] hidden lg:block">
              support@furniter.com
            </span>
            <span className="font-normal text-xs sm:text-[13px] lg:hidden">
              Email
            </span>
          </section>
        </section>

        {/* Social Media Links */}
        <section className="flex justify-between items-center gap-2 sm:gap-3">
          {social.map((item, index) => (
            <a
              key={index}
              href={item.href}
              className="hover:opacity-80 transition-opacity duration-200"
              aria-label={item.alt}>
              <img
                className="w-4 h-4 sm:w-5 sm:h-5"
                src={item.src}
                alt={item.alt}
              />
            </a>
          ))}
        </section>
      </section>
    </section>
  );
}
