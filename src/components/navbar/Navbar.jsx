import { useState, useRef, useEffect } from "react";
import {
  AiOutlineHeart,
  AiOutlineUser,
  AiOutlineShoppingCart,
  AiOutlineMenu,
  AiOutlineClose,
} from "react-icons/ai";
import { MdOutlineManageAccounts, MdOutlineCancel } from "react-icons/md";
import { BsBoxSeam, BsStar } from "react-icons/bs";
import { FiLogOut } from "react-icons/fi";
import { Link, NavLink } from "react-router-dom";
import { getToken } from "../../services/token";
import SearchModal from "../SearchModal";

export default function Navbar({ tokenTitle, setTokenTitle, productData }) {
  const [openUser, setOpenUser] = useState(false);
  const [openSearch, setOpenSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [cartCount, setCartCount] = useState(0);
  const [likeCount, setLikeCount] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const userRef = useRef(null);
  const searchRef = useRef(null);

  // Click outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (userRef.current && !userRef.current.contains(event.target)) setOpenUser(false);
      if (searchRef.current && !searchRef.current.contains(event.target)) setOpenSearch(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Cart count hisoblash
  const updateCartCount = () => {
    const stored = localStorage.getItem("cartItems");
    if (stored) {
      try {
        const items = JSON.parse(stored);
        setCartCount(Array.isArray(items) ? items.length : 0);
      } catch {
        setCartCount(0);
      }
    } else {
      setCartCount(0);
    }
  };

  useEffect(() => {
    const liked = Array.isArray(productData)
      ? productData.filter((item) => item.is_liked).length
      : 0;
    setLikeCount(liked);
    updateCartCount();

    window.addEventListener("storage", updateCartCount);
    // Custom event ham tinglash (same-tab updates uchun)
    window.addEventListener("cartUpdated", updateCartCount);
    return () => {
      window.removeEventListener("storage", updateCartCount);
      window.removeEventListener("cartUpdated", updateCartCount);
    };
  }, [productData]);

  const handleLogout = () => {
    localStorage.removeItem("shopToken");
    localStorage.removeItem("shopRefreshToken");
    setTokenTitle(null);
    setOpenUser(false);
    setMobileMenuOpen(false);
  };

  return (
    <header className="border-b sticky top-0 z-40 bg-white">
      {/* Top banner */}
      <div className="bg-black text-white text-xs md:text-sm py-2 text-center flex items-center justify-between px-4 md:px-10">
        <span className="hidden md:block flex-1" />
        <p className="flex-1 text-center">
          Summer Sale For All Swim Suits &amp; Free Express Delivery — OFF 50%!{" "}
          <span className="font-semibold underline cursor-pointer ml-1">ShopNow</span>
        </p>
        <div className="flex-1 flex justify-end">
          <select className="bg-transparent text-white text-xs border-none outline-none cursor-pointer">
            <option className="bg-black text-white">English</option>
            <option className="bg-black text-white">Russian</option>
            <option className="bg-black text-white">Uzbek</option>
          </select>
        </div>
      </div>

      {/* Main nav */}
      <nav className="container mx-auto flex items-center justify-between px-4 md:px-10 py-4 max-w-7xl">
        {/* Logo */}
        <Link to="/" className="shrink-0">
          <h1 className="text-xl md:text-2xl font-bold">Exclusive</h1>
        </Link>

        {/* Desktop menu */}
        <ul className="hidden md:flex items-center space-x-6 font-medium text-sm">
          {[
            { to: "/", label: "Home" },
            { to: "/contact", label: "Contact" },
            { to: "/about", label: "About" },
            { to: "/signup", label: "Sign Up" },
          ].map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                isActive ? "text-red-500 border-b-2 border-red-500 pb-0.5" : "hover:text-red-500 transition"
              }
            >
              <li className="cursor-pointer">{label}</li>
            </NavLink>
          ))}
        </ul>

        {/* Right icons */}
        <div className="flex items-center gap-3 md:gap-4">
          {/* Desktop search */}
          <div className="hidden md:block relative w-56 lg:w-72" ref={searchRef}>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setOpenSearch(true)}
              onKeyDown={(e) => e.key === "Escape" && setOpenSearch(false)}
              placeholder="Nima qidirmoqchisiz?"
              className="w-full rounded-md bg-gray-100 px-4 py-2 text-sm text-gray-700 placeholder-gray-400 outline-none focus:bg-white focus:shadow-md transition"
            />
            <SearchModal
              isOpen={openSearch}
              onClose={() => setOpenSearch(false)}
              products={productData}
              searchQuery={searchQuery}
            />
          </div>

          {/* Wishlist */}
          <Link to="/like" className="relative">
            <AiOutlineHeart size={22} className="cursor-pointer hover:text-red-500 transition" />
            {likeCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
                {likeCount}
              </span>
            )}
          </Link>

          {/* Cart */}
          <Link to="/cart" className="relative">
            <AiOutlineShoppingCart size={22} className="cursor-pointer hover:text-red-500 transition" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>

          {/* User dropdown */}
          <div className="relative z-50" ref={userRef}>
            {(getToken() || tokenTitle) ? (
              <button
                onClick={() => setOpenUser(!openUser)}
                className="w-8 h-8 rounded-full bg-red-500 text-white flex items-center justify-center hover:bg-red-600 transition"
                aria-label="User menu"
              >
                <AiOutlineUser size={17} />
              </button>
            ) : (
              <Link to="/login">
                <button className="hidden md:flex items-center gap-1 text-sm font-medium hover:text-red-500 transition">
                  <AiOutlineUser size={20} />
                </button>
              </Link>
            )}

            {openUser && (
              <div className="absolute right-0 mt-3 w-56 rounded-xl p-4 text-white bg-gradient-to-br from-gray-800 via-gray-900 to-black shadow-2xl">
                <NavLink to="/account" onClick={() => setOpenUser(false)}>
                  <div className="flex items-center gap-3 py-2 cursor-pointer hover:opacity-80 text-sm">
                    <MdOutlineManageAccounts size={18} />
                    <span>Manage My Account</span>
                  </div>
                </NavLink>
                <NavLink to="/orders" onClick={() => setOpenUser(false)}>
                  <div className="flex items-center gap-3 py-2 cursor-pointer hover:opacity-80 text-sm">
                    <BsBoxSeam size={18} />
                    <span>My Orders</span>
                  </div>
                </NavLink>
                <NavLink to="/cancellations" onClick={() => setOpenUser(false)}>
                  <div className="flex items-center gap-3 py-2 cursor-pointer hover:opacity-80 text-sm">
                    <MdOutlineCancel size={18} />
                    <span>My Cancellations</span>
                  </div>
                </NavLink>
                <NavLink to="/reviews" onClick={() => setOpenUser(false)}>
                  <div className="flex items-center gap-3 py-2 cursor-pointer hover:opacity-80 text-sm">
                    <BsStar size={18} />
                    <span>My Reviews</span>
                  </div>
                </NavLink>
                <div
                  onClick={handleLogout}
                  className="flex items-center gap-3 py-2 cursor-pointer hover:opacity-80 text-sm border-t border-gray-600 mt-1 pt-3"
                >
                  <FiLogOut size={18} />
                  <span>Chiqish</span>
                </div>
              </div>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-gray-700"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menu"
          >
            {mobileMenuOpen ? <AiOutlineClose size={24} /> : <AiOutlineMenu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t px-4 py-4 flex flex-col gap-4 shadow-lg">
          {/* Mobile search */}
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Qidirish..."
            className="w-full rounded-md bg-gray-100 px-4 py-2 text-sm outline-none"
          />

          {[
            { to: "/", label: "Home" },
            { to: "/contact", label: "Contact" },
            { to: "/about", label: "About" },
            { to: "/signup", label: "Sign Up" },
          ].map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `text-sm font-medium py-1 border-b border-gray-100 ${isActive ? "text-red-500" : "text-gray-700"}`
              }
            >
              {label}
            </NavLink>
          ))}

          {!(getToken() || tokenTitle) && (
            <Link
              to="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium text-red-500"
            >
              Kirish
            </Link>
          )}

          {(getToken() || tokenTitle) && (
            <button
              onClick={handleLogout}
              className="text-sm font-medium text-left text-red-500 flex items-center gap-2"
            >
              <FiLogOut size={16} /> Chiqish
            </button>
          )}
        </div>
      )}
    </header>
  );
}
