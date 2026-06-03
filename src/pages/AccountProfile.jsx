import { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { userDetail, userUpdate } from "../services";
import { getToken } from "../services/token";
import { toast } from "react-toastify";

export default function AccountProfile() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!getToken()) {
      navigate("/login");
      return;
    }
    loadUserData();
  }, []);

  const loadUserData = () => {
    userDetail().then((data) => {
      if (!data) return;
      setFirstName(data.first_name || data.firstName || "");
      setLastName(data.last_name || data.lastName || "");
      setEmail(data.email || data.email_or_phone || "");
      setPhone(data.phone || data.phone_number || "");
      setAddress(data.address || "");
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage({ type: "", text: "" });

    if (newPassword && newPassword !== confirmPassword) {
      setMessage({ type: "error", text: "Yangi parol va tasdiqlash paroli mos kelmadi!" });
      return;
    }

    if (newPassword && newPassword.length < 6) {
      setMessage({ type: "error", text: "Yangi parol kamida 6 ta belgidan iborat bo'lishi kerak!" });
      return;
    }

    setLoading(true);

    const passwordToSend = newPassword && newPassword === confirmPassword ? newPassword : undefined;

    userUpdate(email, firstName, lastName, address, phone, passwordToSend)
      .then((info) => {
        // 200 yoki muvaffaqiyatli javob
        const isSuccess =
          info?.success ||
          info?.first_name ||
          info?.email ||
          info?.message?.toLowerCase().includes("success") ||
          (info && !info.error && !info.detail && !info._status) ||
          (info._status && info._status === 200);

        if (isSuccess) {
          setMessage({ type: "success", text: "Profil muvaffaqiyatli yangilandi!" });
          toast.success("Profil yangilandi!");
          setCurrentPassword("");
          setNewPassword("");
          setConfirmPassword("");
          loadUserData();
        } else {
          const errMsg =
            info?.detail ||
            info?.error ||
            info?.message ||
            info?.non_field_errors?.[0] ||
            "Profilni yangilashda xatolik yuz berdi";
          setMessage({ type: "error", text: errMsg });
        }
      })
      .catch(() => {
        setMessage({ type: "error", text: "Tarmoq xatosi. Qayta urining." });
      })
      .finally(() => setLoading(false));
  };

  return (
    <section className="container mx-auto mt-6 mb-20 px-4 md:px-10 lg:px-20">
      {/* Breadcrumb */}
      <p className="text-gray-500 text-sm mb-6">
        Home / <span className="text-black font-medium">My Account</span>
      </p>

      <p className="text-right text-sm mb-5">
        Xush kelibsiz!{" "}
        <span className="text-red-500 font-semibold">{firstName || "User"}</span>
      </p>

      <div className="flex flex-col md:grid md:grid-cols-4 gap-8">
        {/* Sidebar */}
        <div className="md:col-span-1">
          {/* Mobile toggle */}
          <button
            className="md:hidden flex items-center gap-2 text-sm font-semibold mb-3 text-gray-700"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span>☰</span> Menyu
          </button>

          <div className={`${mobileMenuOpen ? "block" : "hidden"} md:block`}>
            <h3 className="font-semibold text-gray-700 mb-2 text-sm">Hisobni boshqarish</h3>
            <ul className="mb-5 ml-3 space-y-2 text-sm">
              <li className="text-red-500 font-medium cursor-pointer">Mening profilim</li>
              <NavLink to="/account/address">
                <li className="cursor-pointer hover:text-red-500 transition py-0.5">Manzil kitobi</li>
              </NavLink>
              <NavLink to="/account/payment">
                <li className="cursor-pointer hover:text-red-500 transition py-0.5">To'lov usullari</li>
              </NavLink>
            </ul>

            <h3 className="font-semibold text-gray-700 mb-2 text-sm">Buyurtmalarim</h3>
            <ul className="mb-5 ml-3 space-y-2 text-sm">
              <NavLink to="/account/returns">
                <li className="cursor-pointer hover:text-red-500 transition py-0.5">Qaytarishlar</li>
              </NavLink>
              <NavLink to="/account/cancellations">
                <li className="cursor-pointer hover:text-red-500 transition py-0.5">Bekor qilishlar</li>
              </NavLink>
            </ul>

            <h3 className="font-semibold text-gray-700 mb-2 text-sm">Sevimlilari</h3>
            <ul className="ml-3 text-sm">
              <NavLink to="/like">
                <li className="cursor-pointer hover:text-red-500 transition py-0.5">Wishlist</li>
              </NavLink>
            </ul>
          </div>
        </div>

        {/* Form */}
        <div className="md:col-span-3 border rounded-xl p-5 md:p-8 shadow-sm">
          <h2 className="text-lg md:text-xl font-semibold mb-5 text-red-500">Profilni tahrirlash</h2>

          <form onSubmit={handleSubmit}>
            {/* Message */}
            {message.text && (
              <div
                className={`mb-5 p-3 rounded-md text-sm font-medium ${
                  message.type === "success"
                    ? "bg-green-50 text-green-700 border border-green-300"
                    : "bg-red-50 text-red-700 border border-red-300"
                }`}
              >
                {message.text}
              </div>
            )}

            {/* Name fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
              <div>
                <label className="text-xs text-gray-500 mb-1 block">Ism</label>
                <input
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="bg-gray-100 px-4 py-3 rounded-md w-full outline-none text-sm focus:ring-2 focus:ring-red-300 transition"
                  placeholder="Ism"
                />
              </div>
              <div>
                <label className="text-xs text-gray-500 mb-1 block">Familiya</label>
                <input
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className="bg-gray-100 px-4 py-3 rounded-md w-full outline-none text-sm focus:ring-2 focus:ring-red-300 transition"
                  placeholder="Familiya"
                />
              </div>
            </div>

            {/* Email & Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
              <div>
                <label className="text-xs text-gray-500 mb-1 block">Email</label>
                <input
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-gray-100 px-4 py-3 rounded-md w-full outline-none text-sm focus:ring-2 focus:ring-red-300 transition"
                  placeholder="email@example.com"
                />
              </div>
              <div>
                <label className="text-xs text-gray-500 mb-1 block">Telefon</label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="bg-gray-100 px-4 py-3 rounded-md w-full outline-none text-sm focus:ring-2 focus:ring-red-300 transition"
                  placeholder="+998 90 123 45 67"
                />
              </div>
            </div>

            {/* Address */}
            <div className="mb-6">
              <label className="text-xs text-gray-500 mb-1 block">Manzil</label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="bg-gray-100 px-4 py-3 rounded-md w-full outline-none text-sm focus:ring-2 focus:ring-red-300 transition"
                placeholder="Shahar, ko'cha, uy"
              />
            </div>

            {/* Password */}
            <h3 className="text-sm font-semibold mb-3 text-gray-700">Parolni o'zgartirish</h3>
            <div className="space-y-3 mb-6">
              <input
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                type="password"
                placeholder="Joriy parol"
                className="bg-gray-100 px-4 py-3 rounded-md w-full outline-none text-sm focus:ring-2 focus:ring-red-300 transition"
              />
              <input
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                type="password"
                placeholder="Yangi parol"
                className="bg-gray-100 px-4 py-3 rounded-md w-full outline-none text-sm focus:ring-2 focus:ring-red-300 transition"
              />
              <input
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                type="password"
                placeholder="Yangi parolni tasdiqlash"
                className="bg-gray-100 px-4 py-3 rounded-md w-full outline-none text-sm focus:ring-2 focus:ring-red-300 transition"
              />
            </div>

            {/* Buttons */}
            <div className="flex items-center justify-end gap-4 flex-wrap">
              <button
                type="button"
                onClick={() => {
                  setCurrentPassword("");
                  setNewPassword("");
                  setConfirmPassword("");
                  setMessage({ type: "", text: "" });
                  loadUserData();
                }}
                className="text-gray-600 text-sm hover:underline"
              >
                Bekor qilish
              </button>

              <button
                type="submit"
                disabled={loading}
                className={`${
                  loading ? "bg-red-300 cursor-not-allowed" : "bg-red-500 hover:bg-red-600"
                } text-white px-8 py-3 rounded-md text-sm transition font-medium`}
              >
                {loading ? "Saqlanmoqda..." : "Saqlash"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
