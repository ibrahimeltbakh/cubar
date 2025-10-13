import React from "react";
import Slider from "react-slick";
import { v4 as uuidv4 } from "uuid";
import ProductCard from "../Cards/Home/ProductCard";
import { IoIosArrowBack } from "react-icons/io";
import { IoIosArrowForward } from "react-icons/io";
import products from "../ProductsForTest";
import RecentlyViewed from "../Cards/Home/RecentlyViewed";

export default function Products({
  title,
  sale,
  stock,
  addButton,
  recentlyViewed,
}) {
  function SampleNextArrow(props) {
    const { onClick } = props;
    return (
      <button
        className="absolute  top-[-72px] left-[40px] hover:text-[var(--main-color)] "
        onClick={onClick}>
        <IoIosArrowForward className="w-5 h-5 " />
      </button>
    );
  }

  function SamplePrevArrow(props) {
    const { onClick } = props;
    return (
      <button className="absolute top-[-72px] left-0 " onClick={onClick}>
        <IoIosArrowBack className="w-5 h-5 hover:text-[var(--main-color)] " />
      </button>
    );
  }

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 5,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2500,
    pauseOnHover: true,
    nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />,
    responsive: [
      {
        breakpoint: 1280,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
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
    <section
      dir="rtl"
      className="container flex flex-col gap-6 py-8 sm:py-12 lg:py-16 ">
      <h2 className="text-2xl font-bold mb-6 text-[var(--main-color)]">
        {title}
      </h2>
      {recentlyViewed ? (
        <div className="relative brands-slider">
          <Slider {...settings}>
            {products.map((product) => (
              <div
                key={uuidv4()}
                className="px-2 sm:px-3 lg:px-4 flex justify-center">
                <RecentlyViewed product={product} />
              </div>
            ))}
          </Slider>
        </div>
      ) : (
        <div className="relative brands-slider">
          <Slider {...settings}>
            {products.map((product) => (
              <div
                key={uuidv4()}
                className="px-2 sm:px-3 lg:px-4 flex justify-center">
                <ProductCard
                  product={product}
                  sale={sale}
                  stock={stock}
                  addButton={addButton}
                />
              </div>
            ))}
          </Slider>
        </div>
      )}
    </section>
  );
}
