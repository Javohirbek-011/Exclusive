import { useState, useRef, useEffect } from "react";
import {
  AiOutlineHeart,
  AiOutlineUser,
  AiOutlineShoppingCart,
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
  const userRef = useRef(null);
  const searchRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (userRef.current && !userRef.current.contains(event.target)) {
        setOpenUser(false);
      }
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setOpenSearch(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    const liked = Array.isArray(productData)
      ? productData.filter((item) => item.is_liked).length
      : 0;
    setLikeCount(liked);

    const storedCart = localStorage.getItem("cartItems");
    if (storedCart) {
      try {
        const items = JSON.parse(storedCart);
        setCartCount(Array.isArray(items) ? items.length : 0);
      } catch {
        setCartCount(0);
      }
    } else {
      setCartCount(0);
    }

    const handleStorage = () => {
      const cart = localStorage.getItem("cartItems");
      if (cart) {
        try {
          const items = JSON.parse(cart);
          setCartCount(Array.isArray(items) ? items.length : 0);
        } catch {
          setCartCount(0);
        }
      } else {
        setCartCount(0);
      }
    };

    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, [productData]);

  return (
    <header className="border-b">
      <div className="bg-black text-white text-sm py-2 text-center flex px-50 justify-between items-center">
        <h5 className="relative left-55">Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!</h5>
        <span className="font-semibold cursor-pointer underline">ShopNow</span>
        <select name="Language" id="" className=" ml-10">
        <option value="English">English</option>
        <option value="English">Russian</option>
        <option value="English">Uzbek</option>
      </select>
      </div>

      

      <nav className="container mx-auto flex items-center justify-between px-10 py-5 relative max-w-350">
        <Link to={"/"}>
          <h1 className="text-2xl font-bold">Exclusive</h1>
        </Link>

        <ul className="hidden md:flex space-x-8 font-medium ml-10">
          <NavLink to={"/"}>
            <li className="cursor-pointer">Home</li>
          </NavLink>
          <NavLink to={"/contact"}>
            <li className="cursor-pointer">Contact</li>
          </NavLink>
          <NavLink to={"/about"}>
            <li className="cursor-pointer">About</li>
          </NavLink>
          <NavLink to={"/signup"}>
            <li className="cursor-pointer">Sign Up</li>
          </NavLink>
        </ul>

        <div className="flex items-center justify-center space-x-4 relative">
          <div className="hidden md:block relative w-96" ref={searchRef}>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
              }}
              onFocus={() => {
                setOpenSearch(true);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Escape') {
                  setOpenSearch(false);
                }
              }}
              placeholder="Nima qidirmoqchisiz?"
              className="w-full rounded-md bg-gray-200 px-4 py-2 text-sm text-gray-700 placeholder-gray-500 outline-none focus:bg-white focus:shadow-lg transition"
            />
            <SearchModal
              isOpen={openSearch}
              onClose={() => {
                setOpenSearch(false);
              }}
              products={productData}
              searchQuery={searchQuery}
            />
          </div>

          <Link to="/like" className="relative">
            <AiOutlineHeart size={22} className="cursor-pointer" />
            {likeCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {likeCount}
              </span>
            )}
          </Link>
          <Link to="/cart" className="relative">
            <AiOutlineShoppingCart size={22} className="cursor-pointer" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>

          <div className="relative z-50" ref={userRef}>
            {getToken() || tokenTitle ? (
              <div
                onClick={() => setOpenUser(!openUser)}
                className="w-8 h-8 rounded-full bg-red-500 text-white flex items-center justify-center cursor-pointer"
              >
                <AiOutlineUser size={18} />
              </div>
            ) : (
              " "
            )}

            {openUser && (
              <div
                className="
                  absolute right-0 mt-3 w-60 rounded-xl p-5 text-white 
                  bg-linear-to-br from-gray-800 via-gray-900 to-black 
                  shadow-xl
                "
              >
                <NavLink to={"/account"} onClick={() => setOpenUser(false)}>
                  <div className="flex items-center gap-3 py-2 cursor-pointer hover:opacity-80">
                    <MdOutlineManageAccounts size={20} />
                    <span>Manage My Account</span>
                  </div>
                </NavLink>

                <NavLink to={"/orders"} onClick={() => setOpenUser(false)}>
                  <div className="flex items-center gap-3 py-2 cursor-pointer hover:opacity-80">
                    <BsBoxSeam size={20} />
                    <span>My Order</span>
                  </div>
                </NavLink>

                <NavLink
                  to={"/cancellations"}
                  onClick={() => setOpenUser(false)}
                >
                  <div className="flex items-center gap-3 py-2 cursor-pointer hover:opacity-80">
                    <MdOutlineCancel size={20} />
                    <span>My Cancellations</span>
                  </div>
                </NavLink>

                <NavLink to={"/reviews"} onClick={() => setOpenUser(false)}>
                  <div className="flex items-center gap-3 py-2 cursor-pointer hover:opacity-80">
                    <BsStar size={20} />
                    <span>My Reviews</span>
                  </div>
                </NavLink>

                <NavLink onClick={() => setOpenUser(false)}>
                  <div className="flex items-center gap-3 py-2 cursor-pointer hover:opacity-80">
                    <FiLogOut size={20} />
                    <span
                      onClick={() => {
                        localStorage.clear();
                        setTokenTitle(null);
                      }}
                    >
                      Logout
                    </span>
                  </div>
                </NavLink>
              </div>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}
