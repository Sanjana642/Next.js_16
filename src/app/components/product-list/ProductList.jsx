"use client";
import React, {useState} from "react";
import ProductCard from "../common/productCard";

export default function ProductList({ data }) {

    let [products, setProducts] = useState(data);
  return (
    <div className="max-w-[1320px] mx-auto">
      <h1 className="text-3xl font-bold py-10 text-center">Product List</h1>

      <div className="grid grid-cols-4 gap-4">
        {products.map((obj) => (
          <ProductCard key={obj.id} data={obj} />
        ))}
      </div>
    </div>
  );
}
