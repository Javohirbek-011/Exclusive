import { useState } from "react";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { loginFunction } from "./services";
import { useNavigate, Link } from "react-router-dom";
import { setToken, setRefreshToken } from "./services/token";
import { toast } from "react-toastify";

export default function Login({ setTokenTitle }) {
  const [showPass, setShowPass] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  return (
    <section className="container mx-auto mt-10 mb-20 px-4 grid grid-cols-1 md:grid-cols-2 gap-10">
      <div className="hidden md:block">
        <img
          src="/signImg.png"
          className="w-full h-full rounded-lg object-cover"
          alt="Login banner"
        />
      </div>

      <div className="flex flex-col justify-center md:pr-10">
        <h1 className="text-3xl md:text-4xl font-bold mb-3">Log in to Exclusive</h1>
        <p className="text-gray-600 mb-8">Enter your details below</p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!email || !password) {
              toast.error("Elektron pochta va parolni kiritib olish kerak!", { autoClose: 2000 });
              return;
            }
            setLoading(true);
            loginFunction(email, password)
              ?.then((info) => {
                if (info?.access) {
                  setToken(info.access);
                  // refresh token ni saqlash
                  if (info.refresh) setRefreshToken(info.refresh);
                  setTokenTitle(info.access);
                  toast.success("Muvaffaqiyatli kiritdingiz!", { autoClose: 2000 });
                  navigate("/");
                } else {
                  toast.error("Email yoki parol noto'g'ri!", { autoClose: 2000 });
                }
              })
              .catch(() => {
                toast.error("Kiritishda xatolik yuz berdi. Qayta urining!", { autoClose: 2000 });
              })
              .finally(() => setLoading(false));
          }}
        >
          <input
            onInput={(e) => setEmail(e.target.value)}
            type="text"
            placeholder="Email or Phone Number"
            className="border-b w-full py-3 outline-none mb-6 text-sm"
          />

          <div className="relative mb-8">
            <input
              onInput={(e) => setPassword(e.target.value)}
              type={showPass ? "text" : "password"}
              placeholder="Password"
              className="border-b w-full py-3 outline-none text-sm"
            />
            <span
              onClick={() => setShowPass(!showPass)}
              className="absolute right-2 top-3 text-xl cursor-pointer text-gray-500"
            >
              {showPass ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
            </span>
          </div>

          <div className="flex items-center justify-between flex-wrap gap-3">
            <button
              type="submit"
              disabled={loading}
              className={`${
                loading ? "bg-red-300 cursor-not-allowed" : "bg-red-500 hover:bg-red-600"
              } text-white transition px-10 py-3 rounded-md`}
            >
              {loading ? "Kirish..." : "Log In"}
            </button>
            <button type="button" className="text-red-500 text-sm hover:underline">
              Forget Password?
            </button>
          </div>
        </form>

        <p className="text-gray-600 text-sm mt-6">
          Akkauntingiz yo'qmi?{" "}
          <Link to="/signup" className="text-black font-semibold hover:underline">
            Ro'yxatdan o'ting
          </Link>
        </p>
      </div>
    </section>
  );
}
