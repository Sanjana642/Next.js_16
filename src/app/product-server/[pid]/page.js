
import React from "react";
import { notFound } from "next/navigation";
import { getProductDetails } from "@/app/api-services/productApi.js";
import ProductDetailsData from "@/app/components/product-list/productDetails";

export async function generateMetadata({ params }) {
    const { pid } = await params;
    const data = await getProductDetails(pid);

    if (!data) {
        return {
            title: "Product Not Found",
        };
    }

    return {
        title: data.title,
        description: data.description,
    };
}

export default async function ProductDetails({ params }) {
    const { pid } = await params;
    const data = await getProductDetails(pid);

    if (!data) {
        notFound();
    }

    return (
        <div>
            <ProductDetailsData data={data} />
        </div>
    );
}
