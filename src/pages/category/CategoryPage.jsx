import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getProduct, addToWishlist } from "../../services";
import { baseUrl } from "../../services/config";
import { AiOutlineHeart, AiOutlineEye } from "react-icons/ai";
import { FaHeart } from "react-icons/fa";
import { getToken } from "../../services/token";
import ProductCard from "../../components/ProductCard";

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

  const navigate = useNavigate();

  useEffect(() => {
    if (productData && Array.isArray(productData)) {
      setProducts(productData);
      setLoading(false);
      return;
    }

    setLoading(true);
    getProduct()
      .then((data) => {
        if (Array.isArray(data)) {
          setProducts(data);
        } else {
          setProducts([]);
        }
      })
      .catch(() => {
        setProducts([]);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [productData]);

  useEffect(() => {
    if (categoryData && Array.isArray(categoryData)) {
      const category = categoryData.find((cat) => String(cat.id) === id);
      if (category) {
        setCategoryName(category.title || category.name || `Category ${id}`);
      } else {
        setCategoryName(`Category ${id}`);
      }
    } else {
      setCategoryName(`Category ${id}`);
    }
  }, [categoryData, id]);

  useEffect(() => {
    const res = products.filter((item) => {
      const productCategoryId = item.category_id || item.category?.id || item.category;
      const productCategoryName =
        (item.category?.title || item.category?.name || item.category || "").toString().toLocaleLowerCase();

      return (
        String(productCategoryId) === id ||
        String(productCategoryId) === String(parseInt(id, 10)) ||
        productCategoryName === categoryName.toLocaleLowerCase()
      );
    });

    setFiltered(res);
  }, [id, products, categoryName]);

  return (
    <div className="container mx-auto px-10 mt-10">
      <h1 className="text-3xl font-bold mb-10">
        {categoryName || `Category ${id}`}
      </h1>

      <div className="grid grid-cols-4 gap-6">
        {loading
          ? Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="border border-gray-200 rounded-lg p-3 bg-white"
              >
                <div className="bg-gray-200 h-52 rounded-lg animate-pulse"></div>
                <div className="mt-3 h-4 bg-gray-200 rounded animate-pulse"></div>
                <div className="mt-1 h-4 bg-gray-200 rounded w-3/4 animate-pulse"></div>
                <div className="mt-1 h-4 bg-gray-200 rounded w-1/2 animate-pulse"></div>
              </div>
            ))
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

                <div>
                  <p className="font-semibold mb-2">Color:</p>

                  <div className="flex gap-3">
                    {(selectedProduct.colors?.length
                      ? selectedProduct.colors
                      : ["#008000", "#ff0000", "#000000"]
                    ).map((color) => (
                      <button
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={`w-7 h-7 rounded-full border-2 transition ${
                          selectedColor === color
                            ? "border-red-500 ring-2 ring-red-400"
                            : "border-gray-300 hover:border-gray-500"
                        }`}
                        style={{ background: color }}
                        aria-label={`Select color ${color}`}
                      />
                    ))}
                  </div>
                </div>

                <div>
                  <p className="font-semibold mb-2">Size:</p>

                  <div className="flex gap-3">
                    {(selectedProduct.sizes?.length
                      ? selectedProduct.sizes
                      : ["M", "L", "XL", "2XL"]
                    ).map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`px-4 py-1 border rounded-full transition ${
                          selectedSize === size
                            ? "bg-red-500 text-white border-red-500"
                            : "bg-gray-100 text-gray-700 hover:bg-red-100"
                        }`}
                        aria-pressed={selectedSize === size}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="font-semibold mb-2">Quantity:</p>

                  <div className="flex items-center border rounded-md w-30 justify-between">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-3 py-1"
                    >
                      -
                    </button>

                    <span>{quantity}</span>

                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-3 py-1"
                    >
                      +
                    </button>
                  </div>
                </div>

                <p className="font-semibold text-lg">
                  price: {selectedProduct.price}
                </p>

                <button className="bg-red-500 hover:bg-red-600 text-white py-2 px-6 rounded-md w-40">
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
