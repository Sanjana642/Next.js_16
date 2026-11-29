import React from "react";


export default function ProductDetailsData({ data }) {

  // Destructure product data
  const {
    title,
    price,
    description,
    thumbnail,
  } = data || {};

  // Safely format price
  const formattedPrice =
    price != null && Number.isFinite(Number(price))
      ? Number(price).toFixed(2)
      : "N/A";

  return (
    <div>
      <section className="py-8 bg-white md:py-16 dark:bg-gray-900 antialiased">
        <div className="max-w-screen-xl px-4 mx-auto 2xl:px-0">

          {/* Breadcrumb */}
          <div className="mb-8 text-sm text-gray-500">
            Home /
            <span className="font-semibold text-gray-900 dark:text-white">
              {" "}{title}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">

            {/* Product Images */}
            <div className="shrink-0 max-w-md lg:max-w-lg mx-auto">

              <div className="overflow-hidden rounded-lg bg-gray-100">
                <img
                  src={thumbnail}
                  alt={title || "Product image"}
                  className="w-full h-[400px] md:h-[520px] object-cover"
                />
              </div>

              {/* Product Image Gallery */}
              <div className="mt-4">
                <img
                  src={thumbnail}
                  alt={title || "Product thumbnail"}
                  className="w-24 h-24 object-cover rounded-lg border"
                />
              </div>

            </div>

            {/* Product Information */}
            <div className="mt-6 sm:mt-0">

              <p className="text-sm font-semibold uppercase tracking-widest text-gray-400">
                Product Details
              </p>

              <h1 className="mt-3 text-3xl font-bold text-gray-900 dark:text-white md:text-4xl">
                {title}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-2 mt-4">
                <span className="text-lg text-yellow-500">
                  ★★★★★
                </span>
              </div>

              {/* Price */}
              <div className="flex items-center gap-3 mt-6">
                <span className="text-3xl font-bold text-gray-900 dark:text-white">
                  ₹{formattedPrice}
                </span>
              </div>

              {/* Description */}
              <p className="mt-6 leading-7 text-gray-600 dark:text-gray-300">
                {description}
              </p>

              <hr className="my-6 border-gray-200 dark:border-gray-700" />

              {/* Quantity */}
              <div className="mt-6">
                <h3 className="mb-3 font-semibold text-gray-900 dark:text-white">
                  Quantity
                </h3>

                <span className="inline-block rounded-lg border border-gray-300 px-5 py-2 font-semibold text-gray-900 dark:text-white">
                  1
                </span>
              </div>

              {/* Buttons */}
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  className="flex-1 rounded-xl bg-black px-6 py-4 font-semibold text-white transition hover:bg-gray-800"
                >
                  Add To Cart
                </button>

                <button
                  type="button"
                  className="flex-1 rounded-xl border border-black px-6 py-4 font-semibold text-black transition hover:bg-gray-100 dark:text-white dark:border-white"
                >
                  Buy Now
                </button>
              </div>

              {/* Benefits */}
              <div className="mt-8 space-y-3 border-t border-gray-200 pt-6 text-sm text-gray-600 dark:text-gray-300">
                <p>🚚 Free delivery on orders above ₹999</p>
                <p>↩️ Easy 7-day returns</p>
                <p>🔒 Secure payment</p>
              </div>

            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
