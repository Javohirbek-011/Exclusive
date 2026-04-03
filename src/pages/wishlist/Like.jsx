import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AiOutlineDelete, AiOutlineShoppingCart } from "react-icons/ai";
import { useProductContext } from "../../context/ProductContext";
import { delToWishlist, productDetail, addToCart } from "../../services";
import { baseUrl } from "../../services/config";
import { getToken } from "../../services/token";
import { toast } from "react-toastify";

const emptyGif = "https://media.giphy.com/media/26ufdipQqU2lhNA4g/giphy.gif";

function Like({ productData }) {
  const { updateProductLike } = useProductContext();
  const [wishlist, setWishlist] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [openModal, setOpenModal] = useState(false);
  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (Array.isArray(productData)) {
      setWishlist(productData.filter((item) => item.is_liked));
    } else {
      setWishlist([]);
    }
  }, [productData]);

  useEffect(() => {
    if (!selectedProduct) return;
    setSelectedColor(null);
    setSelectedSize(null);
    setQuantity(1);
  }, [selectedProduct]);

  const removeFromWishlist = (id) => {
    delToWishlist(id)
      .then(() => {
        updateProductLike(id, false);
        setWishlist((prev) => prev.filter((item) => item.id !== id));
      })
      .catch((error) => {
        console.error("Wishlist remove error", error);
      });
  };

  const moveAllToBag = () => {
    if (wishlist.length === 0) {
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
  };

  const increase = () => {
    setQuantity(quantity + 1);
  };

  const decrease = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  return (
    <div className="container mx-auto px-10 mt-10">
      {openModal && selectedProduct && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-2xl w-175 p-6 relative">
            <button
              onClick={() => setOpenModal(false)}
              className="absolute top-3 right-3 bg-red-500 text-white w-8 h-8 rounded-md flex items-center justify-center"
            >
              ✕
            </button>

            <div className="flex gap-8">
              <img
                src={`${baseUrl}${selectedProduct.pictures[0]?.file}`}
                className="w-65 h-80 object-cover rounded-xl shadow"
              />

              <div className="flex flex-col gap-4 flex-1">
                <h2 className="text-2xl font-semibold">
                  {selectedProduct.title}
                </h2>

                {selectedProduct.properties?.color && (
                  <div>
                    <p className="font-semibold mb-2">Ranglar:</p>

                    <div className="flex gap-3">
                      {selectedProduct.properties.color.map((color) => (
                        <button
                          key={color}
                          onClick={() => setSelectedColor(color)}
                          className={`w-8 h-8 rounded-full border-2 transition ${
                            selectedColor === color
                              ? "border-red-500 ring-2 ring-red-300 scale-110"
                              : "border-gray-300 hover:border-gray-500"
                          }`}
                          style={{ background: color }}
                          aria-label={`Select color ${color}`}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {selectedProduct.properties?.size && (
                  <div>
                    <p className="font-semibold mb-2">O'lcham:</p>

                    <div className="flex gap-3">
                      {selectedProduct.properties.size.map((size) => (
                        <button
                          key={size}
                          onClick={() => setSelectedSize(size)}
                          className={`px-4 py-2 border rounded-md transition font-medium ${
                            selectedSize === size
                              ? "bg-red-500 text-white border-red-500"
                              : "border-gray-300 text-gray-700 hover:border-red-400 hover:bg-red-50"
                          }`}
                          aria-pressed={selectedSize === size}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <p className="font-semibold mb-2">Quantity:</p>

                  <div className="flex items-center border rounded-md w-30 justify-between">
                    <button onClick={decrease} className="px-3 py-1">
                      -
                    </button>

                    <span>{quantity}</span>

                    <button onClick={increase} className="px-3 py-1">
                      +
                    </button>
                  </div>
                </div>

                <p className="font-semibold text-lg">
                  price: {selectedProduct.price}
                </p>

                <button
                  onClick={() => {
                    if (selectedProduct.properties?.color && !selectedColor) {
                      toast.warning("Iltimos, rangni tanlang!");
                      return;
                    }
                    if (selectedProduct.properties?.size && !selectedSize) {
                      toast.warning("Iltimos, o'lchamni tanlang!");
                      return;
                    }

                    const cartData = {
                      product_id: selectedProduct.id,
                      quantity: quantity,
                      properties: {
                        ...(selectedColor && { color: selectedColor }),
                        ...(selectedSize && { size: selectedSize }),
                      },
                    };

                    if (getToken()) {
                      addToCart(
                        selectedProduct.id,
                        quantity,
                        cartData.properties,
                      )
                        .then((response) => {
                          console.log("API response:", response);
                          if (
                            response.success ||
                            response.message ||
                            response.status === "success"
                          ) {
                            toast.success(`${quantity}ta mahsulot savatga qo'shildi!`);
                            setOpenModal(false);
                          } else {
                            toast.error(
                              response.error ||
                                response.message ||
                                "Xatolik yuz berdi",
                            );
                          }
                        })
                        .catch((error) => {
                          console.error("API error:", error);
                          toast.error("Xatolik yuz berdi");
                        });
                    } else {
                      const cartItems =
                        JSON.parse(localStorage.getItem("cartItems")) || [];
                      const existingItem = cartItems.find(
                        (item) => item.id === selectedProduct.id,
                      );

                      if (existingItem) {
                        existingItem.quantity += quantity;
                        existingItem.properties = cartData.properties;
                      } else {
                        const normalizedProduct = {
                          ...selectedProduct,
                          pictures: selectedProduct.pictures.map(pic => typeof pic === 'string' ? pic : pic.file),
                          quantity: quantity,
                          properties: cartData.properties,
                        };
                        cartItems.push(normalizedProduct);
                      }

                      localStorage.setItem(
                        "cartItems",
                        JSON.stringify(cartItems),
                      );
                      toast.success(
                        `${quantity}ta mahsulot savatga qo'shildi!`,
                      );
                      setOpenModal(false);
                    }
                  }}
                  className="bg-red-500 hover:bg-red-600 text-white py-2 px-6 rounded-md w-40 transition"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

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
        <>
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
                  onClick={() => {
                    productDetail(item.id).then((info) => {
                      setSelectedProduct(info);
                      setOpenModal(true);
                    });
                  }}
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
                  onClick={() => {
                    productDetail(item.id).then((info) => {
                      setSelectedProduct(info);
                      setOpenModal(true);
                    });
                  }}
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
        
        </>
      )}
      {openModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-2xl w-175 p-6 relative">
            <button
              onClick={() => setOpenModal(false)}
              className="absolute top-3 right-3 bg-red-500 text-white w-8 h-8 rounded-md flex items-center justify-center"
            >
              ✕
            </button>

            <div className="flex gap-8">
              <img
                src={`${baseUrl}${selectedProduct.pictures[0]?.file}`}
                className="w-65 h-80 object-cover rounded-xl shadow"
              />

              <div className="flex flex-col gap-4 flex-1">
                <h2 className="text-2xl font-semibold">
                  {selectedProduct.title}
                </h2>

                {selectedProduct.properties?.color && (
                  <div>
                    <p className="font-semibold mb-2">Ranglar:</p>

                    <div className="flex gap-3">
                      {selectedProduct.properties.color.map((color) => (
                        <button
                          key={color}
                          onClick={() => setSelectedColor(color)}
                          className={`w-8 h-8 rounded-full border-2 transition ${
                            selectedColor === color
                              ? "border-red-500 ring-2 ring-red-300 scale-110"
                              : "border-gray-300 hover:border-gray-500"
                          }`}
                          style={{ background: color }}
                          aria-label={`Select color ${color}`}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {selectedProduct.properties?.size && (
                  <div>
                    <p className="font-semibold mb-2">O'lcham:</p>

                    <div className="flex gap-3">
                      {selectedProduct.properties.size.map((size) => (
                        <button
                          key={size}
                          onClick={() => setSelectedSize(size)}
                          className={`px-4 py-2 border rounded-md transition font-medium ${
                            selectedSize === size
                              ? "bg-red-500 text-white border-red-500"
                              : "border-gray-300 text-gray-700 hover:border-red-400 hover:bg-red-50"
                          }`}
                          aria-pressed={selectedSize === size}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <p className="font-semibold mb-2">Quantity:</p>

                  <div className="flex items-center border rounded-md w-30 justify-between">
                    <button onClick={decrease} className="px-3 py-1">
                      -
                    </button>

                    <span>{quantity}</span>

                    <button onClick={increase} className="px-3 py-1">
                      +
                    </button>
                  </div>
                </div>

                <p className="font-semibold text-lg">
                  price: {selectedProduct.price}
                </p>

                <button
                  onClick={() => {
                    if (selectedProduct.properties?.color && !selectedColor) {
                      toast.warning("Iltimos, rangni tanlang!");
                      return;
                    }
                    if (selectedProduct.properties?.size && !selectedSize) {
                      toast.warning("Iltimos, o'lchamni tanlang!");
                      return;
                    }

                    const cartData = {
                      product_id: selectedProduct.id,
                      quantity: quantity,
                      properties: {
                        ...(selectedColor && { color: selectedColor }),
                        ...(selectedSize && { size: selectedSize }),
                      },
                    };

                    if (getToken()) {
                      addToCart(
                        selectedProduct.id,
                        quantity,
                        cartData.properties,
                      )
                        .then((response) => {
                          console.log("API response:", response);
                          if (
                            response.success ||
                            response.message ||
                            response.status === "success"
                          ) {
                            toast.success(`${quantity}ta mahsulot savatga qo'shildi!`);
                            setOpenModal(false);
                          } else {
                            toast.error(
                              response.error ||
                                response.message ||
                                "Xatolik yuz berdi",
                            );
                          }
                        })
                        .catch((error) => {
                          console.error("API error:", error);
                          toast.error("Xatolik yuz berdi");
                        });
                    } else {
                      const cartItems =
                        JSON.parse(localStorage.getItem("cartItems")) || [];
                      const existingItem = cartItems.find(
                        (item) => item.id === selectedProduct.id,
                      );

                      const normalizedProduct = {
                        ...selectedProduct,
                        pictures: selectedProduct.pictures.map(pic => typeof pic === 'string' ? pic : pic.file),
                        quantity: quantity,
                        properties: cartData.properties,
                      };

                      if (existingItem) {
                        existingItem.quantity += quantity;
                        existingItem.properties = cartData.properties;
                      } else {
                        cartItems.push(normalizedProduct);
                      }

                      localStorage.setItem(
                        "cartItems",
                        JSON.stringify(cartItems),
                      );
                      toast.success(
                        `${quantity}ta mahsulot savatga qo'shildi!`,
                      );
                      setOpenModal(false);
                    }
                  }}
                  className="bg-red-500 hover:bg-red-600 text-white py-2 px-6 rounded-md w-40 transition"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Like;
