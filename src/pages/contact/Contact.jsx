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
      toast.error("Barcha maydonlarni to'ldirishingiz kerak!", {
        autoClose: 2000,
      });
      return;
    }

    setTimeout(() => {
      toast.success("Xabaringiz muvaffaqiyatli yuborildi! 24 soat ichida sizga qaytish qilishimiz kerak!", {
        autoClose: 2000,
      });
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
    }, 500);
  };

  return (
    <section className="container mx-auto mt-10 mb-20 px-20">

      {}
      <p className="text-gray-500 text-sm mb-8">
        <Link to={"/"} className="hover:text-black">
          Home
        </Link>{" "}/ <span className="text-black">Contact</span>
      </p>

      <div className="grid grid-cols-2 gap-10">

        {}
        <div className=" rounded-xl p-8 shadow-sm">

          {}
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center text-red-500 text-2xl">
              <FiPhoneCall />
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-1">Call To Us</h3>
              <p className="text-gray-600 text-sm mb-3">
                We are available 24/7, 7 days a week.
              </p>
              <p className="text-sm">Phone: +8801611112222</p>
            </div>
          </div>

          <hr className="my-6" />

          {}
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center text-red-500 text-2xl">
              <FiMail />
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-1">Write To Us</h3>
              <p className="text-gray-600 text-sm mb-3">
                Fill out our form and we will contact you within 24 hours.
              </p>

              <p className="text-sm">Emails: customer@exclusive.com</p>
              <p className="text-sm mt-1">Emails: support@exclusive.com</p>
            </div>
          </div>

        </div>

        {}
        <div className="border rounded-xl p-8 shadow-sm">

          {}
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-3 gap-4 mb-6">
              <input
                type="text"
                placeholder="Your Name *"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="bg-gray-100 px-4 py-3 rounded-md outline-none text-sm"
              />

              <input
                type="email"
                placeholder="Your Email *"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-gray-100 px-4 py-3 rounded-md outline-none text-sm"
              />

              <input
                type="text"
                placeholder="Your Phone *"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="bg-gray-100 px-4 py-3 rounded-md outline-none text-sm"
              />
            </div>

            {}
            <textarea
              placeholder="Your Message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="bg-gray-100 px-4 py-3 rounded-md w-full h-48 outline-none text-sm"
            ></textarea>

            {}
            <div className="flex justify-end mt-4">
              <button type="submit" className="
                bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded-md 
                transition text-sm
              ">
                Send Massage
              </button>
            </div>
          </form>

        </div>

      </div>
    </section>
  );
}