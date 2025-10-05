import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function Brands() {
  const brands = [
    { src: "Group 7.svg", alt: "Brand 1" },
    { src: "Boosst.svg", alt: "Brand 2" },
    { src: "majine.svg", alt: "Brand 3" },
    { src: "Group 10.svg", alt: "Brand 4" },
    { src: "Group 11.svg", alt: "Brand 5" },
    { src: "Group 12.svg", alt: "Brand 6" },
    { src: "Group 13.svg", alt: "Brand 7" },
    { src: "Group 7.svg", alt: "Brand 8" },
  ];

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
    <section className="py-8 sm:py-12 lg:py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--main-color)] mb-4">
            شركاؤنا الموثوقون
          </h2>
          <p className="text-gray-600 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto">
            نتعاون مع أفضل العلامات التجارية لتقديم منتجات عالية الجودة
          </p>
        </div>

        <div className="brands-slider">
          <Slider {...settings}>
            {brands.map((brand, index) => (
              <div key={index} className="px-2 sm:px-3 lg:px-4">
                <div className="flex items-center justify-center p-4 sm:p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 group">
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
