// // want this page to work without "use client" 
// // we have to render it on server side - wrong practice still for demo it has shown
import { getProductDetails } from "@/app/api-services/productApi.js";
import React from "react";
import ProductDetailsData from "@/app/components/product-list/productDetails";

export let metadata = { }
// const products = [
//   {
//     id: "1",
//     name: "Premium Casual Sneakers",
//     category: "Footwear",
//     price: 2499,
//     oldPrice: 3999,
//     rating: 4.5,
//     reviews: 128,
//     description:
//       "Experience ultimate comfort and style with our premium casual sneakers. Designed for everyday wear with breathable material and a lightweight sole.",
//     images: [
//       "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900",
//       "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900",
//       "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900",
//     ],
//     colors: ["#111827", "#dc2626", "#f5f5f4"],
//     sizes: ["7", "8", "9", "10", "11"],
//     stock: 15,
//   },
//   {
//     id: "2",
//     name: "Classic Leather Backpack",
//     category: "Accessories",
//     price: 1899,
//     oldPrice: 2999,
//     rating: 4.8,
//     reviews: 95,
//     description:
//       "A stylish and durable backpack made for your everyday adventures. Features spacious compartments and premium finishing.",
//     images: [
//       "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=900",
//       "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=900",
//     ],
//     colors: ["#78350f", "#111827"],
//     sizes: ["Standard"],
//     stock: 20,
//   },
//   {
//     id: "3",
//     name: "Premium Wireless Headphones",
//     category: "Electronics",
//     price: 3499,
//     oldPrice: 4999,
//     rating: 4.6,
//     reviews: 210,
//     description:
//       "Enjoy immersive sound with premium wireless headphones. Comfortable ear cushions, powerful bass, and long-lasting battery life.",
//     images: [
//       "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900",
//       "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900",
//     ],
//     colors: ["#111827", "#dc2626"],
//     sizes: ["Standard"],
//     stock: 12,
//   },
//   {
//     id: "4",
//     name: "Minimal Classic Wrist Watch",
//     category: "Watches",
//     price: 2799,
//     oldPrice: 4499,
//     rating: 4.7,
//     reviews: 156,
//     description:
//       "Upgrade your look with this minimal classic wristwatch. Featuring a sophisticated design, durable strap, and precise movement.",
//     images: [
//       "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900",
//       "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900",
//     ],
//     colors: ["#111827", "#78350f"],
//     sizes: ["Standard"],
//     stock: 8,
//   },
// ];

export default async function ProductDetails({ params }) {
  let { pid } = await params;
  console.log(pid);

  let data = await getProductDetails(pid)
  console.log(data);

  metadata.title = data.title;
  metadata.description = data.description;

  // const product = products.find((p) => p.id === pid);

  // if (!data) {
  //   return (
  //     notFound()
    //   <div className="flex min-h-screen items-center justify-center">
    //     <h1 className="text-2xl font-bold text-gray-700">
    //       Product Not Found
    //     </h1>
    //   </div>
  //   );
  // }

  return (
    <div>
      <ProductDetailsData data={data}/>
    </div>
  )
}

