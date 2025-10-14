"use client";

import { useState } from "react";

export default function ProductCard({ product }) {
  const [showModal, setShowModal] = useState(false);

  const styleBadge = {
    top: "-10px",
    left: "42%",
  };

  const handleBuyNow = () => {
    const phoneNumber = "+923212188455";
    const message = `Hello! I'm interested in purchasing "${product.name}" priced at Rs. ${product.newPrice}. Please share more details.`;
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  return (
    <>
      {/* Product Card */}
      <div className="relative bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition p-4 text-center">
        {/* Discount Badge */}
        <span
          style={styleBadge}
          className="absolute bg-red-600 text-white text-xs font-semibold px-2 py-1 rounded-full"
        >
          20% Off
        </span>

        {/* Product Image */}
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-56 object-contain mb-4"
        />

        {/* Product Info */}
        <h3 className="text-lg font-semibold text-gray-800">{product.name}</h3>

        {/* Prices */}
        <p className="text-gray-400 line-through text-sm">
          Rs. {product.oldPrice}
        </p>
        <p className="text-blue-800 font-bold text-lg mb-3">
          Rs. {product.newPrice}
        </p>

        {/* Button */}
        <button
          onClick={() => setShowModal(true)}
          className="cursor-pointer bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
        >
          View Details
        </button>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
          <div className="bg-white rounded-xl p-6 max-w-sm w-full shadow-lg relative">
            {/* Close Button */}
            <button
              onClick={() => setShowModal(false)}
              className="cursor-pointer absolute top-2 right-3 text-gray-600 hover:text-black text-xl font-bold"
            >
              ×
            </button>

            {/* Product Image */}
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-56 object-contain mb-4"
            />

            {/* Product Info */}
            <h3 className="text-xl font-semibold text-gray-800 mb-1">
              {product.name}
            </h3>
            <p className="text-gray-500 mb-2">Exclusive MK Collection Product</p>
            <p className="text-gray-400 line-through text-sm">
              Rs. {product.oldPrice}
            </p>
            <p className="text-blue-800 font-bold text-lg mb-4">
              Rs. {product.newPrice}
            </p>

            {/* Buy Now Button */}
            <button
              onClick={handleBuyNow}
              className="cursor-pointer w-full bg-green-600 text-white py-2 rounded-md hover:bg-green-700 transition"
            >
              Buy Now on WhatsApp
            </button>
          </div>
        </div>
      )}
    </>
  );
}
