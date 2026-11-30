
import axios from "axios";

let getProducts = async () => {
    try {
        const response = await axios.get("https://dummyjson.com/products");
        return response.data.products;
    } catch (error) {
        console.log("Error fetching products:", error);
        return [];
    }
};

const getProductDetails = async (id) => {
    try {
        const response = await axios.get(
            `https://dummyjson.com/products/${id}`
        );
        return response.data;
    } catch (error) {
        if (error.response?.status === 404) {
            return null;
        }

        throw error;
    }
};

// Keep both names available for existing imports.
const getProduct = getProductDetails;

export { getProducts, getProductDetails, getProduct };
