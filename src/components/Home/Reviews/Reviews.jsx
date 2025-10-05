import React from "react";
import Slider from "react-slick";
import { IoIosArrowBack } from "react-icons/io";
import { IoIosArrowForward } from "react-icons/io";
import { v4 as uuidv4 } from "uuid";
import Review from "./Review";
export default function Reviews() {
  function SampleNextArrow(props) {
    const { onClick } = props;
    return (
      <button
        className="hidden md:block absolute  bottom-[-100px] right-[47%] hover:text-[var(--main-color)] "
        onClick={onClick}>
        <IoIosArrowForward className="w-5 h-5 " />
      </button>
    );
  }

  function SamplePrevArrow(props) {
    const { onClick } = props;
    return (
      <button
        className="hidden md:block absolute bottom-[-100px] left-[47%] "
        onClick={onClick}>
        <IoIosArrowBack className="w-5 h-5 hover:text-[var(--main-color)] " />
      </button>
    );
  }

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2500,
    pauseOnHover: true,
    adaptiveHeight: true,
    nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />,
    responsive: [
      {
        breakpoint: 1536,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 1280,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          arrows: false,
          dots: true,
        },
      },
    ],
  };

  const reviews = [
    {
      imgSrc: "person.jpg",
      name: "Jamez Doe",
      job: "CEO largest Fintech company.",
      text: "I love the mobile app for this crypto platform. It allows me to monitor my investments and make trades on the go.",
      count: 5,
    },
    {
      imgSrc: "person.jpg",
      name: "Jamez Doe",
      job: "CEO largest Fintech company.",
      text: "I love the mobile app for this crypto platform. It allows me to monitor my investments and make trades on the go.",
      count: 5,
    },
    {
      imgSrc: "person.jpg",
      name: "Jamez Doe",
      job: "CEO largest Fintech company.",
      text: "I love the mobile app for this crypto platform. It allows me to monitor my investments and make trades on the go.",
      count: 5,
    },
    {
      imgSrc: "person.jpg",
      name: "Jamez Doe",
      job: "CEO largest Fintech company.",
      text: "I love the mobile app for this crypto platform. It allows me to monitor my investments and make trades on the go.",
      count: 5,
    },
  ];

  return (
    <section className="container mt-20 mb-30  flex justify-center items-center h-[473.5237731933594px] relative">
      <div className="bg-[var(--main-color)] h-full w-[80%] py-8 sm:py-12 lg:py-16"></div>
      <div className="w-full h-[80%] absolute top-[50%] left-0 translate-y-[-50%] -mx-3">
        <Slider {...settings}>
          {reviews.map((review) => (
            <div key={uuidv4()} className="px-3">
              <Review review={review} />
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
}
