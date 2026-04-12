// import React from 'react'
import Categories from "../../components/Categories"
import Products from "../../components/Products"
import { products } from "../../types/fashion"
function HomePage() {
   const featuredProducts = products.slice(0, 6);
  return (
    <div className="min-h-dvh flex flex-col items-center bg-gray-100">
        <div className="w-full max-w-[320px] md:max-w-md bg-white px-4 pt-4">
      {/* categories */}
        <div className="w-full max-w-[320px] md:max-w-md bg-white px-4 pt-4 scrollbar-x-hide ">
          <div className="flex justify-between align-middle ">
            <p>
              Category
            </p>
            <button
            className="text-amber-700 font-bold underline hover:text-amber-400">
              View All
            </button>
          </div>
          <Categories/>
        </div>

        {/* Product section */}
        <div className="mt-6 grid grid-cols-2 gap-4">
  {featuredProducts.map((product) => (
            <Products key={product.id} product={product} />
          ))}
        </div>
    </div>
    </div>
  )
}

export default HomePage