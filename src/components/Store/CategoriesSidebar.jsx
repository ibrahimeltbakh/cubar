import React, { useState } from "react";
import { IoStar, IoChevronDown, IoChevronUp } from "react-icons/io5";
import { Link } from "react-router";
import { v4 as uuid4 } from "uuid";
import { useFilteredProductsStore } from "../../Hooks/Store/filteredProductsStore";

export default function CategoriesSidebar({ categories, setSelectedCategory }) {
  const { setDraftFilter, applyFilters, resetFilters, draftFilters } =
    useFilteredProductsStore();

  const [isPriceOpen, setIsPriceOpen] = useState(true);
  const [isRatingOpen, setIsRatingOpen] = useState(false);
  const [isBrandOpen, setIsBrandOpen] = useState(false);
  const [isPromotionOpen, setIsPromotionOpen] = useState(false);
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const [isShipmentOpen, setIsShipmentOpen] = useState(false);

  // ✅ Handlers
  const handlePriceChange = (e) => {
    setDraftFilter("maxPrice", Number(e.target.value));
  };

  const handleRatingChange = (count) => {
    setDraftFilter("minRating", count);
  };

  const handleCheckboxChange = (key, value, checked) => {
    const current = draftFilters[key] || [];
    let updated;

    if (checked) {
      updated = [...current, value]; // ضيف القيمة
    } else {
      updated = current.filter((item) => item !== value); // شيل القيمة
    }

    setDraftFilter(key, updated);
  };

  // ✅ Toggles
  const togglePrice = () => setIsPriceOpen(!isPriceOpen);
  const toggleRating = () => setIsRatingOpen(!isRatingOpen);
  const toggleBrand = () => setIsBrandOpen(!isBrandOpen);
  const togglePromotion = () => setIsPromotionOpen(!isPromotionOpen);
  const togglePayment = () => setIsPaymentOpen(!isPaymentOpen);
  const toggleShipment = () => setIsShipmentOpen(!isShipmentOpen);

  return (
    <section dir="ltr" className="border-1 border-[#A7A7A7] rounded-2xl p-6">
      {/* All Categories */}
      <div>
        <div className="flex items-center justify-between">
          <Link
            to={`/store`}
            className="text-sm font-bold text-[var(--main-color)]"
            onClick={() => setSelectedCategory("all categories")}>
            All Categories
          </Link>
        </div>
        <div
          className="mt-5 h-[401px] overflow-y-auto pr-2"
          style={{
            scrollbarWidth: "thin",
            scrollbarColor: "var(--main-color) transparent",
          }}>
          <div className=" flex flex-col gap-3 mt-3">
            {categories?.map((category) => (
              <Link
                to={`${category.slug}`}
                key={uuid4()}
                className="w-full text-left text-sm font-normal hover:text-[var(--main-color)] transition-colors cursor-pointer"
                onClick={() => setSelectedCategory(category.slug)}>
                {category.name}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="my-4 border-t border-[#D0D0D2]" />

      {/* Filter by Price */}
      <div className="flex flex-col gap-3">
        <button
          type="button"
          onClick={togglePrice}
          className="w-full flex items-center justify-between">
          <h2 className="text-sm font-medium">Filter by Price</h2>
          {isPriceOpen ? (
            <IoChevronUp className="w-3 h-3" />
          ) : (
            <IoChevronDown className="w-3 h-3" />
          )}
        </button>
        {isPriceOpen && (
          <div className="mt-3">
            <div className="relative h-2 rounded-full bg-[#D0D0D2]">
              <div
                className="absolute left-0 top-0 h-2 rounded-full bg-[var(--main-color)]"
                style={{ width: `${draftFilters.maxPrice / 10}%` }}
              />
            </div>
            <div className="relative mt-3">
              <input
                type="range"
                min="0"
                max="1000"
                step={10}
                value={draftFilters.maxPrice}
                onChange={handlePriceChange}
                className="absolute left-0 right-0 top-[-16px] h-0 w-full appearance-none bg-transparent cursor-pointer outline-none"
              />
            </div>
            <div className="mt-2 flex items-center justify-between text-xs">
              <span className="text-[#A7A7A7] text-sm">Price</span>
              <span className="font-normal text-[var(--main-color)]">
                ${draftFilters.maxPrice}
              </span>
            </div>
          </div>
        )}
      </div>

      <div className="my-4 border-t border-[#D0D0D2]" />

      {/* Filter by Rating */}
      <div>
        <button
          type="button"
          onClick={toggleRating}
          className="w-full flex items-center justify-between">
          <h2 className="text-sm font-medium">Filter by Rating</h2>
          {isRatingOpen ? (
            <IoChevronUp className="w-3 h-3" />
          ) : (
            <IoChevronDown className="w-3 h-3" />
          )}
        </button>
        {isRatingOpen && (
          <div className="mt-3 space-y-2">
            {[1, 2, 3, 4, 5].map((count) => (
              <label
                key={count}
                className="flex items-center gap-2 text-sm cursor-pointer">
                <input
                  type="radio"
                  name="rating"
                  checked={draftFilters.minRating === count}
                  className="accent-[var(--main-color)]"
                  onChange={() => handleRatingChange(count)}
                />
                <span className="flex items-center text-[var(--main-color)]">
                  {Array.from({ length: count }).map((_, i) => (
                    <IoStar key={i} />
                  ))}
                </span>
              </label>
            ))}
          </div>
        )}
      </div>

      <div className="my-4 border-t border-[#D0D0D2]" />

      {/* By Brand */}
      <div>
        <button
          type="button"
          onClick={toggleBrand}
          className="w-full flex items-center justify-between">
          <h2 className="text-sm font-medium">By Brand</h2>
          {isBrandOpen ? (
            <IoChevronUp className="w-3 h-3" />
          ) : (
            <IoChevronDown className="w-3 h-3" />
          )}
        </button>
        {isBrandOpen && (
          <div className="mt-3 space-y-2 text-sm">
            {["Apple", "Samsung", "Xiaomi", "Sony", "LG"].map((brand) => (
              <label
                key={brand}
                className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="accent-[var(--main-color)]"
                  checked={draftFilters.brands?.includes(brand)}
                  onChange={(e) =>
                    handleCheckboxChange("brands", brand, e.target.checked)
                  }
                />
                <span className="text-[#D0D0D2]">{brand}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      <div className="my-4 border-t border-[#D0D0D2]" />

      {/* By Promotion */}
      <div>
        <button
          type="button"
          onClick={togglePromotion}
          className="w-full flex items-center justify-between">
          <h2 className="text-sm font-medium">By Promotion</h2>
          {isPromotionOpen ? (
            <IoChevronUp className="w-3 h-3" />
          ) : (
            <IoChevronDown className="w-3 h-3" />
          )}
        </button>
        {isPromotionOpen && (
          <div className="mt-3 space-y-2 text-sm">
            {["On Sale", "Clearance", "Bundle Deals"].map((promo) => (
              <label
                key={promo}
                className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="accent-[var(--main-color)]"
                  checked={draftFilters.promotions?.includes(promo)}
                  onChange={(e) =>
                    handleCheckboxChange("promotions", promo, e.target.checked)
                  }
                />
                <span className="text-[#D0D0D2]">{promo}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      <div className="my-4 border-t border-[#D0D0D2]" />

      {/* By Payment */}
      <div>
        <button
          type="button"
          onClick={togglePayment}
          className="w-full flex items-center justify-between">
          <h2 className="text-sm font-medium">By Payment</h2>
          {isPaymentOpen ? (
            <IoChevronUp className="w-3 h-3" />
          ) : (
            <IoChevronDown className="w-3 h-3" />
          )}
        </button>
        {isPaymentOpen && (
          <div className="mt-3 space-y-2 text-sm">
            {["Visa", "Mastercard", "Cash on Delivery"].map((method) => (
              <label
                key={method}
                className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="accent-[var(--main-color)]"
                  checked={draftFilters.payments?.includes(method)}
                  onChange={(e) =>
                    handleCheckboxChange("payments", method, e.target.checked)
                  }
                />
                <span className="text-[#D0D0D2]">{method}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      <div className="my-4 border-t border-[#D0D0D2]" />

      {/* By Shipment */}
      <div>
        <button
          type="button"
          onClick={toggleShipment}
          className="w-full flex items-center justify-between">
          <h2 className="text-sm font-medium">By Shipment</h2>
          {isShipmentOpen ? (
            <IoChevronUp className="w-3 h-3" />
          ) : (
            <IoChevronDown className="w-3 h-3" />
          )}
        </button>
        {isShipmentOpen && (
          <div className="mt-3 space-y-2 text-sm">
            {["Free Shipping", "Express", "Pickup Point"].map((ship) => (
              <label
                key={ship}
                className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="accent-[var(--main-color)]"
                  checked={draftFilters.shipments?.includes(ship)}
                  onChange={(e) =>
                    handleCheckboxChange("shipments", ship, e.target.checked)
                  }
                />
                <span className="text-[#D0D0D2]">{ship}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      <div className="my-4 border-t border-[#D0D0D2]" />

      {/* Action Buttons */}
      <div className="mt-6 flex flex-col gap-4 items-center ">
        <button
          type="button"
          onClick={applyFilters}
          className="w-[189.96px] h-[46.52px] bg-[var(--main-color)] text-white rounded-md text-sm font-medium">
          Apply Filter
        </button>
        <button
          type="button"
          onClick={resetFilters}
          className="text-[var(--main-color)] text-sm font-medium">
          Reset Filter
        </button>
      </div>
    </section>
  );
}
