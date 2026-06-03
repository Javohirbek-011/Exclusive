import { useMemo } from "react";
import { useLocation, Link } from "react-router-dom";
import { baseUrl } from "../services/config";

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

export default function SearchResults({ products }) {
  const query = useQuery().get("q") || "";
  const normalized = query.trim().toLowerCase();

  const results = useMemo(() => {
    if (!normalized) return [];
    return (products || []).filter((p) =>
      String(p.title).toLowerCase().includes(normalized),
    );
  }, [normalized, products]);

  return (
    <section className="container mx-auto px-4 md:px-10 py-10 md:py-14">
      <h1 className="text-2xl font-bold mb-4">Search results</h1>
      <p className="text-gray-600 mb-8">
        Showing results for <span className="font-semibold">{query}</span>
      </p>

      {results.length === 0 ? (
        <p className="text-gray-500">No products found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {results.map((item) => (
            <Link
              key={item.id}
              to={`/product/${item.id}`}
              className="border border-gray-200 rounded-lg p-3 bg-white transition hover:shadow-md group"
            >
              <div className="relative bg-gray-100 h-52 rounded-lg flex items-center justify-center">
                <img
                  src={
                    baseUrl +
                    (item.picture || item.image || item.pictures?.[0] || "")
                  }
                  alt={item.title}
                  className="w-36 object-contain transition duration-300"
                  onError={(e) => {
                    e.currentTarget.src = "/sliderImg.png";
                  }}
                />
              </div>

              <p className="mt-3 font-semibold">{item.title}</p>

              <div className="flex items-center gap-2 mt-1">
                <p className="text-red-500 font-semibold">{item.price} so’m</p>
                <p className="text-gray-400 line-through">
                  {item.discount_price ? `${item.discount_price}` : ""}
                </p>
              </div>

              <div className="flex items-center gap-1 mt-1 text-yellow-400 text-sm">
                ⭐⭐⭐⭐⭐
                <span className="text-gray-500 ml-2">(88)</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
