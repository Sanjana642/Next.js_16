import React from "react";
import { getProducts } from "@/app/api-services/productApi";
import ProductList from "@/app/components/product-list/ProductList";

export default async function ProductServer() {
    let data = await getProducts();
    console.log(data); // gives an array of products in the console 
    return (
        <div className="max-w-[1320px] mx-auto">
            <h1 className="text-3xl font-bold py-10 text-center">
                Product-Server
            </h1>

            <ProductList data={data} />
        </div> 
    );
}