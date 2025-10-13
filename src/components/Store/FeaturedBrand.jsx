import React from "react";
import Brands from "../Home/Brands";

export default function FeaturedBrand({ brands }) {
  return (
    <section>
      <div>
        <h1 className="text-lg font-bold text-[#383838]">Featured Brand</h1>
      </div>
      <Brands brands={brands} />
    </section>
  );
}
