import axios from "axios";

let getProducts = async () => {
    try {
        const response = await axios.get("https://dummyjson.com/products");
        return response.data.products;
    }
    catch (error) {
        console.log("Error fetching products:", error);
        return [];
    }
};

export { getProducts };

const getProduct = async (id) => {
    try {
        const response = await axios.get(`https://dummyjson.com/products/${id}`);
        return response.data;
    } catch (error) {
        if (error.response?.status === 404) {
            return null;
        }

        throw error;
    }
};

export { getProduct };

// another way to write the above code is as follows:
// let getProducts = () => {
//     return axios.get("https://dummyjson.com/products")
//         .then((res) => res.data.products)
// }

// export = { getProducts};
// time - 1.52