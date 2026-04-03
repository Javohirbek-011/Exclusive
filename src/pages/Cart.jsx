import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AiOutlineDelete } from "react-icons/ai";
import { baseUrl } from "../services/config";
import { toast } from "react-toastify";
import { getCartItems, removeFromCart } from "../services";
import { getToken } from "../services/token";

const emptyGif = "https://media.giphy.com/media/26ufdipQqU2lhNA4g/giphy.gif";

export default function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (getToken()) {
      getCartItems()
        .then((response) => {
          console.log("Cart API Response:", response);
          let items = [];

          if (response && Array.isArray(response)) {
            items = response;
          } else if (response && response.results) {
            items = response.results;
          } else if (response && response.data) {
            items = response.data;
          } else if (response && response.cart_items) {
            items = response.cart_items;
          }

          // Normalize items structure
          const normalizedItems = items.map((item) => ({
            id: item.id || item.product_id,
            product_id: item.product_id || item.id,
            title: item.title,
            price: item.price,
            quantity: item.quantity || 1,
            pictures: item.pictures.file,
            properties: item.properties || {},
          }));

          console.log("Normalized cart items:", normalizedItems);
          setCartItems(normalizedItems);
        })
        .catch((error) => {
          console.error("Error fetching cart items:", error);
          const saved = localStorage.getItem("cartItems");
          if (saved) {
            try {
              setCartItems(JSON.parse(saved));
            } catch {
              setCartItems([]);
            }
          }
        })
        .finally(() => setLoading(false));
    } else {
      const saved = localStorage.getItem("cartItems");
      if (saved) {
        try {
          setCartItems(JSON.parse(saved));
        } catch {
          setCartItems([]);
        }
      }
      setLoading(false);
    }
  }, []);

  const increaseQuantity = (id) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  };

  const decreaseQuantity = (id) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item,
      ),
    );
  };

  const removeItem = (id) => {
    if (getToken()) {
      removeFromCart(id)
        .then((response) => {
          console.log("Delete response:", response);
          toast.success("Mahsulot savatdan o'chirildi!", {
            autoClose: 1500,
          });
          // Refetch cart items from API to get updated list
          getCartItems()
            .then((newResponse) => {
              console.log("Updated cart after delete:", newResponse);
              let items = [];
              if (newResponse && Array.isArray(newResponse)) {
                items = newResponse;
              } else if (newResponse && newResponse.results) {
                items = newResponse.results;
              } else if (newResponse && newResponse.data) {
                items = newResponse.data;
              } else if (newResponse && newResponse.cart_items) {
                items = newResponse.cart_items;
              }
              const normalizedItems = items.map((item) => ({
                id: item.id || item.product_id,
                product_id: item.product_id || item.id,
                title: item.title,
                price: item.price,
                quantity: item.quantity || 1,
                pictures: item.pictures.file,
                properties: item.properties || {},
              }));
              setCartItems(normalizedItems);
            })
            .catch((error) => {
              console.error("Error refetching cart:", error);
            });
        })
        .catch((error) => {
          console.error("Error removing from cart:", error);
          toast.error("Savatdan o'chirishda xatolik!", {
            autoClose: 1500,
          });
        });
    } else {
      setCartItems((prev) => {
        const updatedCart = prev.filter((item) => item.id !== id);
        toast.success("Mahsulot savatdan o'chirildi!", {
          autoClose: 1500,
        });
        return updatedCart;
      });
    }
  };

  useEffect(() => {
    if (getToken()) {
      localStorage.setItem("cartItems", JSON.stringify(cartItems));
    }
  }, [cartItems]);

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  return (
    <div className="container mx-auto px-10 mt-10">
      <div className="mb-4 text-sm text-gray-500">
        <Link to="/" className="text-blue-600 hover:underline">
          Home
        </Link>
        <span className="mx-2">/</span>
        <span className="font-semibold">Cart</span>
      </div>

      <h1 className="text-3xl font-bold mb-6">Shopping Cart</h1>

      {loading ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="border border-gray-200 rounded-lg p-4 bg-white animate-pulse"
            >
              <div className="h-20 bg-gray-200 rounded mb-4"></div>
              <div className="h-4 bg-gray-200 rounded mb-2"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            </div>
          ))}
        </div>
      ) : cartItems.length === 0 ? (
        <div className="text-center py-20">
          <img src={emptyGif} alt="Empty cart" className="mx-auto h-56" />
          <p className="mt-6 text-xl font-medium">Mahsulot mavjud emas</p>
          <Link
            to="/"
            className="mt-4 inline-block bg-red-500 text-white px-6 py-2 rounded-md hover:bg-red-600 transition"
          >
            Return To Shop
          </Link>
        </div>
      ) : (
        <div className="lg:flex gap-8">
          <div className="lg:flex-1 overflow-x-auto bg-white border border-gray-200 rounded-lg">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-gray-100 border-b">
                <tr>
                  <th className="px-4 py-3">Product</th>
                  <th className="px-4 py-3">Price</th>
                  <th className="px-4 py-3">Quantity</th>
                  <th className="px-4 py-3">Subtotal</th>
                  <th className="px-4 py-3"> </th>
                </tr>
              </thead>
              <tbody>
                {cartItems.map((item) => (
                  <tr key={item.id} className="border-b">
                    <td className="px-4 py-4 flex items-center gap-3">
                      <img
                        src={`${baseUrl}${item.pictures?.[0]}`}
                        alt={item.title}
                        className="w-16 h-16 object-cover rounded"
                      />
                      <div>
                        <span className="font-medium block">{item.title}</span>
                        {item.properties && (
                          <div className="text-xs text-gray-500 mt-1">
                            {item.properties.color && (
                              <div className="flex items-center gap-1">
                                <span>Rang:</span>
                                <span
                                  className="w-3 h-3 rounded-full border border-gray-300"
                                  style={{
                                    background: item.properties.color,
                                  }}
                                />
                              </div>
                            )}
                            {item.properties.size && (
                              <span>O'lcham: {item.properties.size}</span>
                            )}
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-4 font-semibold">${item.price}</td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => decreaseQuantity(item.id)}
                          className="w-8 h-8 border rounded"
                        >
                          -
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          onClick={() => increaseQuantity(item.id)}
                          className="w-8 h-8 border rounded"
                        >
                          +
                        </button>
                      </div>
                    </td>
                    <td className="px-4 py-4">${item.price * item.quantity}</td>
                    <td className="px-4 py-4">
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <AiOutlineDelete size={20} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 lg:mt-0 lg:w-80 bg-white border border-gray-200 rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Cart Summary</h2>

            <div className="flex justify-between mb-2">
              <span>Subtotal</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>

            <div className="flex justify-between mb-2">
              <span>Shipping</span>
              <span>Free</span>
            </div>

            <div className="flex justify-between font-semibold text-lg border-t pt-2">
              <span>Total</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>

            <button className="w-full mt-6 bg-red-500 text-white py-2 rounded-md hover:bg-red-600 transition">
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
