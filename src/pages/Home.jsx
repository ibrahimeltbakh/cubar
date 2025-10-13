import React from "react";
import Hero from "../components/Home/Hero";
import Brands from "../components/Home/Brands";
import Products from "../components/Home/products";
import FlashSale from "../components/Home/FlashSale";
import StoreBenefits from "./../components/Home/StoreBenefits/StoreBenefits";
import Reviews from "../components/Home/Reviews/Reviews";
import brand from "../components/brandsForTest";
export default function Home() {
  return (
    <main>
      <Hero />
      <Brands brands={brand} />
      <Products title={"وصل حديثا"} sale={false} addButton={false} />
      <FlashSale />
      <Products
        title={"تخفيضات لا تُفوّت"}
        sale={true}
        stock={true}
        addButton={true}
      />

      <Products title={" تمت مشاهدته حديثا"} recentlyViewed={true} />

      <StoreBenefits />

      <Reviews />
    </main>
  );
}
