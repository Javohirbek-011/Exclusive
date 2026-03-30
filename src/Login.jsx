import { useState } from "react";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { loginFunction } from "./services";
import { info } from "autoprefixer";
import { useNavigate } from "react-router-dom";
import { setToken } from "./services/token";
import { toast } from "react-toastify";

export default function Login({setTokenTitle}) {
  const [showPass, setShowPass] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();
  return (
    <section className="container mx-auto mt-10 mb-20 grid grid-cols-2 gap-10">
      <div>
        <img
          src="/signImg.png"
          className="w-full rounded-lg object-cover"
          alt="Login banner"
        />
      </div>

      <div className="flex flex-col justify-center pr-10">
        <h1 className="text-4xl font-bold mb-3">Log in to Exclusive</h1>
        <p className="text-gray-600 mb-8">Enter your details below</p>

        <form
          action=""
          onSubmit={(e) => {
            e.preventDefault();
            if (!email || !password) {
              toast.error("Elektron pochta va parolni kiritib olish kerak!", {
                autoClose: 2000,
              });
              return;
            }
            loginFunction(email, password)?.then((info) => {
              if (info?.access) {
                toast.success("Muvaffaqiyatli kiritdingiz!", {
                  autoClose: 2000,
                });
                navigate("/");
                setToken(info.access);
                setTokenTitle(info.access);
              } else {
                toast.error("Email yoki parol noto'g'ri!", {
                  autoClose: 2000,
                });
              }
            }).catch(() => {
              toast.error("Kiritishda xatolik yuz berdi. Qayta urining!", {
                autoClose: 2000,
              });
            });
          }}
        >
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
              onClick={() => setShowPass(!showPass)}
              className="absolute right-2 top-3 text-xl cursor-pointer text-gray-500"
            >
              {showPass ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
            </span>
          </div>

          <button className="bg-red-500 hover:bg-red-600 text-white transition px-10 py-3 rounded-md">
            Log In
          </button>
        </form>

        <button className="text-red-500 text-sm hover:underline">
          Forget Password?
        </button>
      </div>
    </section>
  );
}
