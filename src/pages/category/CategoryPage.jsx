import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getProduct, addToCart } from "../../services";
import { baseUrl } from "../../services/config";
import { getToken } from "../../services/token";
import ProductCard from "../../components/ProductCard";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";

export default function CategoryPage({ categoryData, productData }) {
  const { id } = useParams();

  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [hoveredId, setHoveredId] = useState(null);
  const [openModal, setOpenModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [categoryName, setCategoryName] = useState("");

  useEffect(() => {
    if (productData && Array.isArray(productData)) {
      setProducts(productData);
      setLoading(false);
      return;
    }
    setLoading(true);
    getProduct()
      .then((data) => setProducts(Array.isArray(data) ? data : []))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, [productData]);

  useEffect(() => {
    if (categoryData && Array.isArray(categoryData)) {
      const cat = categoryData.find((c) => String(c.id) === id);
      setCategoryName(cat ? cat.title || cat.name || `Category ${id}` : `Category ${id}`);
    } else {
      setCategoryName(`Category ${id}`);
    }
  }, [categoryData, id]);

  useEffect(() => {
    const res = products.filter((item) => {
      const catId = item.category_id || item.category?.id || item.category;
      const catName = (item.category?.title || item.category?.name || item.category || "")
        .toString()
        .toLowerCase();
      return (
        String(catId) === id ||
        catName === categoryName.toLowerCase()
      );
    });
    setFiltered(res);
  }, [id, products, categoryName]);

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
      const existing = cartItems.find((i) => i.id === selectedProduct.id);
      if (existing) {
        existing.quantity += quantity;
        existing.properties = properties;
      } else {
        cartItems.push({ ...selectedProduct, quantity, properties });
      }
      localStorage.setItem("cartItems", JSON.stringify(cartItems));
      window.dispatchEvent(new Event("cartUpdated"));
      toast.success(`${quantity}ta mahsulot savatga qo'shildi!`);
      setOpenModal(false);
    }
  };

  const SkeletonCard = () => (
    <div className="border border-gray-200 rounded-lg p-3 bg-white">
      <div className="bg-gray-200 h-44 rounded-lg animate-pulse" />
      <div className="mt-3 h-4 bg-gray-200 rounded animate-pulse" />
      <div className="mt-2 h-4 bg-gray-200 rounded w-3/4 animate-pulse" />
      <div className="mt-2 h-4 bg-gray-200 rounded w-1/2 animate-pulse" />
    </div>
  );

  return (
    <div className="container mx-auto px-4 md:px-10 mt-8 mb-20">

      {/* Breadcrumb */}
      <p className="text-gray-500 text-sm mb-5">
        <Link to="/" className="hover:text-red-500 transition">Home</Link>
        {" "}/ <span className="text-black font-medium">{categoryName}</span>
      </p>

      {/* Section header */}
      <div className="flex items-center gap-3 mb-2">
        <div className="w-3 h-6 bg-red-500 rounded" />
        <span className="text-red-500 font-semibold text-sm">Category</span>
      </div>
      <h1 className="text-2xl md:text-3xl font-bold mb-6">{categoryName}</h1>

      {/* Products */}
      {!loading && filtered.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-gray-400 text-lg">Bu kategoriyada mahsulot topilmadi.</p>
          <Link
            to="/"
            className="mt-4 inline-block bg-red-500 text-white px-6 py-2 rounded-md hover:bg-red-600 transition"
          >
            Bosh sahifaga qaytish
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-6">
          {loading
            ? Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)
            : filtered.map((item) => (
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
      )}

      {/* Modal */}
      {openModal && selectedProduct && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl p-5 md:p-6 relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setOpenModal(false)}
              className="absolute top-3 right-3 bg-red-500 text-white w-8 h-8 rounded-md flex items-center justify-center hover:bg-red-600 transition"
            >
              ✕
            </button>

            <div className="flex flex-col sm:flex-row gap-5">
              <img
                src={`${baseUrl}${selectedProduct.pictures?.[0]?.file || selectedProduct.pictures?.[0]}`}
                className="w-full sm:w-52 h-52 object-cover rounded-xl shadow"
                alt={selectedProduct.title}
              />

              <div className="flex flex-col gap-4 flex-1">
                <h2 className="text-xl font-semibold">{selectedProduct.title}</h2>

                {/* Colors */}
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

                {/* Sizes */}
                {selectedProduct.properties?.size?.length > 0 && (
                  <div>
                    <p className="font-semibold mb-2 text-sm">O'lcham:</p>
                    <div className="flex gap-2 flex-wrap">
                      {selectedProduct.properties.size.map((size) => (
                        <button
                          key={size}
                          onClick={() => setSelectedSize(size)}
                          className={`px-3 py-1.5 border rounded-md transition text-sm ${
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

                {/* Quantity */}
                <div>
                  <p className="font-semibold mb-2 text-sm">Miqdor:</p>
                  <div className="flex items-center border rounded-md w-28 overflow-hidden">
                    <button
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="px-3 py-1.5 border-r hover:bg-gray-50"
                    >
                      -
                    </button>
                    <span className="flex-1 text-center text-sm">{quantity}</span>
                    <button
                      onClick={() => setQuantity((q) => q + 1)}
                      className="px-3 py-1.5 border-l hover:bg-gray-50"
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
    </div>
  );
}
