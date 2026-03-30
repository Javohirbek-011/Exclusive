import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AiOutlineDelete, AiOutlineShoppingCart } from "react-icons/ai";
import { useProductContext } from "../../context/ProductContext";
import { delToWishlist } from "../../services";
import { baseUrl } from "../../services/config";
import { toast } from "react-toastify";

const emptyGif = "https://media.giphy.com/media/26ufdipQqU2lhNA4g/giphy.gif";

function Like({ productData }) {
  const { updateProductLike } = useProductContext();
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    if (Array.isArray(productData)) {
      setWishlist(productData.filter((item) => item.is_liked));
    } else {
      setWishlist([]);
    }
  }, [productData]);

  const removeFromWishlist = (id) => {
    delToWishlist(id)
      .then(() => {
        updateProductLike(id, false);
        setWishlist((prev) => prev.filter((item) => item.id !== id));
        toast.success("Mahsulot sevimlardan olib tashlandi!", {
          autoClose: 1500,
        });
      })
      .catch((error) => {
        console.error("Wishlist remove error", error);
        toast.error("Sevimlardan o'chirishda xatolik!", {
          autoClose: 1500,
        });
      });
  };

  const moveAllToBag = () => {
    if (wishlist.length === 0) {
      toast.warning("Sevimlar bo'sh!", {
        autoClose: 1500,
      });
      return;
    }
    const cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];
    wishlist.forEach((item) => {
      const existingItem = cartItems.find((cartItem) => cartItem.id === item.id);
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        cartItems.push({ ...item, quantity: 1 });
      }
    });
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
    toast.success("Barcha mahsulotlar savatga qo'shildi!", {
      autoClose: 1500,
    });
  };

  return (
    <div className="container mx-auto px-10 mt-10">
      <div className="mb-4 text-sm text-gray-500">
        <Link to="/" className="text-blue-600 hover:underline">
          Home
        </Link>
        <span className="mx-2">/</span>
        <span className="font-semibold">Wishlist</span>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">Wishlist ({wishlist.length})</h1>
        <button
          onClick={moveAllToBag}
          className="px-5 py-2 border border-gray-300 rounded-md hover:bg-gray-100 transition"
        >
          Move All To Bag
        </button>
      </div>

      {wishlist.length === 0 ? (
        <div className="text-center py-20">
          <img src={emptyGif} alt="Empty wishlist" className="mx-auto h-56" />
          <p className="mt-6 text-xl font-medium">Wishlist bo'sh</p>
          <Link
            to="/"
            className="mt-4 inline-block bg-red-500 text-white px-6 py-2 rounded-md hover:bg-red-600 transition"
          >
            Return To Shop
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
          {wishlist.map((item) => (
            <div
              key={item.id}
              className="border border-gray-200 rounded-lg bg-white overflow-hidden group"
            >
              <div className="relative bg-gray-100 h-52 flex items-center justify-center">
                <div className="absolute top-3 left-3 bg-red-500 text-white text-xs px-2 py-1 rounded">
                  -35%
                </div>

                <button
                  onClick={() => removeFromWishlist(item.id)}
                  className="absolute top-3 right-3 w-9 h-9 bg-white rounded-full flex items-center justify-center shadow hover:bg-gray-100 transition"
                >
                  <AiOutlineDelete size={18} />
                </button>

                <button
                  className="absolute top-3 right-14 w-9 h-9 bg-white rounded-full flex items-center justify-center shadow hover:bg-gray-100 transition opacity-0 group-hover:opacity-100"
                  title="Add to cart"
                >
                  <AiOutlineShoppingCart size={18} />
                </button>

                <img
                  src={`${baseUrl}${item.pictures?.[0]}`}
                  className="w-36 object-contain transition duration-300"
                  alt={item.title}
                />
              </div>

              <div className="p-4">
                <p className="font-semibold text-lg">{item.title}</p>

                <div className="flex items-center gap-2 mt-2">
                  <p className="text-red-500 font-semibold">${item.price}</p>
                  <p className="text-gray-400 line-through">${item.discount_price}</p>
                </div>

                <button
                  className="mt-4 w-full bg-black text-white py-2 rounded-md hover:bg-gray-900 transition flex items-center justify-center gap-2"
                  title="Add to cart"
                >
                  <AiOutlineShoppingCart size={18} />
                  Add To Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Like;
