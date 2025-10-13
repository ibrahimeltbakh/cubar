import { useQuery } from "@tanstack/react-query";
import { getCategoryProducts } from "./categoriesFunctions";

const useGetCategoryProducts = (category) => {
  const query = useQuery({
    queryKey: ["categoryProducts", category],
    queryFn: () => getCategoryProducts(category),
  });

  return query;
};

export default useGetCategoryProducts;
