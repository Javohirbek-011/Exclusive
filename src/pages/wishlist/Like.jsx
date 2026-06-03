import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AiOutlineDelete, AiOutlineShoppingCart } from "react-icons/ai";
import { useProductContext } from "../../context/ProductContext";
import { delToWishlist, productDetail, addToCart } from "../../services";
import { baseUrl } from "../../services/config";
import { getToken } from "../../services/token";
import { toast } from "react-toastify";

const emptyGif = "https://media.giphy.com/media/26ufdipQqU2lhNA4g/giphy.gif";

export default function Like({ productData }) {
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
        toast.success("Sevimlilardan olib tashlandi");
      })
      .catch(() => toast.error("Xatolik yuz berdi"));
  };

  const moveAllToBag = () => {
    if (!wishlist.length) return;
    const cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];
    wishlist.forEach((item) => {
      const existing = cartItems.find((c) => c.id === item.id);
      if (existing) {
        existing.quantity += 1;
      } else {
        cartItems.push({ ...item, quantity: 1 });
      }
    });
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
    window.dispatchEvent(new Event("cartUpdated"));
    toast.success("Barcha mahsulotlar savatga qo'shildi!");
  };

  const handleAddToCart = () => {
    if (!selectedProduct) return;
    if (selectedProduct.properties?.color?.length && !selectedColor) {
      toast.warning("Iltimos, rangni tanlang!");
      return;
    }
    if (selectedProduct.properties?.size?.length && !selectedSize) {
      toast.warning("Iltimos, o'lchamni tanlang!");
      return;
    }

    const properties = {
      ...(selectedColor && { color: selectedColor }),
      ...(selectedSize && { size: selectedSize }),
    };

    if (getToken()) {
      addToCart(selectedProduct.id, quantity, properties)
        .then(() => {
          toast.success(`${quantity}ta mahsulot savatga qo'shildi!`);
          setOpenModal(false);
        })
        .catch(() => toast.error("Xatolik yuz berdi"));
    } else {
      const cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];
      const existing = cartItems.find((item) => item.id === selectedProduct.id);
      const normalizedProduct = {
        ...selectedProduct,
        pictures: selectedProduct.pictures.map((pic) =>
          typeof pic === "string" ? pic : pic.file
        ),
        quantity,
        properties,
      };
      if (existing) {
        existing.quantity += quantity;
        existing.properties = properties;
      } else {
        cartItems.push(normalizedProduct);
      }
      localStorage.setItem("cartItems", JSON.stringify(cartItems));
      window.dispatchEvent(new Event("cartUpdated"));
      toast.success(`${quantity}ta mahsulot savatga qo'shildi!`);
      setOpenModal(false);
    }
  };

  return (
    <div className="container mx-auto px-4 md:px-10 mt-8 mb-20">
      {/* Modal */}
      {openModal && selectedProduct && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl p-4 md:p-6 relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setOpenModal(false)}
              className="absolute top-3 right-3 bg-red-500 text-white w-8 h-8 rounded-md flex items-center justify-center hover:bg-red-600 transition"
            >
              ✕
            </button>

            <div className="flex flex-col sm:flex-row gap-5">
              <img
                src={`${baseUrl}${
                  selectedProduct.pictures[0]?.file || selectedProduct.pictures[0]
                }`}
                className="w-full sm:w-52 h-56 object-cover rounded-xl shadow"
                alt={selectedProduct.title}
              />

              <div className="flex flex-col gap-4 flex-1">
                <h2 className="text-xl font-semibold">{selectedProduct.title}</h2>

                {selectedProduct.properties?.color?.length > 0 && (
                  <div>
                    <p className="font-semibold mb-2 text-sm">Ranglar:</p>
                    <div className="flex gap-3 flex-wrap">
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
                          aria-label={`Rang: ${color}`}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {selectedProduct.properties?.size?.length > 0 && (
                  <div>
                    <p className="font-semibold mb-2 text-sm">O'lcham:</p>
                    <div className="flex gap-2 flex-wrap">
                      {selectedProduct.properties.size.map((size) => (
                        <button
                          key={size}
                          onClick={() => setSelectedSize(size)}
                          className={`px-3 py-2 border rounded-md transition text-sm ${
                            selectedSize === size
                              ? "bg-red-500 text-white border-red-500"
                              : "border-gray-300 hover:border-red-400"
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <p className="font-semibold mb-2 text-sm">Miqdor:</p>
                  <div className="flex items-center border rounded-md w-28 overflow-hidden">
                    <button
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="px-3 py-1 border-r hover:bg-gray-50"
                    >
                      -
                    </button>
                    <span className="flex-1 text-center text-sm">{quantity}</span>
                    <button
                      onClick={() => setQuantity((q) => q + 1)}
                      className="px-3 py-1 border-l hover:bg-gray-50"
                    >
                      +
                    </button>
                  </div>
                </div>

                <p className="font-bold text-red-500 text-lg">${selectedProduct.price}</p>

                <button
                  onClick={handleAddToCart}
                  className="bg-red-500 hover:bg-red-600 text-white py-2 px-6 rounded-md transition font-medium"
                >
                  Savatga qo'shish
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="mb-4 text-sm text-gray-500">
        <Link to="/" className="hover:text-red-500 transition">Home</Link>
        <span className="mx-2">/</span>
        <span className="font-semibold text-black">Wishlist</span>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <h1 className="text-2xl font-semibold">Wishlist ({wishlist.length})</h1>
        {wishlist.length > 0 && (
          <button
            onClick={moveAllToBag}
            className="px-5 py-2 border border-gray-300 rounded-md hover:bg-gray-100 transition text-sm font-medium"
          >
            Hammasini savatga
          </button>
        )}
      </div>

      {wishlist.length === 0 ? (
        <div className="text-center py-16">
          <img src={emptyGif} alt="Empty wishlist" className="mx-auto h-44 md:h-56" />
          <p className="mt-6 text-lg font-medium text-gray-700">Sevimlilari bo'sh</p>
          <Link
            to="/"
            className="mt-4 inline-block bg-red-500 text-white px-6 py-2 rounded-md hover:bg-red-600 transition"
          >
            Xarid qilishni boshlash
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {wishlist.map((item) => (
            <div
              key={item.id}
              className="border border-gray-200 rounded-xl bg-white overflow-hidden group shadow-sm hover:shadow-md transition"
            >
              <div className="relative bg-gray-100 h-44 md:h-52 flex items-center justify-center">
                <div className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-0.5 rounded">
                  -35%
                </div>

                <button
                  onClick={() => removeFromWishlist(item.id)}
                  className="absolute top-2 right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow hover:bg-red-50 transition"
                  aria-label="O'chirish"
                >
                  <AiOutlineDelete size={17} className="text-red-500" />
                </button>

                <img
                  src={`${baseUrl}${item.pictures?.[0]}`}
                  className="w-32 object-contain"
                  alt={item.title}
                />

                <button
                  onClick={() => {
                    productDetail(item.id).then((info) => {
                      setSelectedProduct(info);
                      setOpenModal(true);
                    });
                  }}
                  className="absolute bottom-0 left-0 w-full py-2 bg-black text-white text-xs opacity-0 group-hover:opacity-100 transition flex items-center justify-center gap-2"
                >
                  <AiOutlineShoppingCart size={15} />
                  Savatga qo'shish
                </button>
              </div>

              <div className="p-3">
                <p className="font-semibold text-sm">{item.title}</p>
                <div className="flex items-center gap-2 mt-1">
                  <p className="text-red-500 font-semibold text-sm">${item.price}</p>
                  {item.discount_price && (
                    <p className="text-gray-400 line-through text-xs">${item.discount_price}</p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
