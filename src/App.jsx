import { BrowserRouter, Route, Routes, useParams } from "react-router-dom";
import Home from "./pages/home/Home";
import Navbar from "./components/navbar/Navbar";
import Footer from "./components/footer/Footer";
import SignUp from "./pages/signup/SignUp";
import Login from "./Login";
import About from "./pages/about/About";
import Contact from "./pages/contact/Contact";
import NotFound from "./pages/NotFound";
import ProductDetails from "./pages/ProductDetails/ProductDetails";
import AccountProfile from "./pages/AccountProfile";
import { useEffect, useState } from "react";
import { getCategory, getProduct } from "./services";
import Like from "./pages/wishlist/Like";
import SearchResults from "./pages/SearchResults";
import CategoryPage from "./pages/category/CategoryPage";
import Cart from "./pages/Cart";
import { ProductProvider, useProductContext } from "./context/ProductContext";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
function AppContent() {
  const { categoryData, productData } = useProductContext();
  const [tokenTitle, setTokenTitle] = useState(
    localStorage.getItem("shopToken")
      ? localStorage.getItem("shopToken")
      : null,
  );

  return (
    <div className="font-sans">
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={true}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
      <BrowserRouter>
        <Navbar
          tokenTitle={tokenTitle}
          setTokenTitle={setTokenTitle}
          productData={productData}
        />
        <Routes>
          <Route
            path="/"
            element={
              <Home categoryData={categoryData} productData={productData} />
            }
          />
          <Route path="/signup" element={<SignUp />} />
          <Route
            path="/login"
            element={<Login setTokenTitle={setTokenTitle} />}
          />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route
            path="/search"
            element={<SearchResults products={productData} />}
          />
          <Route path="/account" element={<AccountProfile />} />
          <Route path="/like" element={<Like productData={productData} />} />
          <Route path="/cart" element={<Cart />} />
          <Route
            path="/categorypage/:id"
            element={
              <CategoryPage
                categoryData={categoryData}
                productData={productData}
              />
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default function App() {
  return (
    <ProductProvider>
      <AppContent />
    </ProductProvider>
  );
}
