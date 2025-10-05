import React from "react";

export default function productOnSale({ product }) {
  return (
    <section className="w-full  sm:w-[48%] lg:w-[49%] min-h-[120px] sm:min-h-[140px] p-2 sm:p-3 flex flex-col sm:flex-row gap-2 bg-white rounded-2xl sm:rounded-3xl shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden">
      <div className="w-full sm:w-1/3 h-24 sm:h-auto rounded-2xl sm:rounded-3xl overflow-hidden bg-white flex justify-center items-center">
        <img
          src={product.imgSrc}
          alt={product.title}
          className="max-h-full max-w-full object-contain"
        />
      </div>
      <div
        dir="rtl"
        className="w-full sm:w-2/3 p-1 sm:p-2 flex flex-col justify-between">
        <div className="flex flex-col justify-between min-h-[60px] sm:h-20">
          <p className="font-medium text-sm sm:text-base lg:text-lg line-clamp-2">
            {product.title}
          </p>
          <div dir="rtl" className="flex justify-between items-center mt-2">
            <p className="text-[var(--main-color)] font-semibold text-base sm:text-lg lg:text-xl">
              {product.price} ج.م
            </p>
            <p
              dir="ltr"
              className="text-[#A7A7A7] font-normal text-sm sm:text-base lg:text-lg">
              {product.stock} left
            </p>
          </div>
        </div>

        <div dir="ltr" className="w-full mt-2">
          <div className="w-full h-1.5 sm:h-2 bg-[#FFD6BE] rounded-full overflow-hidden">
            <div
              className="h-full bg-[var(--main-color)] transition-all duration-300"
              style={{
                width: `${Math.min((product.stock / 100) * 100, 100)}%`,
              }}></div>
          </div>
        </div>
      </div>
    </section>
  );
}
