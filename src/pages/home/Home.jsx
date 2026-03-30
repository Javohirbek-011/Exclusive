import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/autoplay";
import "swiper/css/navigation";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { AiOutlineHeart, AiOutlineEye } from "react-icons/ai";
import React, { useEffect, useRef, useState } from "react";
import { baseUrl } from "../../services/config";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { FaHeart } from "react-icons/fa";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { addToWishlist, delToWishlist, addToCart } from "../../services";
import { getToken } from "../../services/token";
import { useProductContext } from "../../context/ProductContext";
import ProductCard from "../../components/ProductCard";
import { toast } from "react-toastify";

export default function Home({ categoryData, productData }) {
  const { updateProductLike } = useProductContext();
  const [visibleCount, setVisibleCount] = useState(8);
  const TEN_DAYS = 10 * 24 * 60 * 60 * 1000;
  const [hoveredId, setHoveredId] = useState(null);

  const navigate = useNavigate();

  const [timeLeft, setTimeLeft] = useState(() => {
    const saved = localStorage.getItem("flashSaleTimer");
    return saved ? parseInt(saved) : TEN_DAYS;
  });

  const defaultSliderImages = [
    "/sliderImg.png",
    "/sliderImg.png",
    "/sliderImg.png",
    "/sliderImg.png",
  ];

  const categoriesLoading = !categoryData;

  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     setTimeLeft((prev) => {
  //       let newTime = prev - 1000;

  //       if (newTime <= 0) {
  //         newTime = TEN_DAYS;
  //       }

  //       localStorage.setItem("flashSaleTimer", newTime.toString());

  //       return newTime;
  //     });
  //   }, 1000);

  //   return () => clearInterval(interval);
  // }, [TEN_DAYS]);

  const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
  const hours = Math.floor((timeLeft / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((timeLeft / (1000 * 60)) % 60);
  const seconds = Math.floor((timeLeft / 1000) % 60);

  const data = [
    { label: "Days", value: days },
    { label: "Hours", value: hours },
    { label: "Minutes", value: minutes },
    { label: "Seconds", value: seconds },
  ];
  const [openModal, setOpenModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (!selectedProduct) return;

    setSelectedColor(null);
    setSelectedSize(null);
    setQuantity(1);
  }, [selectedProduct]);

  const increase = () => {
    setQuantity(quantity + 1);
  };

  const decrease = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  return (
    <>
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
                src={`${baseUrl}${selectedProduct.pictures[0]}`}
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
                    // Agar color yoki size required bo'lsa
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

                    // Token borsa API'ga yubor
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
                      // Token bo'lmasa localStorage'da saql
                      const cartItems =
                        JSON.parse(localStorage.getItem("cartItems")) || [];
                      const existingItem = cartItems.find(
                        (item) => item.id === selectedProduct.id,
                      );

                      if (existingItem) {
                        existingItem.quantity += quantity;
                        existingItem.properties = cartData.properties;
                      } else {
                        cartItems.push({
                          ...selectedProduct,
                          quantity: quantity,
                          properties: cartData.properties,
                        });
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
      <section className="px-10 mt-5 container mx-auto max-w-300">
        <div className="grid grid-cols-4 gap-5">
          <div className="col-span-1 space-y-3 text-gray-800 font-medium ">
            <ul className="flex flex-col gap-4 ">
              {categoriesLoading ? (
                Array.from({ length: 5 }).map((_, idx) => (
                  <li
                    key={idx}
                    className="flex items-center gap-3 animate-pulse"
                  >
                    <span className="w-8 h-8 bg-gray-200 rounded-full"></span>
                    <div className="h-4 bg-gray-200 rounded w-24"></div>
                  </li>
                ))
              ) : categoryData?.length ? (
                categoryData.map((item, i) => (
                  <li key={i}>
                    <Link
                      to={`/categorypage/${item.id}`}
                      className="flex text-2xl gap-2 items-center hover:text-red-500"
                    >
                      <img src={item.image} width={30} />
                      <p>{item.title || item.name || item.category}</p>
                    </Link>
                  </li>
                ))
              ) : (
                <li className="text-gray-400">Kategoriya mavjud emas</li>
              )}
            </ul>
          </div>

          <div className="col-span-3 relative">
            {categoriesLoading ? (
              <div className="w-full h-87.5 bg-gray-200 rounded-xl animate-pulse" />
            ) : (
              <div className="relative">
                <Swiper
                  modules={[Autoplay, Pagination, Navigation]}
                  autoplay={{ delay: 2500, disableOnInteraction: false }}
                  loop={true}
                  pagination={{ clickable: true }}
                  className="w-full h-87.5"
                >
                  {defaultSliderImages.map((src, idx) => (
                    <SwiperSlide key={idx}>
                      <img
                        src={src}
                        alt={`Slider ${idx + 1}`}
                        className="w-full h-87.5 object-cover rounded-xl"
                      />
                    </SwiperSlide>
                  ))}
                </Swiper>

                <div className="swiper-button-prev absolute left-2 top-1/2 z-20 -translate-y-1/2 rounded-full bg-black/60 p-2 text-white shadow hover:bg-black">
                  <FaChevronLeft size={18} />
                </div>

                <div className="swiper-button-next absolute right-2 top-1/2 z-20 -translate-y-1/2 rounded-full bg-black/60 p-2 text-white shadow hover:bg-black">
                  <FaChevronRight size={18} />
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="px-10 mt-20 container mx-auto max-w-350">
        <div className="flex items-center gap-3">
          <div className="w-3 h-6 bg-red-500 rounded"></div>
          <p className="text-red-500 font-semibold">Today's</p>
        </div>

        <div className="flex items-end justify-between mt-2">
          <div className="flex items-end gap-12">
            <h1 className="text-3xl font-bold">Flash Sales</h1>

            <div className="flex items-end gap-4 font-bold">
              {data.map((item, i) => (
                <div key={i} className="flex items-end gap-2">
                  <div className="text-center">
                    <p className="text-xs -ml-5 text-black ">{item.label}</p>

                    <p className="text-4xl font-bold tracking-widest">
                      {String(item.value).padStart(2, "0")}
                    </p>
                  </div>

                  {i !== data.length - 1 && (
                    <span className="text-red-500 text-2xl pb-1">:</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button className="w-10 h-10 rounded-full border flex items-center justify-center hover:bg-gray-100">
              <FiArrowLeft />
            </button>

            <button className="w-10 h-10 rounded-full border flex items-center justify-center hover:bg-gray-100">
              <FiArrowRight />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-6 mt-10 ">
          {productData?.slice(0, visibleCount).map((item) => (
            <ProductCard
              key={item.id}
              item={item}
              setSelectedProduct={setSelectedProduct}
              setOpenModal={setOpenModal}
              hoveredId={hoveredId}
              setHoveredId={setHoveredId}
            />
          ))}
        </div>

        <div className="flex justify-center mt-10">
          {visibleCount < productData?.length ? (
            <button
              onClick={() => setVisibleCount((prev) => prev + 8)}
              className="bg-red-500 text-white px-10 py-3 rounded-md hover:bg-red-600 transition"
            >
              Barcha mahsulotlarni ko'rsatish
            </button>
          ) : (
            visibleCount > 8 && (
              <button
                onClick={() => setVisibleCount(8)}
                className="bg-gray-500 text-white px-10 py-3 rounded-md hover:bg-gray-600 transition"
              >
                Yashirish
              </button>
            )
          )}
        </div>
      </section>
      <section className="px-10 mt-20 container mx-auto">
        <div className="flex items-center gap-3">
          <div className="w-3 h-6 bg-red-500 rounded"></div>
          <p className="text-red-500 font-semibold">Categories</p>
        </div>

        <div className="flex items-center justify-between mt-2">
          <h1 className="text-3xl font-bold">Browse By Category</h1>
        </div>

        <div className="overflow-hidden mt-10">
          <div className="flex gap-6 marquee">
            {categoryData &&
              [...categoryData, ...categoryData, ...categoryData].map(
                (item, i) => (
                  <Link to={`/categorypage/${item.id}`} key={i}>
                    <div
                      className="
                      min-w-50
                      border rounded-xl py-10
                      flex flex-col items-center
                      justify-center
                      cursor-pointer
                      bg-white
                      hover:bg-red-500
                      hover:text-white
                    "
                    >
                      <img src={item.image} className="w-10 h-10" />

                      <p>{item.title}</p>
                    </div>
                  </Link>
                ),
              )}
          </div>
        </div>

        <div className="border-b mt-10"></div>
      </section>

      <section className="px-10 mt-20 container mx-auto">
        <div className="flex items-center gap-3">
          <div className="w-3 h-6 bg-red-500 rounded"></div>
          <p className="text-red-500 font-semibold">This Month</p>
        </div>

        <div className="flex items-center justify-between mt-2">
          <h1 className="text-3xl font-bold">Best Selling Products</h1>

          <button className="bg-red-500 text-white px-8 py-2 rounded-md hover:bg-red-600 transition">
            View All
          </button>
        </div>

        <div className="grid grid-cols-4 gap-6 mt-10">
          {productData?.slice(0, 4).map((item) => (
            <ProductCard
              key={item.id}
              item={item}
              setSelectedProduct={setSelectedProduct}
              setOpenModal={setOpenModal}
              hoveredId={hoveredId}
              setHoveredId={setHoveredId}
            />
          ))}
        </div>

        
      </section>
      <section className="container mx-auto mt-20">
        <div
          className="
         mb-5 flex items-center justify-between 
      px-20 py-16 
      bg-linear-to-r from-black via-black to-gray-900
      text-white
    "
        >
          <div>
            <p className="text-green-400 font-semibold mb-3">Categories</p>

            <h1 className="text-4xl font-bold leading-snug max-w-87.5">
              Enhance Your <br /> Music Experience
            </h1>

            <div className="flex gap-5 mt-8">
              {[
                { num: "23", label: "Hours" },
                { num: "05", label: "Days" },
                { num: "59", label: "Minutes" },
                { num: "35", label: "Seconds" },
              ].map((t, i) => (
                <div
                  key={i}
                  className="w-20 h-20 rounded-full bg-white text-black flex flex-col items-center justify-center shadow-lg"
                >
                  <p className="text-xl font-bold">{t.num}</p>
                  <p className="text-xs">{t.label}</p>
                </div>
              ))}
            </div>

            <button className="mt-8 bg-green-500 hover:bg-green-600 transition text-white px-8 py-3 rounded-md text-lg">
              Buy Now!
            </button>
          </div>

          <img
            src="/secImg.png"
            alt="Speaker"
            className="w-112.5 object-contain drop-shadow-xl"
          />
        </div>
      </section>

      <section className="container mx-auto mt-20 px-20">
        <div className="flex items-center gap-3">
          <div className="w-3 h-6 bg-red-500 rounded"></div>
          <p className="text-red-500 font-semibold">Our Products</p>
        </div>

        <div className="flex items-center justify-between mt-2">
          <h1 className="text-3xl font-bold">Explore Our Products</h1>

          <div className="flex items-center gap-3">
            <button className="w-10 h-10 rounded-full border flex items-center justify-center hover:bg-gray-100 transition">
              ←
            </button>
            <button className="w-10 h-10 rounded-full border flex items-center justify-center hover:bg-gray-100 transition">
              →
            </button>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-6 mt-10">
          {productData?.slice(0, visibleCount).map((item) => (
            <ProductCard
              key={item.id}
              item={item}
              setSelectedProduct={setSelectedProduct}
              setOpenModal={setOpenModal}
              hoveredId={hoveredId}
              setHoveredId={setHoveredId}
            />
          ))}
        </div>

        <div className="flex justify-center mt-10">
          {visibleCount < productData?.length && (
            <div className="flex justify-center mt-10">
              <button
                onClick={() => setVisibleCount((prev) => prev + 8)}
                className="bg-red-500 text-white px-10 py-3 rounded-md hover:bg-red-600 transition"
              >
                View All Products
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
