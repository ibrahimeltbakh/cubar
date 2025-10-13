import React, { useEffect, useState } from "react";
import ProductCard from "../Cards/Store/ProductCard";
import { useParams } from "react-router";
import useGetCategoryProducts from "./../../Hooks/Categories/UseGetCategoryProducts";
import Loading from "../Loading";
import DisplayType from "./DisplayType";
import Pagination from "./Pagination";
import { useStore } from "zustand";
import { useFilteredProductsStore } from "../../Hooks/Store/filteredProductsStore";
export default function Category() {
  const { category } = useParams();

  const {
    isLoading: categoryLoading,
    isError: categoryError,
    data: catergoryProducts,
  } = useGetCategoryProducts(category);

  const { filteredProducts, setFilteredProducts } = useStore(
    useFilteredProductsStore
  );

  const [displayType, setDisplayType] = useState("grid");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(6);
  const totalPages = Math.ceil(filteredProducts?.length / itemsPerPage) || 1;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;

  useEffect(() => {
    if (catergoryProducts) {
      setFilteredProducts(catergoryProducts);
      setCurrentPage(1);
    }
  }, [catergoryProducts, category, setFilteredProducts]);

  const paginatedProducts = filteredProducts?.slice(startIndex, endIndex);

  if (categoryLoading) return <Loading />;
  if (categoryError) return <Error />;
  return (
    <section className="flex flex-col gap-5">
      <DisplayType
        displayType={displayType}
        setDisplayType={setDisplayType}
        setItemsPerPage={setItemsPerPage}
        filteredProducts={filteredProducts}
        category={category}
        setFilteredProducts={setFilteredProducts}
        setCurrentPage={setCurrentPage}
      />

      <div
        className={`${
          displayType === "list"
            ? "grid grid-cols-1  gap-4"
            : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3  gap-4"
        }`}>
        {paginatedProducts?.map((product) => (
          <ProductCard
            key={category.slug}
            product={product}
            displayType={displayType}
          />
        ))}
      </div>
      <Pagination
        totalPages={totalPages}
        setCurrentPage={setCurrentPage}
        currentPage={currentPage}
      />
    </section>
  );
}
