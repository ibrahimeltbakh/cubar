import React from "react";
import { IoStar } from "react-icons/io5";
import { v4 as uuid4 } from "uuid";
export default function RecentlyViewed({ product }) {
  return (
    <section className=" max-w-[208px]   bg-white rounded-3xl shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden mx-auto relative flex ">
      <div className=" w-full h-30 rounded-3xl overflow-hidden bg-white flex items-center justify-center">
        <img
          src={product.imgSrc}
          alt={product.title}
          className="max-h-full max-w-full object-contain"
        />
      </div>
      <div
        dir="rtl"
        className="w-full sm:w-2/3 p-1 sm:p-2 flex flex-col justify-between">
        <div className="flex flex-col justify-between  ">
          <p className="font-medium text-sm sm:text-base lg:text-lg line-clamp-2">
            {product.title}
          </p>
          <div dir="rtl" className="flex justify-between items-center mt-2">
            <p className="text-[var(--main-color)] font-semibold text-base sm:text-xs lg:text-sm">
              {product.price} ج.م
            </p>
          </div>
        </div>

        <div dir="ltr" className="flex items-center gap-1  ">
          <div className="flex  ">
            {Array.from({ length: product.reviews.rate || 0 }).map(() => (
              <span key={uuid4()} className="text-[var(--main-color)] text-sm">
                <IoStar className="w-3 h-3" />
              </span>
            ))}
          </div>
          <span className="text-[#A7A7A7] text-xs font-normal ">{`(${product.reviews.count})`}</span>
        </div>
      </div>
    </section>
  );
}
