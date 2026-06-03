import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/autoplay";
import "swiper/css/navigation";
import { Autoplay, Pagination } from "swiper/modules";
import { Link, useNavigate } from "react-router-dom";
import React, { useEffect, useState } from "react";
import { baseUrl } from "../../services/config";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { addToCart } from "../../services";
import { getToken } from "../../services/token";
import { useProductContext } from "../../context/ProductContext";
import ProductCard from "../../components/ProductCard";
import { toast } from "react-toastify";

export default function Home({ categoryData, productData }) {
  const { updateProductLike } = useProductContext();
  const [visibleCount, setVisibleCount] = useState(8);
  const [hoveredId, setHoveredId] = useState(null);
  const navigate = useNavigate();

  const TEN_DAYS = 10 * 24 * 60 * 60 * 1000;
  const [timeLeft] = useState(() => {
    const saved = localStorage.getItem("flashSaleTimer");
    return saved ? parseInt(saved) : TEN_DAYS;
  });

  const days    = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
  const hours   = Math.floor((timeLeft / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((timeLeft / (1000 * 60)) % 60);
  const seconds = Math.floor((timeLeft / 1000) % 60);
  const timerData = [
    { label: "Days",    value: days },
    { label: "Hours",   value: hours },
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

  const handleAddToCart = () => {
    if (!selectedProduct) return;
    if (selectedProduct.properties?.color?.length && !selectedColor) {
      toast.warning("Iltimos, rangni tanlang!"); return;
    }
    if (selectedProduct.properties?.size?.length && !selectedSize) {
      toast.warning("Iltimos, o'lchamni tanlang!"); return;
    }
    const properties = {
      ...(selectedColor && { color: selectedColor }),
      ...(selectedSize && { size: selectedSize }),
    };
    if (getToken()) {
      addToCart(selectedProduct.id, quantity, properties)
        .then(() => { toast.success(`${quantity}ta mahsulot savatga qo'shildi!`); setOpenModal(false); })
        .catch(() => toast.error("Xatolik yuz berdi"));
    } else {
      const cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];
      const existing = cartItems.find((i) => i.id === selectedProduct.id);
      const norm = {
        ...selectedProduct,
        pictures: selectedProduct.pictures.map((p) => typeof p === "string" ? p : p.file),
        quantity,
        properties,
      };
      if (existing) { existing.quantity += quantity; existing.properties = properties; }
      else cartItems.push(norm);
      localStorage.setItem("cartItems", JSON.stringify(cartItems));
      window.dispatchEvent(new Event("cartUpdated"));
      toast.success(`${quantity}ta mahsulot savatga qo'shildi!`);
      setOpenModal(false);
    }
  };

  const categoriesLoading = !categoryData;

  return (
    <>
      {/* ── Add to Cart Modal ── */}
      {openModal && selectedProduct && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl p-4 md:p-6 relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setOpenModal(false)}
              className="absolute top-3 right-3 bg-red-500 text-white w-8 h-8 rounded-md flex items-center justify-center hover:bg-red-600 transition"
            >✕</button>

            <div className="flex flex-col sm:flex-row gap-5">
              <img
                src={`${baseUrl}${selectedProduct.pictures[0]?.file || selectedProduct.pictures[0]}`}
                className="w-full sm:w-52 h-52 object-cover rounded-xl shadow"
                alt={selectedProduct.title}
              />
              <div className="flex flex-col gap-4 flex-1">
                <h2 className="text-xl font-semibold">{selectedProduct.title}</h2>

                {selectedProduct.properties?.color?.length > 0 && (
                  <div>
                    <p className="font-semibold mb-2 text-sm">Ranglar:</p>
                    <div className="flex gap-3 flex-wrap">
                      {selectedProduct.properties.color.map((color) => (
                        <button key={color} onClick={() => setSelectedColor(color)}
                          className={`w-8 h-8 rounded-full border-2 transition ${selectedColor === color ? "border-red-500 ring-2 ring-red-300 scale-110" : "border-gray-300 hover:border-gray-500"}`}
                          style={{ background: color }} aria-label={`Rang: ${color}`}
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
                        <button key={size} onClick={() => setSelectedSize(size)}
                          className={`px-3 py-1.5 border rounded-md transition text-sm ${selectedSize === size ? "bg-red-500 text-white border-red-500" : "border-gray-300 hover:border-red-400"}`}
                        >{size}</button>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <p className="font-semibold mb-2 text-sm">Miqdor:</p>
                  <div className="flex items-center border rounded-md w-28 overflow-hidden">
                    <button onClick={() => setQuantity((q) => Math.max(1, q - 1))} className="px-3 py-1.5 border-r hover:bg-gray-50">-</button>
                    <span className="flex-1 text-center text-sm">{quantity}</span>
                    <button onClick={() => setQuantity((q) => q + 1)} className="px-3 py-1.5 border-l hover:bg-gray-50">+</button>
                  </div>
                </div>

                <p className="font-bold text-red-500 text-lg">${selectedProduct.price}</p>

                <button onClick={handleAddToCart}
                  className="bg-red-500 hover:bg-red-600 text-white py-2 px-6 rounded-md transition font-medium"
                >Savatga qo'shish</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Hero: Category sidebar + Slider ── */}
      <section className="px-4 md:px-10 mt-5 container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-5">

          {/* Category sidebar — only desktop */}
          <aside className="hidden md:block col-span-1 border-r pr-4">
            <ul className="flex flex-col gap-3 text-sm font-medium text-gray-700">
              {categoriesLoading
                ? Array.from({ length: 6 }).map((_, i) => (
                    <li key={i} className="flex items-center gap-3 animate-pulse">
                      <span className="w-7 h-7 bg-gray-200 rounded-full shrink-0" />
                      <div className="h-3 bg-gray-200 rounded w-24" />
                    </li>
                  ))
                : categoryData?.length
                ? categoryData.map((item, i) => (
                    <li key={i}>
                      <Link
                        to={`/categorypage/${item.id}`}
                        className="flex items-center gap-2 hover:text-red-500 transition py-0.5"
                      >
                        <img src={item.image} className="w-6 h-6 object-contain" alt="" />
                        <span>{item.title || item.name}</span>
                      </Link>
                    </li>
                  ))
                : <li className="text-gray-400 text-xs">Kategoriya yo'q</li>
              }
            </ul>
          </aside>

          {/* Slider */}
          <div className="col-span-1 md:col-span-3">
            {categoriesLoading ? (
              <div className="w-full h-48 sm:h-64 md:h-80 bg-gray-200 rounded-xl animate-pulse" />
            ) : (
              <Swiper
                modules={[Autoplay, Pagination]}
                autoplay={{ delay: 3000, disableOnInteraction: false }}
                loop
                pagination={{ clickable: true }}
                className="w-full rounded-xl overflow-hidden"
              >
                {["/sliderImg.png", "/sliderImg.png", "/sliderImg.png"].map((src, i) => (
                  <SwiperSlide key={i}>
                    <img src={src} alt={`Slide ${i + 1}`} className="w-full h-48 sm:h-64 md:h-80 object-cover" />
                  </SwiperSlide>
                ))}
              </Swiper>
            )}
          </div>
        </div>
      </section>

      {/* ── Flash Sales ── */}
      <section className="px-4 md:px-10 mt-14 container mx-auto max-w-7xl">
        <div className="flex items-center gap-3">
          <div className="w-3 h-6 bg-red-500 rounded" />
          <p className="text-red-500 font-semibold text-sm">Today's</p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between mt-2 gap-4">
          <div className="flex flex-col sm:flex-row sm:items-end gap-4 sm:gap-8">
            <h1 className="text-2xl md:text-3xl font-bold">Flash Sales</h1>

            {/* Timer */}
            <div className="flex items-center gap-3">
              {timerData.map((item, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="text-center">
                    <p className="text-xs text-gray-500">{item.label}</p>
                    <p className="text-2xl md:text-3xl font-bold tracking-widest">
                      {String(item.value).padStart(2, "0")}
                    </p>
                  </div>
                  {i < timerData.length - 1 && (
                    <span className="text-red-500 text-xl font-bold pb-1">:</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button className="w-9 h-9 rounded-full border flex items-center justify-center hover:bg-gray-100 transition">
              <FiArrowLeft size={16} />
            </button>
            <button className="w-9 h-9 rounded-full border flex items-center justify-center hover:bg-gray-100 transition">
              <FiArrowRight size={16} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 md:gap-5 mt-8">
          {productData?.slice(0, visibleCount).map((item) => (
            <ProductCard key={item.id} item={item}
              setSelectedProduct={setSelectedProduct} setOpenModal={setOpenModal}
              hoveredId={hoveredId} setHoveredId={setHoveredId}
            />
          ))}
        </div>

        <div className="flex justify-center mt-8">
          {visibleCount < (productData?.length || 0) ? (
            <button onClick={() => setVisibleCount((p) => p + 8)}
              className="bg-red-500 text-white px-8 md:px-12 py-3 rounded-md hover:bg-red-600 transition text-sm font-medium"
            >Barcha mahsulotlarni ko'rsatish</button>
          ) : visibleCount > 8 ? (
            <button onClick={() => setVisibleCount(8)}
              className="bg-gray-500 text-white px-8 py-3 rounded-md hover:bg-gray-600 transition text-sm"
            >Yashirish</button>
          ) : null}
        </div>
      </section>

      {/* ── Browse By Category ── */}
      <section className="px-4 md:px-10 mt-14 container mx-auto max-w-7xl">
        <div className="flex items-center gap-3">
          <div className="w-3 h-6 bg-red-500 rounded" />
          <p className="text-red-500 font-semibold text-sm">Categories</p>
        </div>
        <h1 className="text-2xl md:text-3xl font-bold mt-1 mb-6">Browse By Category</h1>

        <div className="overflow-hidden">
          <div className="flex gap-4 marquee">
            {categoryData &&
              [...categoryData, ...categoryData, ...categoryData].map((item, i) => (
                <Link to={`/categorypage/${item.id}`} key={i}>
                  <div className="min-w-[120px] md:min-w-[150px] border rounded-xl py-6 px-4 flex flex-col items-center justify-center gap-2 cursor-pointer bg-white hover:bg-red-500 hover:text-white transition">
                    <img src={item.image} className="w-8 h-8 object-contain" alt="" />
                    <p className="text-xs font-medium text-center">{item.title}</p>
                  </div>
                </Link>
              ))}
          </div>
        </div>
        <div className="border-b mt-8" />
      </section>

      {/* ── Best Selling ── */}
      <section className="px-4 md:px-10 mt-14 container mx-auto max-w-7xl">
        <div className="flex items-center gap-3">
          <div className="w-3 h-6 bg-red-500 rounded" />
          <p className="text-red-500 font-semibold text-sm">This Month</p>
        </div>
        <div className="flex items-center justify-between mt-1 mb-6">
          <h1 className="text-2xl md:text-3xl font-bold">Best Selling Products</h1>
          <Link to="/search">
            <button className="bg-red-500 text-white px-4 md:px-8 py-2 rounded-md hover:bg-red-600 transition text-sm font-medium">
              View All
            </button>
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 md:gap-5">
          {productData?.slice(0, 4).map((item) => (
            <ProductCard key={item.id} item={item}
              setSelectedProduct={setSelectedProduct} setOpenModal={setOpenModal}
              hoveredId={hoveredId} setHoveredId={setHoveredId}
            />
          ))}
        </div>
      </section>

      {/* ── Music Banner ── */}
      <section className="px-4 md:px-10 mt-14 container mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row items-center justify-between bg-black text-white rounded-2xl px-6 md:px-16 py-10 md:py-14 gap-8">
          <div className="text-center md:text-left">
            <p className="text-green-400 font-semibold mb-2 text-sm">Categories</p>
            <h2 className="text-2xl md:text-4xl font-bold leading-snug">
              Enhance Your <br className="hidden md:block" /> Music Experience
            </h2>

            <div className="flex gap-3 md:gap-5 mt-6 justify-center md:justify-start flex-wrap">
              {[
                { num: "23", label: "Hours" },
                { num: "05", label: "Days" },
                { num: "59", label: "Minutes" },
                { num: "35", label: "Seconds" },
              ].map((t, i) => (
                <div key={i} className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-white text-black flex flex-col items-center justify-center shadow-lg">
                  <p className="text-base md:text-xl font-bold">{t.num}</p>
                  <p className="text-xs">{t.label}</p>
                </div>
              ))}
            </div>

            <button className="mt-6 bg-green-500 hover:bg-green-600 text-white px-6 md:px-8 py-3 rounded-md transition font-medium">
              Buy Now!
            </button>
          </div>

          <img
            src="/secImg.png"
            alt="Speaker"
            className="w-full max-w-xs md:max-w-sm lg:max-w-md object-contain drop-shadow-xl"
          />
        </div>
      </section>

      {/* ── Explore Our Products ── */}
      <section className="px-4 md:px-10 mt-14 container mx-auto max-w-7xl">
        <div className="flex items-center gap-3">
          <div className="w-3 h-6 bg-red-500 rounded" />
          <p className="text-red-500 font-semibold text-sm">Our Products</p>
        </div>
        <div className="flex items-center justify-between mt-1 mb-6">
          <h1 className="text-2xl md:text-3xl font-bold">Explore Our Products</h1>
          <div className="flex items-center gap-2">
            <button className="w-9 h-9 rounded-full border flex items-center justify-center hover:bg-gray-100 transition">
              <FiArrowLeft size={16} />
            </button>
            <button className="w-9 h-9 rounded-full border flex items-center justify-center hover:bg-gray-100 transition">
              <FiArrowRight size={16} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 md:gap-5">
          {productData?.slice(0, visibleCount).map((item) => (
            <ProductCard key={item.id} item={item}
              setSelectedProduct={setSelectedProduct} setOpenModal={setOpenModal}
              hoveredId={hoveredId} setHoveredId={setHoveredId}
            />
          ))}
        </div>

        <div className="flex justify-center mt-8 mb-4">
          {visibleCount < (productData?.length || 0) && (
            <button onClick={() => setVisibleCount((p) => p + 8)}
              className="bg-red-500 text-white px-8 md:px-12 py-3 rounded-md hover:bg-red-600 transition text-sm font-medium"
            >View All Products</button>
          )}
        </div>
      </section>
    </>
  );
}
