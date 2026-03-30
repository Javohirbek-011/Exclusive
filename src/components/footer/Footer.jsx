import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-black text-white mt-20 pt-16 pb-8 px-20">
      <div className="container mx-auto grid grid-cols-5 gap-10">

        {}
        <div>
          <h2 className="text-2xl font-bold mb-5">Exclusive</h2>
          <p className="font-semibold mb-2">Subscribe</p>
          <p className="text-sm mb-4">Get 10% off your first order</p>

          <div className="flex items-center bg-transparent border border-gray-600 rounded-md px-3 py-2 text-sm">
            <input
              type="text"
              placeholder="Enter your email"
              className="bg-transparent outline-none w-full"
            />
            <span className="text-xl cursor-pointer">➜</span>
          </div>
        </div>

        {}
        <div>
          <h2 className="text-xl font-semibold mb-4">Support</h2>
          <p className="text-sm">111 Bijoy sarani, Dhaka,<br />DH 1515, Bangladesh.</p>

          <p className="mt-4 text-sm">exclusive@gmail.com</p>
          <p className="mt-2 text-sm">+88015-88888-9999</p>
        </div>

        {}
        <div>
          <h2 className="text-xl font-semibold mb-4">Account</h2>
          <ul className="space-y-2 text-sm">
            <li>My Account</li>
            <li>Login / Register</li>
            <li>Cart</li>
            <li>Wishlist</li>
            <li>Shop</li>
          </ul>
        </div>

        {}
        <div>
          <h2 className="text-xl font-semibold mb-4">Quick Link</h2>
          <ul className="space-y-2 text-sm">
            <li>Privacy Policy</li>
            <li>Terms Of Use</li>
            <li>FAQ</li>
            <li>Contact</li>
          </ul>
        </div>

        {}
        <div>
          <h2 className="text-xl font-semibold mb-4">Download App</h2>
          <p className="text-xs text-gray-300 mb-3">Save $3 with App New User Only</p>

          <div className="flex items-center gap-3">
            <img src="/qr.png" className="w-20" alt="QR code" />

            <div className="flex flex-col gap-2">
              <img src="/googlePlay.png" className="w-28" alt="Google Play" />
              <img src="/appStore.png" className="w-28" alt="App Store" />
            </div>
          </div>

          {}
          <div className="flex items-center gap-4 mt-6 text-lg">
            <FaFacebookF className="cursor-pointer hover:text-gray-400 transition" />
            <FaTwitter className="cursor-pointer hover:text-gray-400 transition" />
            <FaInstagram className="cursor-pointer hover:text-gray-400 transition" />
            <FaLinkedinIn className="cursor-pointer hover:text-gray-400 transition" />
          </div>
        </div>
      </div>

      {}
      <div className="border-t border-gray-700 mt-10 pt-5 text-center text-sm text-gray-500">
        © Copyright Rimel 2022. All rights reserved
      </div>
    </footer>
  );
}