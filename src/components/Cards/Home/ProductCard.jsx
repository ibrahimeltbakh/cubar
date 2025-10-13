import React from "react";

export default function ProductCard({ product, sale, stock, addButton }) {
  return (
    <div className="w-full max-w-[208px]  bg-white rounded-3xl shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden mx-auto relative">
      {/* Sale Badge */}
      {sale && (
        <div className="absolute top-2 right-2 z-10 w-[59px] h-[59px] bg-[var(--main-color)] rounded-full flex items-center justify-center">
          <span className="text-white text-xs font-bold">Sale</span>
        </div>
      )}

      {/* Product Image */}
      <div className="w-full h-48 rounded-t-3xl overflow-hidden bg-white flex items-center justify-center">
        <img
          src={product.imgSrc}
          alt={product.title}
          className="max-h-full max-w-full object-contain"
        />
      </div>

      <div className="p-4 flex flex-col gap-4 items-center">
        {/* Price Section */}
        {sale ? (
          <div className="flex flex-col items-center gap-1">
            <p className="text-lg font-semibold text-[var(--main-color)]">
              ${(parseFloat(product.price) * 0.8).toFixed(2)}
            </p>
            <p className="text-sm text-[#8D8D8D] line-through">
              ${product.price}
            </p>
          </div>
        ) : (
          <p className="text-lg font-semibold text-[var(--main-color)]">
            ${product.price}
          </p>
        )}

        {/* Stock Progress Bar */}
        {stock && (
          <div className="w-full">
            <div className="w-full h-2 bg-[#FFD6BE] rounded-full overflow-hidden">
              <div
                className="h-full bg-[var(--main-color)] transition-all duration-300"
                style={{
                  width: `${Math.min((product.stock / 100) * 100, 100)}%`,
                }}></div>
            </div>
            <p className="text-xs text-gray-600 text-center mt-1">
              {product.stock === 0 ? "نفد المخزون" : `${product.stock} متبقي`}
            </p>
          </div>
        )}

        <h3 className="font-rubik font-semibold text-sm leading-tight text-center">
          {product.title}
        </h3>

        {/* Add to Cart Button */}
        {addButton && (
          <button
            className={`w-[174px] h-[44px] border rounded-lg text-sm font-medium transition-colors duration-200 ${
              product.stock === 0
                ? "border-gray-300 text-gray-400 cursor-not-allowed"
                : "border-[var(--main-color)] text-[var(--main-color)] hover:bg-[var(--main-color)] hover:text-white"
            }`}
            disabled={product.stock === 0}>
            {product.stock === 0 ? "نفد المخزون" : "أضف إلى السلة"}
          </button>
        )}
      </div>
    </div>
  );
}
