import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function Brands({ brands }) {
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 6,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2500,
    pauseOnHover: true,
    arrows: false,
    responsive: [
      {
        breakpoint: 1280,
        settings: {
          slidesToShow: 5,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <section className="py-4 sm:py-8 lg:py-12 ">
      <div className="container mx-auto px-4">
        <div className="brands-slider">
          <Slider {...settings}>
            {brands.map((brand, index) => (
              <div key={index} className="px-2 sm:px-3 lg:px-4">
                <div className="flex items-center justify-center p-3 sm:p-5 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 group">
                  <img
                    src={brand.src}
                    alt={brand.alt}
                    className="max-w-[60px] max-h-[12px] sm:max-w-[70px] sm:max-h-[14px] md:max-w-[80px] md:max-h-[16px] lg:max-w-[90px] lg:max-h-[18px] xl:max-w-[111.2px] xl:max-h-[22.48px] object-contain grayscale group-hover:grayscale-0 transition-all duration-300 opacity-70 group-hover:opacity-100"
                  />
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </section>
  );
}
