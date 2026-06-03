import { FiPhoneCall, FiMail } from "react-icons/fi";
import { Link } from "react-router-dom";
import { useState } from "react";
import { toast } from "react-toastify";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !phone || !message) {
      toast.error("Barcha maydonlarni to'ldirishingiz kerak!", { autoClose: 2000 });
      return;
    }
    toast.success("Xabaringiz muvaffaqiyatli yuborildi!", { autoClose: 2000 });
    setName("");
    setEmail("");
    setPhone("");
    setMessage("");
  };

  return (
    <section className="container mx-auto mt-10 mb-20 px-4 md:px-10 lg:px-20">

      {/* Breadcrumb */}
      <p className="text-gray-500 text-sm mb-8">
        <Link to="/" className="hover:text-red-500 transition">Home</Link>
        {" "}/ <span className="text-black font-medium">Contact</span>
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">

        {/* Left: contact info */}
        <div className="border rounded-xl p-6 md:p-8 shadow-sm space-y-6">

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 shrink-0 rounded-full bg-red-100 flex items-center justify-center text-red-500 text-xl">
              <FiPhoneCall />
            </div>
            <div>
              <h3 className="font-semibold text-base mb-1">Call To Us</h3>
              <p className="text-gray-500 text-sm mb-2">
                We are available 24/7, 7 days a week.
              </p>
              <p className="text-sm font-medium">Phone: +8801611112222</p>
            </div>
          </div>

          <hr />

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 shrink-0 rounded-full bg-red-100 flex items-center justify-center text-red-500 text-xl">
              <FiMail />
            </div>
            <div>
              <h3 className="font-semibold text-base mb-1">Write To Us</h3>
              <p className="text-gray-500 text-sm mb-2">
                Fill out our form and we will contact you within 24 hours.
              </p>
              <p className="text-sm">customer@exclusive.com</p>
              <p className="text-sm mt-1">support@exclusive.com</p>
            </div>
          </div>

        </div>

        {/* Right: form */}
        <div className="border rounded-xl p-6 md:p-8 shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-4">

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <input
                type="text"
                placeholder="Your Name *"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="bg-gray-100 px-4 py-3 rounded-md outline-none text-sm w-full focus:ring-2 focus:ring-red-300 transition"
              />
              <input
                type="email"
                placeholder="Your Email *"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-gray-100 px-4 py-3 rounded-md outline-none text-sm w-full focus:ring-2 focus:ring-red-300 transition"
              />
              <input
                type="text"
                placeholder="Your Phone *"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="bg-gray-100 px-4 py-3 rounded-md outline-none text-sm w-full focus:ring-2 focus:ring-red-300 transition"
              />
            </div>

            <textarea
              placeholder="Your Message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="bg-gray-100 px-4 py-3 rounded-md w-full h-40 md:h-48 outline-none text-sm resize-none focus:ring-2 focus:ring-red-300 transition"
            />

            <div className="flex justify-end">
              <button
                type="submit"
                className="bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded-md transition text-sm font-medium w-full sm:w-auto"
              >
                Send Message
              </button>
            </div>

          </form>
        </div>

      </div>
    </section>
  );
}
