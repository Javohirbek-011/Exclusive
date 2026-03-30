import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { AiFillStar, AiOutlineHeart } from "react-icons/ai";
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

    getProduct()
      .then((data) => {
        const selected = Array.isArray(data)
          ? data.find((item) => String(item.id) === String(id))
          : null;

        setAllProducts(Array.isArray(data) ? data : []);

        if (selected) {
          setProduct(selected);
          setIsLiked(selected.is_liked || false);
          setMainImg(`${baseUrl}${selected.pictures?.[0]}`);
        }
      })
      .catch((error) => {
        console.error("Failed to load product details:", error);
      });
  }, [id]);

  useEffect(() => {
    if (!product || !allProducts.length) return;

    const currentCategory =
      product.category?.id || product.category_id || product.category;

    const similar = allProducts
      .filter((p) => String(p.id) !== String(product.id))
      .filter((p) => {
        const pCategory = p.category?.id || p.category_id || p.category;
        return (
          String(pCategory) === String(currentCategory) ||
          String(p.category?.title || p.category?.name || p.category).toLowerCase() ===
            String(product.category?.title || product.category?.name || product.category).toLowerCase()
        );
      })
      .slice(0, 4);

    setSimilarProducts(similar);
  }, [product, allProducts]);

  if (!product) return <p className="p-20">Loading...</p>;

  const handleBuyNow = () => {
    // Agar color properties required bo'lsa
    if (product.properties?.color && !selectedColor) {
      toast.warning("Iltimos, rangni tanlang!");
      return;
    }
    // Agar size properties required bo'lsa
    if (product.properties?.size && !selectedSize) {
      toast.warning("Iltimos, o'lchamni tanlang!");
      return;
    }

    const cartData = {
      product_id: product.id,
      quantity: qty,
      properties: {
        ...(selectedColor && { color: selectedColor }),
        ...(selectedSize && { size: selectedSize }),
      },
    };

    // Token borsa API'ga yubor
    if (getToken()) {
      addToCart(product.id, qty, cartData.properties)
        .then((response) => {
          console.log("API response:", response);
          if (
            response.success ||
            response.message ||
            response.status === "success"
          ) {
            toast.success(`${qty}ta mahsulot savatga qo'shildi!`);
            setQty(1);
          } else {
            toast.error(
              response.error || response.message || "Xatolik yuz berdi",
            );
          }
        })
        .catch((error) => {
          console.error("API error:", error);
          toast.error("Xatolik yuz berdi");
        });
    } else {
      // Token bo'lmasa localStorage'da saql
      const cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];
      const existingItem = cartItems.find((item) => item.id === product.id);

      if (existingItem) {
        existingItem.quantity += qty;
        existingItem.properties = cartData.properties;
      } else {
        cartItems.push({
          ...product,
          quantity: qty,
          properties: cartData.properties,
        });
      }

      localStorage.setItem("cartItems", JSON.stringify(cartItems));
      toast.success(`${qty}ta mahsulot savatga qo'shildi!`);
      setQty(1);
    }
  };

  const handleWishlist = () => {
    if (!getToken()) {
      toast.warning("Ro'yxatdan o'ting va qayta urining!", {
        autoClose: 1500,
      });
      return;
    }

    if (isLiked) {
      delToWishlist(product.id).then(() => {
        setIsLiked(false);
        updateProductLike(product.id, false);
        toast.success("Mahsulot sevimlardan olib tashlandi!", {
          autoClose: 1500,
        });
      }).catch(() => {
        toast.error("Xatolik yuz berdi!", {
          autoClose: 1500,
        });
      });
    } else {
      addToWishlist(product.id).then(() => {
        setIsLiked(true);
        updateProductLike(product.id, true);
        toast.success("Mahsulot sevimlaringa qo'shildi!", {
          autoClose: 1500,
        });
      }).catch(() => {
        toast.error("Xatolik yuz berdi!", {
          autoClose: 1500,
        });
      });
    }
  };

  return (
    <section className="container mx-auto mt-10 mb-20 px-20">
      <p className="text-gray-500 text-sm mb-6">
        Account / {product.category?.title || ""} / {" "}
        <span className="text-black">{product.title}</span>
      </p>

      <div className="grid grid-cols-2 gap-10">
        <div className="flex gap-5">
          <div className="flex flex-col gap-4">
            {product.pictures.map((img, idx) => (
              <img
                key={idx}
                onClick={() => setMainImg(`${baseUrl}${img}`)}
                src={`${baseUrl}${img}`}
                className="w-24 h-24 rounded-md cursor-pointer border hover:border-red-500 transition"
              />
            ))}
          </div>

          <div className="w-full">
            <img src={mainImg} className="w-full rounded-lg" />
          </div>
        </div>

        {}
        <div>
          <h1 className="text-3xl font-semibold mb-2">{product.title}</h1>

          <div className="flex items-center gap-2 mb-3">
            <div className="flex text-yellow-400 text-lg">
              {"★".repeat(product.stars)}
            </div>
            <p className="text-gray-600 text-sm">
              ({product.review_quantity} Reviews)
            </p>
            <p className="text-green-600 text-sm ml-3">| In Stock</p>
          </div>

          <p className="text-3xl font-bold mb-4">{product.price} so’m</p>

          <p className="text-gray-600 leading-6 mb-6">{product.description}</p>

          <div className="mb-5">
            <p className="font-semibold mb-2">Ranglar:</p>
            {product.properties?.color && product.properties.color.length > 0 ? (
              <div className="flex gap-3">
                {product.properties.color.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    style={{ background: color }}
                    className={`w-8 h-8 rounded-full border-2 cursor-pointer transition ${
                      selectedColor === color
                        ? "border-red-500 ring-2 ring-red-300 scale-110"
                        : "border-gray-300 hover:border-gray-500"
                    }`}
                  />
                ))}
              </div>
            ) : (
              <div className="flex gap-3">
                {defaultColors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    style={{ background: color }}
                    className={`w-8 h-8 rounded-full border-2 cursor-pointer transition ${
                      selectedColor === color
                        ? "border-red-500 ring-2 ring-red-300 scale-110"
                        : "border-gray-300 hover:border-gray-500"
                    }`}
                  />
                ))}
              </div>
            )}
          </div>

          <div className="mb-8">
            <p className="font-semibold mb-2">O'lcham:</p>
            {product.properties?.size && product.properties.size.length > 0 ? (
              <div className="flex gap-3">
                {product.properties.size.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSelectedSize(s)}
                    className={`px-4 py-2 border rounded-md transition font-medium ${
                      selectedSize === s
                        ? "bg-red-500 text-white border-red-500"
                        : "border-gray-300 text-gray-700 hover:border-red-400 hover:bg-red-50"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            ) : (
              <div className="flex gap-3">
                {defaultSizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSelectedSize(s)}
                    className={`px-4 py-2 border rounded-md transition font-medium ${
                      selectedSize === s
                        ? "bg-red-500 text-white border-red-500"
                        : "border-gray-300 text-gray-700 hover:border-red-400 hover:bg-red-50"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex items-center gap-5 mb-10">
            <div className="flex items-center border rounded-md">
              <button
                onClick={() => setQty(qty > 1 ? qty - 1 : 1)}
                className="px-4 py-2 border-r"
              >
                –
              </button>
              <span className="px-6 py-2">{qty}</span>
              <button
                onClick={() => setQty(qty + 1)}
                className="px-4 py-2 border-l"
              >
                +
              </button>
            </div>

            <button onClick={handleBuyNow} className="bg-red-500 hover:bg-red-600 text-white px-10 py-3 rounded-md transition">
              Buy Now
            </button>

            <button onClick={handleWishlist} className={`w-10 h-10 border rounded-md flex items-center justify-center transition ${
              isLiked ? "bg-red-500 text-white border-red-500" : "hover:bg-red-100"
            }`}>
              <AiOutlineHeart size={20} />
            </button>
          </div>

          <div className="border rounded-xl p-5 space-y-5">
            <div className="flex items-start gap-4">
              <div className="text-3xl">
                <BsTruck />
              </div>
              <div>
                <p className="font-semibold">Free Delivery</p>
                <p className="text-gray-600 text-sm underline cursor-pointer">
                  Enter your postal code for Delivery Availability
                </p>
              </div>
            </div>

            <hr />

            <div className="flex items-start gap-4">
              <div className="text-3xl">
                <BsArrowRepeat />
              </div>
              <div>
                <p className="font-semibold">Return Delivery</p>
                <p className="text-gray-600 text-sm">
                  Free 30 Days Delivery Returns.{" "}
                  <span className="underline cursor-pointer">Details</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="mt-14">
        <h2 className="text-2xl font-bold mb-5">Similar products in this category</h2>

        {similarProducts.length ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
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
        ) : (
          <p className="text-gray-500">No similar products found for this category.</p>
        )}
      </section>
    </section>
  );
}
