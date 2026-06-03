import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { AiOutlineHeart } from "react-icons/ai";
import { FaStar } from "react-icons/fa";
import { BsTruck, BsArrowRepeat } from "react-icons/bs";
import { baseUrl } from "../../services/config";
import { getProduct, addToWishlist, delToWishlist, addToCart } from "../../services";
import { getToken } from "../../services/token";
import ProductCard from "../../components/ProductCard";
import { useProductContext } from "../../context/ProductContext";
import { toast } from "react-toastify";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [mainImg, setMainImg] = useState("");
  const [qty, setQty] = useState(1);
  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);
  const [openModal, setOpenModal] = useState(false);
  const [hoveredId, setHoveredId] = useState(null);
  const [allProducts, setAllProducts] = useState([]);
  const [similarProducts, setSimilarProducts] = useState([]);
  const [isLiked, setIsLiked] = useState(false);
  const { updateProductLike } = useProductContext();

  const defaultColors = ["#008000", "#ff0000", "#000000"];
  const defaultSizes = ["M", "L", "XL", "2XL"];

  useEffect(() => {
    if (!id) return;
    getProduct().then((data) => {
      const selected = Array.isArray(data)
        ? data.find((item) => String(item.id) === String(id))
        : null;
      setAllProducts(Array.isArray(data) ? data : []);
      if (selected) {
        setProduct(selected);
        setIsLiked(selected.is_liked || false);
        setMainImg(`${baseUrl}${selected.pictures?.[0]}`);
      }
    });
  }, [id]);

  useEffect(() => {
    if (!product || !allProducts.length) return;
    const currentCategory = product.category?.id || product.category_id || product.category;
    const similar = allProducts
      .filter((p) => String(p.id) !== String(product.id))
      .filter((p) => {
        const pCategory = p.category?.id || p.category_id || p.category;
        return String(pCategory) === String(currentCategory);
      })
      .slice(0, 4);
    setSimilarProducts(similar);
  }, [product, allProducts]);

  if (!product)
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-10 h-10 border-4 border-red-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );

  const handleBuyNow = () => {
    if (product.properties?.color?.length && !selectedColor) {
      toast.warning("Iltimos, rangni tanlang!");
      return;
    }
    if (product.properties?.size?.length && !selectedSize) {
      toast.warning("Iltimos, o'lchamni tanlang!");
      return;
    }

    const properties = {
      ...(selectedColor && { color: selectedColor }),
      ...(selectedSize && { size: selectedSize }),
    };

    if (getToken()) {
      addToCart(product.id, qty, properties)
        .then(() => {
          toast.success(`${qty}ta mahsulot savatga qo'shildi!`);
          setQty(1);
        })
        .catch(() => toast.error("Xatolik yuz berdi"));
    } else {
      const cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];
      const existing = cartItems.find((item) => item.id === product.id);
      if (existing) {
        existing.quantity += qty;
        existing.properties = properties;
      } else {
        cartItems.push({ ...product, quantity: qty, properties });
      }
      localStorage.setItem("cartItems", JSON.stringify(cartItems));
      window.dispatchEvent(new Event("cartUpdated"));
      toast.success(`${qty}ta mahsulot savatga qo'shildi!`);
      setQty(1);
    }
  };

  const handleWishlist = () => {
    if (!getToken()) {
      toast.warning("Ro'yxatdan o'ting va qayta urining!", { autoClose: 1500 });
      return;
    }
    if (isLiked) {
      delToWishlist(product.id).then(() => {
        setIsLiked(false);
        updateProductLike(product.id, false);
      });
    } else {
      addToWishlist(product.id).then(() => {
        setIsLiked(true);
        updateProductLike(product.id, true);
      });
    }
  };

  const colors = product.properties?.color?.length ? product.properties.color : defaultColors;
  const sizes = product.properties?.size?.length ? product.properties.size : defaultSizes;

  return (
    <section className="container mx-auto mt-8 mb-20 px-4 md:px-10 lg:px-20">
      {/* Breadcrumb */}
      <p className="text-gray-500 text-sm mb-6">
        Home / {product.category?.title || ""} /{" "}
        <span className="text-black font-medium">{product.title}</span>
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
        {/* Images */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex sm:flex-col gap-2 order-2 sm:order-1 overflow-x-auto sm:overflow-visible">
            {product.pictures.map((img, idx) => (
              <img
                key={idx}
                onClick={() => setMainImg(`${baseUrl}${img}`)}
                src={`${baseUrl}${img}`}
                className="w-16 h-16 sm:w-20 sm:h-20 shrink-0 rounded-md cursor-pointer border-2 hover:border-red-500 transition object-cover"
                alt={`Thumbnail ${idx}`}
              />
            ))}
          </div>
          <div className="flex-1 order-1 sm:order-2">
            <img
              src={mainImg}
              className="w-full rounded-lg object-cover max-h-96"
              alt={product.title}
            />
          </div>
        </div>

        {/* Info */}
        <div>
          <h1 className="text-2xl md:text-3xl font-semibold mb-2">{product.title}</h1>

          <div className="flex items-center gap-2 mb-3 flex-wrap">
            <div className="flex text-yellow-400 gap-0.5">
              {[...Array(product.stars || 5)].map((_, i) => (
                <FaStar key={i} size={15} />
              ))}
            </div>
            <p className="text-gray-500 text-sm">({product.review_quantity || 0} Sharhlar)</p>
            <span className="text-green-600 text-sm font-medium">| Mavjud</span>
          </div>

          <p className="text-2xl font-bold mb-4 text-red-500">${product.price}</p>
          <p className="text-gray-600 leading-relaxed mb-5 text-sm">{product.description}</p>

          {/* Colors */}
          <div className="mb-4">
            <p className="font-semibold mb-2 text-sm">Ranglar:</p>
            <div className="flex gap-3 flex-wrap">
              {colors.map((color) => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  style={{ background: color }}
                  className={`w-8 h-8 rounded-full border-2 cursor-pointer transition ${
                    selectedColor === color
                      ? "border-red-500 ring-2 ring-red-300 scale-110"
                      : "border-gray-300 hover:border-gray-500"
                  }`}
                  aria-label={`Rang: ${color}`}
                />
              ))}
            </div>
          </div>

          {/* Sizes */}
          <div className="mb-6">
            <p className="font-semibold mb-2 text-sm">O'lchamlar:</p>
            <div className="flex gap-2 flex-wrap">
              {sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSelectedSize(s)}
                  className={`px-3 py-2 border rounded-md transition font-medium text-sm ${
                    selectedSize === s
                      ? "bg-red-500 text-white border-red-500"
                      : "border-gray-300 text-gray-700 hover:border-red-400 hover:bg-red-50"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity + Actions */}
          <div className="flex items-center gap-3 mb-8 flex-wrap">
            <div className="flex items-center border rounded-md overflow-hidden">
              <button
                onClick={() => setQty(qty > 1 ? qty - 1 : 1)}
                className="px-3 py-2 border-r hover:bg-gray-50 transition"
              >
                –
              </button>
              <span className="px-5 py-2 min-w-10 text-center font-medium">{qty}</span>
              <button
                onClick={() => setQty(qty + 1)}
                className="px-3 py-2 border-l hover:bg-gray-50 transition"
              >
                +
              </button>
            </div>

            <button
              onClick={handleBuyNow}
              className="bg-red-500 hover:bg-red-600 text-white px-6 md:px-10 py-3 rounded-md transition font-medium"
            >
              Savatga qo'shish
            </button>

            <button
              onClick={handleWishlist}
              className={`w-10 h-10 border-2 rounded-md flex items-center justify-center transition ${
                isLiked
                  ? "bg-red-500 text-white border-red-500"
                  : "border-gray-300 hover:border-red-400 hover:bg-red-50"
              }`}
              aria-label="Sevimlilarga"
            >
              <AiOutlineHeart size={20} />
            </button>
          </div>

          {/* Delivery */}
          <div className="border rounded-xl divide-y overflow-hidden">
            <div className="flex items-start gap-3 p-4">
              <BsTruck size={22} className="mt-0.5 shrink-0 text-gray-700" />
              <div>
                <p className="font-semibold text-sm">Bepul yetkazib berish</p>
                <p className="text-gray-500 text-xs mt-0.5 underline cursor-pointer">
                  Mavjudligini tekshirish uchun pochta kodingizni kiriting
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4">
              <BsArrowRepeat size={22} className="mt-0.5 shrink-0 text-gray-700" />
              <div>
                <p className="font-semibold text-sm">30 kunlik qaytarish</p>
                <p className="text-gray-500 text-xs mt-0.5">
                  Bepul qaytarish.{" "}
                  <span className="underline cursor-pointer">Batafsil</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Similar products */}
      {similarProducts.length > 0 && (
        <section className="mt-12">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-3 h-6 bg-red-500 rounded" />
            <h2 className="text-xl font-bold">O'xshash mahsulotlar</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {similarProducts.map((item) => (
              <ProductCard
                key={item.id}
                item={item}
                setOpenModal={setOpenModal}
                hoveredId={hoveredId}
                setHoveredId={setHoveredId}
              />
            ))}
          </div>
        </section>
      )}
    </section>
  );
}
