import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-black text-white mt-20 pt-12 pb-6 px-4 md:px-10 lg:px-20">
      <div className="container mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">

        {/* Brand */}
        <div className="col-span-2 md:col-span-1">
          <h2 className="text-2xl font-bold mb-4">Exclusive</h2>
          <p className="font-semibold text-sm mb-1">Obuna bo'ling</p>
          <p className="text-xs text-gray-400 mb-3">Birinchi buyurtmangizda 10% chegirma</p>
          <div className="flex items-center border border-gray-600 rounded-md px-3 py-2 text-sm">
            <input
              type="email"
              placeholder="Email manzilingiz"
              className="bg-transparent outline-none w-full text-sm placeholder-gray-500"
            />
            <span className="text-lg cursor-pointer ml-2 hover:text-red-400 transition">➜</span>
          </div>
        </div>

        {/* Support */}
        <div>
          <h2 className="text-base font-semibold mb-3">Yordam</h2>
          <p className="text-xs text-gray-400 leading-relaxed">
            111 Bijoy sarani, Dhaka,<br />DH 1515, Bangladesh.
          </p>
          <p className="mt-3 text-xs text-gray-400">exclusive@gmail.com</p>
          <p className="mt-1 text-xs text-gray-400">+88015-88888-9999</p>
        </div>

        {/* Account */}
        <div>
          <h2 className="text-base font-semibold mb-3">Akkaunt</h2>
          <ul className="space-y-2 text-xs text-gray-400">
            <li className="hover:text-white transition cursor-pointer">
              <Link to="/account">Mening akkauntim</Link>
            </li>
            <li className="hover:text-white transition cursor-pointer">
              <Link to="/login">Kirish / Ro'yxatdan o'tish</Link>
            </li>
            <li className="hover:text-white transition cursor-pointer">
              <Link to="/cart">Savat</Link>
            </li>
            <li className="hover:text-white transition cursor-pointer">
              <Link to="/like">Sevimlilari</Link>
            </li>
            <li className="hover:text-white transition cursor-pointer">
              <Link to="/">Bosh sahifa</Link>
            </li>
          </ul>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-base font-semibold mb-3">Tezkor havolalar</h2>
          <ul className="space-y-2 text-xs text-gray-400">
            <li className="hover:text-white transition cursor-pointer">Maxfiylik siyosati</li>
            <li className="hover:text-white transition cursor-pointer">Foydalanish shartlari</li>
            <li className="hover:text-white transition cursor-pointer">FAQ</li>
            <li className="hover:text-white transition cursor-pointer">
              <Link to="/contact">Aloqa</Link>
            </li>
          </ul>
        </div>

        {/* App download */}
        <div className="col-span-2 md:col-span-1">
          <h2 className="text-base font-semibold mb-3">Ilovani yuklab oling</h2>
          <p className="text-xs text-gray-400 mb-3">Yangi foydalanuvchilar uchun $3 chegirma</p>
          <div className="flex items-center gap-3">
            <img src="/qr.png" className="w-16 md:w-20 rounded" alt="QR code" />
            <div className="flex flex-col gap-2">
              <img src="/googlePlay.png" className="w-24 md:w-28 rounded" alt="Google Play" />
              <img src="/appStore.png" className="w-24 md:w-28 rounded" alt="App Store" />
            </div>
          </div>
          <div className="flex items-center gap-4 mt-5 text-base">
            <a href="#" aria-label="Facebook" className="hover:text-blue-400 transition">
              <FaFacebookF />
            </a>
            <a href="#" aria-label="Twitter" className="hover:text-sky-400 transition">
              <FaTwitter />
            </a>
            <a href="#" aria-label="Instagram" className="hover:text-pink-400 transition">
              <FaInstagram />
            </a>
            <a href="#" aria-label="LinkedIn" className="hover:text-blue-300 transition">
              <FaLinkedinIn />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-10 pt-5 text-center text-xs text-gray-500">
        © 2024 Exclusive. Barcha huquqlar himoyalangan.
      </div>
    </footer>
  );
}
