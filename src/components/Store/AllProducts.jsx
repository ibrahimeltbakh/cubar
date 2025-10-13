import React, { useEffect, useState } from "react";
import ProductCard from "../Cards/Store/ProductCard";
import Loading from "../Loading";
import DisplayType from "./DisplayType";
import Pagination from "./Pagination";
import useGetProducts from "../../Hooks/Products/UseGetProducts";
import { useStore } from "zustand";
import { useFilteredProductsStore } from "../../Hooks/Store/filteredProductsStore";
export default function AllProducts() {
  const {
    isLoading: productsLoading,
    isError: productsError,
    data: allProducts,
  } = useGetProducts();

  const { filteredProducts, setFilteredProducts } = useStore(
    useFilteredProductsStore
  );
  const { setProducts } = useStore(useFilteredProductsStore);

  const [displayType, setDisplayType] = useState("grid");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(6);
  const totalPages = Math.ceil(filteredProducts?.length / itemsPerPage) || 1;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;

  useEffect(() => {
    if (allProducts) {
      setProducts(allProducts);
      setCurrentPage(1);
    }
  }, [allProducts, setProducts]);

  const paginatedProducts = filteredProducts?.slice(startIndex, endIndex);

  if (productsLoading) return <Loading />;
  if (productsError) return <Error />;
  return (
    <section className="flex flex-col gap-5">
      <DisplayType
        displayType={displayType}
        setDisplayType={setDisplayType}
        setItemsPerPage={setItemsPerPage}
        filteredProducts={filteredProducts}
        category={"all categries"}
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
            key={product.id}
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
