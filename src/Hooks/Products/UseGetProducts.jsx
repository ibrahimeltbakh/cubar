import { useQuery } from "@tanstack/react-query";
import { getAllProducts } from "./ProductsFunctions";

const useGetProducts = () => {
  const query = useQuery({
    queryKey: ["products"],
    queryFn: () => getAllProducts(),
  });

  return query;
};

export default useGetProducts;
