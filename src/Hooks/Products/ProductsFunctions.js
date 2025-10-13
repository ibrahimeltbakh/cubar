
import { BASE_URL } from "../../api/config";
import axios from "axios";
export const getAllProducts = async () => {
    const response = await axios.get(`${BASE_URL}/products`);
    return response.data.products
}