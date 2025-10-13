import React from "react";
import { IoStar } from "react-icons/io5";
import { FaRegHeart } from "react-icons/fa6";

export default function ProductCard({ displayType, product }) {
  return (
    <div
      className={`flex border w-full   border-[#A7A7A7] p-4 bg-white rounded-3xl shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden mx-auto relative ${
        displayType === "grid" ? "flex-col" : "flex-row"
      }`}>
      {/* Product Image */}
      <div
        className={`h-60 rounded-3xl overflow-hidden bg-white flex items-center justify-center ${
          displayType === "list" && "w-1/2"
        }`}>
        <img
          src={product.thumbnail}
          alt={product.title}
          className="max-h-full max-w-full object-contain rounded-3xl"
        />
      </div>

      <div className="p-4 flex flex-col gap-4 justify-between items-center">
        <h3 className="font-Poppins font-normal text-lg leading-tight text-center">
          {displayType === "grid" && product?.title?.split(" ").length > 2
            ? product.title.split(" ").slice(0, 2).join(" ") + "..."
            : product?.title}
        </h3>
        {displayType === "list" && (
          <p className="text-sm font-semibold text-[#A7A7A7]">
            ${product.description}
          </p>
        )}
        {product.sale > 0 ? (
          <div className="flex flex-col items-center gap-1">
            <p className="text-lg font-medium text-[var(--main-color)]">
              ${(parseFloat(product.price) * 0.8).toFixed(2)}
            </p>
            <p className="text-sm text-[#8D8D8D] line-through">
              ${product.price}
            </p>
          </div>
        ) : (
          <p className="text-lg font-medium text-[var(--main-color)]">
            ${product.price}
          </p>
        )}

        <div className="flex justify-between items-center text-[#A7A7A7] gap-7">
          <div className="flex items-center gap-1 text-sm font-medium">
            <IoStar className="w-4 h-4 text-[var(--main-color)]" />
            {product.rating}
          </div>
          <div className="flex items-center gap-1 text-sm font-medium">
            Sold
            <span>{`(${product.sold || 99})`} </span>
          </div>
        </div>

        <div className="flex justify-between items-center gap-6">
          <button
            className={`w-[174px] h-[44px] border rounded-lg text-sm font-medium transition-colors duration-200 ${
              product.stock === 0
                ? "border-gray-300 text-gray-400 cursor-not-allowed"
                : "border-[var(--main-color)] text-[var(--main-color)] hover:bg-[var(--main-color)] hover:text-white"
            }`}
            disabled={product.stock === 0}>
            {product.stock === 0 ? "نفد المخزون" : "أضف إلى السلة"}
          </button>

          <button>
            <FaRegHeart className="w-5 h-5 text-[#D0D0D2] hover:text-[var(--main-color)]" />
          </button>
        </div>
      </div>
    </div>
  );
}
