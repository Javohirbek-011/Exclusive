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
    <div
      className="border border-gray-200 rounded-lg p-3 bg-white transition hover:shadow-md group"
      key={item.id}
    >
      <div
        className="relative bg-gray-100 h-52 rounded-lg flex items-center justify-center"
        onMouseEnter={() => setHoveredId(item.id)}
        onMouseLeave={() => setHoveredId(null)}
      >
        <div className="absolute top-3 left-3 bg-red-500 text-white text-xs px-2 py-1 rounded">
          -40%
        </div>

        <button className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow">
          {item.is_liked ? (
            <FaHeart
              color="red"
              size={18}
              onClick={() => {
                delToWishlist(item.id).then((info) => {
                  console.log(info);
                  updateProductLike(item.id, false);
                });
              }}
            />
          ) : (
            <AiOutlineHeart
              size={18}
              onClick={() => {
                if (getToken()) {
                  addToWishlist(item?.id)
                    .then(() => {
                      updateProductLike(item.id, true);
                    })
                    .catch(() => {
                      console.error("Error adding to wishlist");
                    });
                } else {
                  navigate("/signup");
                }
              }}
            />
          )}
        </button>

        <Link to={`/product/${item.id}`}>
          <button className="absolute top-12 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow">
            <AiOutlineEye size={18} />
          </button>
        </Link>

        <img
          src={`${baseUrl}${
            hoveredId === item.id
              ? item.pictures[1] || item.pictures[0]
              : item.pictures[0]
          }`}
          className="w-36 object-contain transition duration-300"
          alt=""
        />

        <button
          className="absolute bottom-0 left-0 w-full py-2 bg-black text-white text-sm opacity-0 group-hover:opacity-100 transition"
          onClick={() => {
            if (setSelectedProduct && setOpenModal) {
              productDetail(item.id).then((info) => {
                setSelectedProduct(info);
              });
              setOpenModal(true);
            } else {
              const cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];
              const existingItem = cartItems.find((cartItem) => cartItem.id === item.id);
              if (existingItem) {
                existingItem.quantity += 1;
              } else {
                cartItems.push({ ...item, quantity: 1 });
              }
              localStorage.setItem("cartItems", JSON.stringify(cartItems));
              toast.success(`Mahsulot savatga qo'shildi!`, {
                autoClose: 1500,
              });
            }
          }}
        >
          Add To Cart
        </button>
      </div>

      <p className="mt-3 font-semibold">{item.title}</p>

      <div className="flex items-center gap-2 mt-1">
        <p className="text-red-500 font-semibold">${item.price}</p>

        <p className="text-gray-400 line-through">${item.discount_price}</p>
      </div>

      <div className="flex items-center gap-1 mt-1 text-yellow-400 text-sm">
        <FaStar size={14} />
        <FaStar size={14} />
        <FaStar size={14} />
        <FaStar size={14} />
        <FaStar size={14} />
        <span className="text-gray-500 ml-2">(88)</span>
      </div>
    </div>
  );
}
