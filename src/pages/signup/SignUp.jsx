import { useState } from "react";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { FcGoogle } from "react-icons/fc";
import { Link, useNavigate } from "react-router-dom";
import { registerFunction } from "../../services";
import { toast } from "react-toastify";

export default function SignUp() {
  const [showPass, setShowPass] = useState(false);
  const [name, setName] = useState("");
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
          alt="Sign up banner"
        />
      </div>

      <div className="flex flex-col justify-center md:pr-10">
        <h1 className="text-3xl md:text-4xl font-bold mb-3">Akkaunt yaratish</h1>
        <p className="text-gray-600 mb-8 text-sm">Ma'lumotlaringizni kiriting</p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!name || !email || !password) {
              toast.error("Barcha maydonlarni to'ldirishingiz kerak!", { autoClose: 2000 });
              return;
            }
            setLoading(true);
            registerFunction(name, email, password)
              .then((info) => {
                if (
                  info?.message === "Foydalanuvchi muvaffaqiyatli ro'yxatdan o'tkazildi." ||
                  info?.id ||
                  info?.email
                ) {
                  toast.success("Siz muvaffaqiyatli ro'yxatdan o'tdingiz!", { autoClose: 2000 });
                  navigate("/login");
                } else {
                  const errMsg =
                    info?.email_or_phone?.[0] ||
                    info?.password?.[0] ||
                    info?.message ||
                    "Ro'yxatdan o'tishda xatolik yuz berdi. Qayta urining!";
                  toast.error(errMsg, { autoClose: 3000 });
                }
              })
              .catch(() => {
                toast.error("Ro'yxatdan o'tish amalga oshmadi. Tarmoqni tekshiring!", { autoClose: 2000 });
              })
              .finally(() => setLoading(false));
          }}
        >
          <input
            onInput={(e) => setName(e.target.value)}
            type="text"
            placeholder="Ism"
            className="border-b w-full py-3 outline-none mb-5 text-sm"
          />
          <input
            onInput={(e) => setEmail(e.target.value)}
            type="text"
            placeholder="Email yoki telefon raqam"
            className="border-b w-full py-3 outline-none mb-5 text-sm"
          />
          <div className="relative mb-6">
            <input
              onInput={(e) => setPassword(e.target.value)}
              type={showPass ? "text" : "password"}
              placeholder="Parol"
              className="border-b w-full py-3 outline-none text-sm"
            />
            <span
              className="absolute right-2 top-3 text-xl cursor-pointer text-gray-500"
              onClick={() => setShowPass(!showPass)}
            >
              {showPass ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
            </span>
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`${
              loading ? "bg-red-300 cursor-not-allowed" : "bg-red-500 hover:bg-red-600"
            } transition text-white py-3 rounded-md w-full mb-4 font-medium`}
          >
            {loading ? "Yuklanmoqda..." : "Akkaunt yaratish"}
          </button>
        </form>

        <button className="border py-3 rounded-md flex items-center justify-center gap-3 w-full mb-5 hover:bg-gray-50 transition text-sm">
          <FcGoogle className="text-2xl" />
          <span>Google orqali ro'yxatdan o'tish</span>
        </button>

        <p className="text-gray-600 text-sm text-center">
          Allaqachon akkauntingiz bormi?{" "}
          <Link to="/login" className="text-black font-semibold hover:underline">
            Kirish
          </Link>
        </p>
      </div>
    </section>
  );
}
