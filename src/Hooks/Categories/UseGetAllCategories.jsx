import { useQuery } from "@tanstack/react-query";
import { getAllCategories } from "./categoriesFunctions";

const useGetAllCategories = () => {
  const query = useQuery({
    queryKey: ["categories"],
    queryFn: () => getAllCategories(),
  });

  return query;
};

export default useGetAllCategories;
