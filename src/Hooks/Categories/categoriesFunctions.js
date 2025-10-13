
import { BASE_URL } from "../../api/config";
import axios from "axios";
export const getAllCategories = async () => {
    const response = await axios.get(`${BASE_URL}/products/categories`);
    return response.data
}

export const getCategoryProducts = async (category) => {
    const response = await axios.get(`${BASE_URL}/products/category/${category}`);
    return response.data.products
}