import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AiOutlineDelete } from "react-icons/ai";
import { baseUrl } from "../services/config";
import { toast } from "react-toastify";
import { getCartItems, removeFromCart } from "../services";
import { getToken } from "../services/token";

const emptyGif = "https://media.giphy.com/media/26ufdipQqU2lhNA4g/giphy.gif";

// localStorage cart count ni yangilash uchun event chiqaruvchi yordamchi
const dispatchCartUpdate = () => {
  window.dispatchEvent(new Event("storage"));
};

export default function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const [localCart, setLocalCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const isLoggedIn = !!getToken();

  const fetchCart = () => {
    if (isLoggedIn) {
      setLoading(true);
      getCartItems()
        .then((info) => {
          setCartItems(info?.cart_items || []);
        })
        .finally(() => setLoading(false));
    } else {
      const stored = localStorage.getItem("cartItems");
      setLocalCart(stored ? JSON.parse(stored) : []);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  // LocalCart ni yangilash
  const updateLocalCart = (newCart) => {
    setLocalCart(newCart);
    localStorage.setItem("cartItems", JSON.stringify(newCart));
    dispatchCartUpdate();
  };

  const removeLocalItem = (id) => {
    const updated = localCart.filter((item) => item.id !== id);
    updateLocalCart(updated);
    toast.success("Mahsulot savatdan o'chirildi!");
  };

  const changeLocalQty = (id, delta) => {
    const updated = localCart.map((item) =>
      item.id === id
        ? { ...item, quantity: Math.max(1, (item.quantity || 1) + delta) }
        : item
    );
    updateLocalCart(updated);
  };

  const handleRemoveFromApi = (itemId) => {
    removeFromCart(itemId).then((res) => {
      if (res?.success) {
        toast.success("Mahsulot savatdan o'chirildi!");
        fetchCart();
      } else {
        toast.error("O'chirishda xatolik yuz berdi");
      }
    });
  };

  // Narx hisobi
  const totalPrice = isLoggedIn
    ? cartItems.reduce((sum, item) => sum + (item.price || 0) * (item.quantity || 1), 0)
    : localCart.reduce((sum, item) => sum + (item.price || 0) * (item.quantity || 1), 0);

  const displayItems = isLoggedIn ? cartItems : localCart;
  const isEmpty = displayItems.length === 0;

  if (loading) {
    return (
      <div className="container mx-auto px-4 mt-10 min-h-[60vh] flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-red-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 md:px-10 mt-10 mb-20">
      {/* Breadcrumb */}
      <div className="mb-4 text-sm text-gray-500">
        <Link to="/" className="hover:text-red-500 transition">Home</Link>
        <span className="mx-2">/</span>
        <span className="font-semibold text-black">Cart</span>
      </div>

      <h1 className="text-2xl md:text-3xl font-bold mb-6">Shopping Cart</h1>

      {isEmpty ? (
        <div className="text-center py-20">
          <img src={emptyGif} alt="Empty cart" className="mx-auto h-48 md:h-56" />
          <p className="mt-6 text-lg md:text-xl font-medium">Savat bo'sh</p>
          <Link
            to="/"
            className="mt-4 inline-block bg-red-500 text-white px-6 py-2 rounded-md hover:bg-red-600 transition"
          >
            Xarid qilishni davom eting
          </Link>
        </div>
      ) : (
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Cart Table */}
          <div className="flex-1 overflow-x-auto bg-white border border-gray-200 rounded-lg shadow-sm">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-4 py-3 font-semibold">Mahsulot</th>
                  <th className="px-4 py-3 font-semibold">Narx</th>
                  <th className="px-4 py-3 font-semibold">Miqdor</th>
                  <th className="px-4 py-3 font-semibold">Jami</th>
                  <th className="px-4 py-3"></th>
                </tr>
              </thead>
              <tbody>
                {isLoggedIn
                  ? cartItems.map((item) => (
                      <tr key={item.id} className="border-b hover:bg-gray-50 transition">
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-3">
                            <img
                              src={`${baseUrl}${item.pictures?.[0]}`}
                              alt={item.title}
                              className="w-14 h-14 object-cover rounded"
                            />
                            <div>
                              <span className="font-medium block text-sm">{item.title}</span>
                              {item.properties && (
                                <div className="text-xs text-gray-500 mt-1 space-y-0.5">
                                  {item.properties.color && (
                                    <div className="flex items-center gap-1">
                                      <span>Rang:</span>
                                      <span
                                        className="w-3 h-3 rounded-full border border-gray-300 inline-block"
                                        style={{ background: item.properties.color }}
                                      />
                                    </div>
                                  )}
                                  {item.properties.size && (
                                    <span>O'lcham: {item.properties.size}</span>
                                  )}
                                </div>
                              )}
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-4 font-semibold text-red-500">${item.price}</td>
                        <td className="px-4 py-4">
                          <span className="px-3 py-1 border rounded text-sm">{item.quantity}</span>
                        </td>
                        <td className="px-4 py-4 font-semibold">${(item.price * item.quantity).toFixed(2)}</td>
                        <td className="px-4 py-4">
                          <button
                            onClick={() => handleRemoveFromApi(item.id)}
                            className="text-red-400 hover:text-red-600 transition"
                            aria-label="O'chirish"
                          >
                            <AiOutlineDelete size={20} />
                          </button>
                        </td>
                      </tr>
                    ))
                  : localCart.map((item) => (
                      <tr key={item.id} className="border-b hover:bg-gray-50 transition">
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-3">
                            <img
                              src={`${baseUrl}${item.pictures?.[0]}`}
                              alt={item.title}
                              className="w-14 h-14 object-cover rounded"
                            />
                            <span className="font-medium text-sm">{item.title}</span>
                          </div>
                        </td>
                        <td className="px-4 py-4 font-semibold text-red-500">${item.price}</td>
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => changeLocalQty(item.id, -1)}
                              className="w-7 h-7 border rounded hover:bg-gray-100 transition font-bold"
                            >
                              -
                            </button>
                            <span className="w-6 text-center text-sm">{item.quantity || 1}</span>
                            <button
                              onClick={() => changeLocalQty(item.id, 1)}
                              className="w-7 h-7 border rounded hover:bg-gray-100 transition font-bold"
                            >
                              +
                            </button>
                          </div>
                        </td>
                        <td className="px-4 py-4 font-semibold">
                          ${((item.price || 0) * (item.quantity || 1)).toFixed(2)}
                        </td>
                        <td className="px-4 py-4">
                          <button
                            onClick={() => removeLocalItem(item.id)}
                            className="text-red-400 hover:text-red-600 transition"
                            aria-label="O'chirish"
                          >
                            <AiOutlineDelete size={20} />
                          </button>
                        </td>
                      </tr>
                    ))}
              </tbody>
            </table>
          </div>

          {/* Summary */}
          <div className="lg:w-72 bg-white border border-gray-200 rounded-lg p-6 shadow-sm h-fit">
            <h2 className="text-lg font-bold mb-4 border-b pb-2">Buyurtma jami</h2>

            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-600">Jami ({displayItems.length} mahsulot)</span>
              <span className="font-semibold">${totalPrice.toFixed(2)}</span>
            </div>

            <div className="flex justify-between text-sm mb-3">
              <span className="text-gray-600">Yetkazib berish</span>
              <span className="text-green-600 font-medium">Bepul</span>
            </div>

            <div className="flex justify-between font-bold text-base border-t pt-3">
              <span>Umumiy summa</span>
              <span className="text-red-500">${totalPrice.toFixed(2)}</span>
            </div>

            <button className="w-full mt-5 bg-red-500 text-white py-3 rounded-md hover:bg-red-600 transition font-medium">
              Buyurtma berish
            </button>

            <Link
              to="/"
              className="block text-center mt-3 text-sm text-gray-500 hover:text-red-500 transition"
            >
              ← Xarid qilishni davom eting
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
