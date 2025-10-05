import React from "react";
import Slider from "react-slick";
import Navbar from "./navbar/Navbar";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Link } from "react-router";

export default function Hero() {
  const images = [
    { src: "hero.jpg", alt: "img1" },
    { src: "hero.jpg", alt: "img2" },
    { src: "hero.jpg", alt: "img3" },
    { src: "hero.jpg", alt: "img4" },
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
  };

  return (
    <section className="min-h-screen relative overflow-hidden">
      <Slider {...settings}>
        {images.map((img, index) => (
          <div key={index} className="relative">
            <img
              src={img.src}
              alt={img.alt}
              className="w-full h-screen object-cover"
            />
          </div>
        ))}
      </Slider>

      <section className="absolute top-2 sm:top-4 left-1/2 transform -translate-x-1/2 w-full max-w-7xl px-4 sm:px-6 lg:px-8 z-20">
        <Navbar />
      </section>

      <section className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full max-w-7xl px-4 sm:px-6 lg:px-8 z-10">
        <div className="text-center flex items-center justify-center flex-col">
          <h1
            className="text-white mb-4 sm:mb-6 font-bold 
                         text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl 
                         leading-tight sm:leading-tight md:leading-tight lg:leading-tight xl:leading-tight 2xl:leading-tight
                         px-2 sm:px-4">
            Better Furniture for
            <br /> Better Life
          </h1>
          <p
            className="text-white max-w-xs sm:max-w-md md:max-w-lg lg:max-w-xl xl:max-w-2xl mx-auto 
                        font-normal text-sm sm:text-base md:text-lg lg:text-xl
                        leading-relaxed sm:leading-relaxed md:leading-relaxed
                        px-2 sm:px-4">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor.
          </p>
          <Link
            to={"shop"}
            className="bg-[var(--main-color)] rounded-xl px-3 py-2 text-white mt-7">
            تسوق الان
          </Link>
        </div>
      </section>
    </section>
  );
}
