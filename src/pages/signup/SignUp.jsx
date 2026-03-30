import { useState } from "react";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { FcGoogle } from "react-icons/fc";
import { Link, useNavigate } from "react-router-dom";
import { registerFunction } from "../../services";
import { info } from "autoprefixer";
import { toast } from "react-toastify";

export default function SignUp() {
  const [showPass, setShowPass] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  return (
    <section className="container mx-auto mt-10 mb-20 grid grid-cols-2 gap-10">
      <div>
        <img
          src="/signImg.png"
          className="w-full rounded-lg object-cover"
          alt="Sign up banner"
        />
      </div>

      <div className="flex flex-col justify-center pr-10">
        <h1 className="text-4xl font-bold mb-3">Create an account</h1>
        <p className="text-gray-600 mb-8">Enter your details below</p>

        <form
          action=""
          onSubmit={(e) => {
            e.preventDefault();
            if (!name || !email || !password) {
              toast.error("Barcha maydonlarni to'ldirishingiz kerak!", {
                autoClose: 2000,
              });
              return;
            }
            registerFunction(name, email, password).then((info) => {
              if (
                info?.message ==
                "Foydalanuvchi muvaffaqiyatli ro'yxatdan o'tkazildi."
              ) {
                toast.success("Siz muvaffaqiyatli ro'yxatdan o'tdingiz!", {
                  autoClose: 2000,
                });
                navigate("/login");
              } else {
                toast.error("Ro'yxatdan o'tishda xatolik yuz berdi. Qayta urining!", {
                  autoClose: 2000,
                });
              }
            }).catch(() => {
              toast.error("Shuning bilan ro'yxatdan o'tish amalga oshmadi!", {
                autoClose: 2000,
              });
            });
          }}
        >
          <input
            onInput={(e) => {
              setName(e.target.value);
            }}
            type="text"
            placeholder="Name"
            className="border-b w-full py-3 outline-none mb-6"
          />

          <input
            onInput={(e) => {
              setEmail(e.target.value);
            }}
            type="text"
            placeholder="Email or Phone Number"
            className="border-b w-full py-3 outline-none mb-6"
          />

          <div className="relative mb-8">
            <input
              onInput={(e) => {
                setPassword(e.target.value);
              }}
              type={showPass ? "text" : "password"}
              placeholder="Password"
              className="border-b w-full py-3 outline-none"
            />
            <span
              className="absolute right-2 top-3 text-xl cursor-pointer text-gray-500"
              onClick={() => setShowPass(!showPass)}
            >
              {showPass ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
            </span>
          </div>

          <button className="bg-red-500 hover:bg-red-600 transition text-white py-3 rounded-md w-full mb-4">
            Create Account
          </button>
        </form>

        <button className="border py-3 rounded-md flex items-center justify-center gap-3 w-full mb-6">
          <FcGoogle className="text-2xl" />
          <span>Sign up with Google</span>
        </button>

        <p className="text-gray-600 text-sm">
          Already have an account?{" "}
          <span className="text-black font-semibold cursor-pointer">
            <Link to={"/login"}>Log in</Link>
          </span>
        </p>
      </div>
    </section>
  );
}
