import React from "react";
import { TfiLayoutGrid4Alt } from "react-icons/tfi";
import { TfiLayoutMenuV } from "react-icons/tfi";
export default function DisplayType({
  displayType,
  setDisplayType,
  setItemsPerPage,
  filteredProducts,
  category,
  setFilteredProducts,
  setCurrentPage,
}) {
  const handelFilteredProducts = (v) => {
    if (v === "poplarity") {
      setFilteredProducts(
        [...filteredProducts].sort((a, b) => b.rating - a.rating)
      );
    } else if (v === "A to Z") {
      setFilteredProducts(
        [...filteredProducts].sort((a, b) => a.title.localeCompare(b.title))
      );
    } else if (v === "Z to A") {
      setFilteredProducts(
        [...filteredProducts].sort((a, b) => b.title.localeCompare(a.title))
      );
    } else if (v === "High to Low") {
      setFilteredProducts(
        [...filteredProducts].sort((a, b) => b.price - a.price)
      );
    } else if (v === "Low to High") {
      setFilteredProducts(
        [...filteredProducts].sort((a, b) => a.price - b.price)
      );
    }
    setCurrentPage(1);
  };

  return (
    <div className="flex justify-between">
      <h2 className="text-2xl font-semibold capitalize">{category}</h2>
      <div className="flex justify-center items-center gap-5 text-[#A3A3A3]">
        <TfiLayoutGrid4Alt
          className={`"hover:text-[var(--main-color)] w-4 h-4" ${
            displayType === "grid" ? "text-[var(--main-color)]" : ""
          }`}
          onClick={() => {
            setDisplayType("grid");
            setItemsPerPage(6);
          }}
        />
        <TfiLayoutMenuV
          className={`"hover:text-[var(--main-color)] w-4 h-4" ${
            displayType === "list" ? "text-[var(--main-color)]" : ""
          }`}
          onClick={() => {
            setDisplayType("list");
            setItemsPerPage(3);
          }}
        />
        <div className="flex items-center gap-3">
          <span className="text-[#A3A3A3]">Show By</span>
          <select
            name=""
            id=""
            className="text-black border border-[var(--main-color)] rounded-md px-2 py-1 outline-none "
            onChange={(e) => handelFilteredProducts(e.target.value)}>
            <option value="poplarity">poplarity</option>
            <option value="A to Z">A to Z</option>
            <option value="Z to A">Z to A</option>
            <option value="High to Low">High to Low</option>
            <option value="Low to High">Low to High</option>
          </select>
        </div>
      </div>
    </div>
  );
}
