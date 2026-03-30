import React from 'react';
import { toast } from 'react-toastify';

export default function QuickViewModal({ product, onClose }) {
  const base = "https://api.storerestapi.com";
  if (!product) return null;

  const handleAddToCart = () => {
    const cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];
    const existingItem = cartItems.find((item) => item.id === product.id);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cartItems.push({ ...product, quantity: 1 });
    }

    localStorage.setItem("cartItems", JSON.stringify(cartItems));
    toast.success("Mahsulot savatga qo'shildi!", {
      autoClose: 1500,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-xl shadow-xl w-150 relative">

        <button
          className="absolute top-3 right-3 bg-red-500 text-white w-8 h-8 flex items-center justify-center rounded-md"
          onClick={onClose}
        >
          ✕
        </button>

        <div className="flex gap-6">
          <img
            src={base + product.pictures[0]}
            className="w-60 h-60 object-cover rounded-md"
          />

          <div className="space-y-3">
            <h2 className="text-xl font-semibold">{product.title}</h2>

            <p className="font-semibold">Price: {product.price} so'm</p>

            <p className="font-semibold mt-3">Category: {product.category.title}</p>

            <button onClick={handleAddToCart} className="bg-red-500 text-white px-6 py-2 rounded-md mt-2 hover:bg-red-600 transition">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
