import { Link, useNavigate } from "react-router-dom";
import { AiOutlineHeart, AiOutlineEye } from "react-icons/ai";
import { FaHeart, FaStar } from "react-icons/fa";
import { addToWishlist, delToWishlist, productDetail } from "../services";
import { getToken } from "../services/token";
import { baseUrl } from "../services/config";
import { useProductContext } from "../context/ProductContext";
import { toast } from "react-toastify";

export default function ProductCard({
  item,
  setSelectedProduct,
  setOpenModal,
  hoveredId,
  setHoveredId,
}) {
  const { updateProductLike } = useProductContext();
  const navigate = useNavigate();

  return (
    <div className="border border-gray-200 rounded-lg p-2 md:p-3 bg-white transition hover:shadow-md group">

      {/* Image area */}
      <div
        className="relative bg-gray-100 h-36 sm:h-44 md:h-52 rounded-lg flex items-center justify-center overflow-hidden"
        onMouseEnter={() => setHoveredId && setHoveredId(item.id)}
        onMouseLeave={() => setHoveredId && setHoveredId(null)}
      >
        {/* Discount badge */}
        <span className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-0.5 rounded z-10">
          -40%
        </span>

        {/* Wishlist button */}
        <button
          className="absolute top-2 right-2 w-7 h-7 bg-white rounded-full flex items-center justify-center shadow z-10 hover:scale-110 transition"
          onClick={(e) => {
            e.preventDefault();
            if (item.is_liked) {
              delToWishlist(item.id).then(() => updateProductLike(item.id, false));
            } else {
              if (getToken()) {
                addToWishlist(item.id).then(() => updateProductLike(item.id, true));
              } else {
                navigate("/signup");
              }
            }
          }}
          aria-label={item.is_liked ? "Sevimlilardan olib tashlash" : "Sevimlilarga qo'shish"}
        >
          {item.is_liked
            ? <FaHeart color="red" size={15} />
            : <AiOutlineHeart size={15} />
          }
        </button>

        {/* Eye / detail button */}
        <Link to={`/product/${item.id}`} className="absolute top-10 right-2 z-10">
          <button
            className="w-7 h-7 bg-white rounded-full flex items-center justify-center shadow hover:scale-110 transition"
            aria-label="Ko'rish"
          >
            <AiOutlineEye size={15} />
          </button>
        </Link>

        {/* Product image */}
        <img
          src={`${baseUrl}${
            hoveredId === item.id
              ? item.pictures?.[1] || item.pictures?.[0]
              : item.pictures?.[0]
          }`}
          className="w-24 sm:w-28 md:w-32 object-contain transition duration-300"
          alt={item.title}
          onError={(e) => { e.currentTarget.style.display = "none"; }}
        />

        {/* Add to cart overlay */}
        <button
          className="absolute bottom-0 left-0 w-full py-2 bg-black text-white text-xs sm:text-sm opacity-0 group-hover:opacity-100 transition font-medium"
          onClick={(e) => {
            e.preventDefault();
            if (setSelectedProduct && setOpenModal) {
              productDetail(item.id).then((info) => setSelectedProduct(info));
              setOpenModal(true);
            } else {
              const cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];
              const existing = cartItems.find((c) => c.id === item.id);
              if (existing) existing.quantity += 1;
              else cartItems.push({ ...item, quantity: 1 });
              localStorage.setItem("cartItems", JSON.stringify(cartItems));
              window.dispatchEvent(new Event("cartUpdated"));
              toast.success("Mahsulot savatga qo'shildi!", { autoClose: 1500 });
            }
          }}
        >
          Add To Cart
        </button>
      </div>

      {/* Info */}
      <p className="mt-2 text-sm font-semibold line-clamp-2 leading-snug">{item.title}</p>

      <div className="flex items-center gap-2 mt-1">
        <p className="text-red-500 font-bold text-sm">${item.price}</p>
        {item.discount_price && (
          <p className="text-gray-400 line-through text-xs">${item.discount_price}</p>
        )}
      </div>

      <div className="flex items-center gap-0.5 mt-1 text-yellow-400">
        {[...Array(5)].map((_, i) => <FaStar key={i} size={12} />)}
        <span className="text-gray-400 text-xs ml-1">(88)</span>
      </div>
    </div>
  );
}
