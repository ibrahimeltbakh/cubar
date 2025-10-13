import { useState } from "react";
import Navbar from "../components/Home/navbar/Navbar";
import CategoriesSidebar from "../components/Store/CategoriesSidebar";
import FeaturedBrand from "../components/Store/FeaturedBrand";
import brands from "./../components/brandsForTest";
import { IoIosArrowForward } from "react-icons/io";

import Loading from "../components/Loading";
import Error from "./../components/Error";
import useGetAllCategories from "./../Hooks/Categories/UseGetAllCategories";
import { Outlet } from "react-router";

export default function Store() {
  const [selectedCategory, setSelectedCategory] = useState("all categories");

  const {
    isLoading: categoryLoading,
    isError: categoryError,
    data: categories,
  } = useGetAllCategories();

  if (categoryLoading) return <Loading />;
  if (categoryError) return <Error />;
  return (
    <>
      <Navbar />
      <div className="container text-sm font-medium my-15 text-[#A7A7A7] flex items-center gap-2">
        Store <IoIosArrowForward />{" "}
        <span className="text-[var(--main-color)] capitalize">
          {selectedCategory}
        </span>
      </div>
      <main dir="rtl" className="container flex justify-between gap-4 mb-30 ">
        <aside className="hidden md:block w-1/4">
          <CategoriesSidebar
            categories={categories}
            setSelectedCategory={setSelectedCategory}
          />
        </aside>
        <section dir="ltr" className="w-full md:w-3/4">
          <FeaturedBrand brands={brands} />
          <Outlet />
        </section>
      </main>
    </>
  );
}
