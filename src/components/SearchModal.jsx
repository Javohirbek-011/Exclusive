import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { baseUrl } from "../services/config";

export default function SearchModal({ isOpen, onClose, products, searchQuery = "" }) {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const effectiveQuery = searchQuery || query;

  const filtered = useMemo(() => {
    if (!effectiveQuery?.trim()) return products || [];
    const q = effectiveQuery.trim().toLowerCase();
    return (products || []).filter((p) =>
      String(p.title).toLowerCase().includes(q),
    );
  }, [products, effectiveQuery]);

  useEffect(() => {
    if (!isOpen) return;
    setQuery("");
  }, [isOpen]);

  const handleSelect = (id) => {
    onClose();
    navigate(`/product/${id}`);
  };

  const handleSearch = (e) => {
    if (e.key !== "Enter") return;
    e.preventDefault();

    const q = effectiveQuery.trim();
    if (!q) return;

    onClose();
    navigate(`/search?q=${encodeURIComponent(q)}`);
  };

  if (!isOpen) return null;

  const displayedProducts = filtered.slice(0, 25);

  return (
    <div className="absolute top-full left-0 right-0 z-50 mt-1">
      <div className="w-full">
        {displayedProducts.length > 0 && (
          <div className="bg-white rounded-md shadow-lg border border-gray-200 overflow-hidden">
            <div className="px-4 py-2 bg-linear-to-r from-purple-50 to-red-50 border-b border-gray-100">
              <p className="text-xs font-semibold text-gray-600">
                {displayedProducts.length} ta natija
              </p>
            </div>

            <div className="max-h-64 overflow-y-auto">
              <ul className="divide-y divide-gray-100">
                {displayedProducts.map((product) => (
                  <li
                    key={product.id}
                    onClick={() => handleSelect(product.id)}
                    className="flex items-center gap-3 p-3 hover:bg-red-50 transition cursor-pointer group"
                  >
                    <img
                      src={
                        baseUrl +
                        (product.picture ||
                          product.image ||
                          product.pictures?.[0])
                      }
                      alt={product.title}
                      className="w-12 h-12 object-cover rounded shrink-0"
                      onError={(e) => {
                        e.currentTarget.src = "/sliderImg.png";
                      }}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-gray-800 truncate group-hover:text-red-600 transition">
                        {product.title}
                      </p>
                      <p className="text-xs text-red-600 font-bold mt-0.5">
                        {product.price} so'm
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {filtered.length > 0 && (
              <div className="px-4 py-2 border-t border-gray-100 bg-gray-50 text-center">
                <button
                  onClick={() => {
                    if (effectiveQuery.trim()) {
                      navigate(`/search?q=${encodeURIComponent(effectiveQuery.trim())}`);
                      onClose();
                    }
                  }}
                  className="text-xs text-red-600 font-semibold hover:text-red-700 transition"
                >
                  Hammasini ko'rish →
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
