
import React from "react";
import { getProducts } from "@/app/api-services/productApi";
import ProductList from "@/app/components/product-list/ProductList";

<<<<<<< HEAD
export const metadata = {
    title: "Product",
    description: "Product Description",
};

export default async function ProductServer() {
    const data = await getProducts();

    console.log(data);

=======
export let metadata = {
    
}

export default async function ProductServer() {
    let data = await getProducts();
    console.log(data); // gives an array of products in the console 

    metadata.title = "Product",
    metadata.description = "Product Description"
    
>>>>>>> f7ac864 (refactor: update metadata structure and  added ProductDetailsData component for product display)
    return (
        <div className="max-w-[1320px] mx-auto">
            <h1 className="text-3xl font-bold py-10 text-center">
                Product-Server
            </h1>

            <ProductList data={data} />
        </div>
    );
}
