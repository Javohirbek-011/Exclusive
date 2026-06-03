import { AiOutlineInstagram, AiOutlineLinkedin, AiOutlineTwitter } from "react-icons/ai";
import { TbTruckDelivery } from "react-icons/tb";
import { MdOutlineSupportAgent } from "react-icons/md";
import { RiRefund2Line } from "react-icons/ri";
import { FiShoppingBag, FiUsers, FiPackage } from "react-icons/fi";
import { BsCurrencyDollar } from "react-icons/bs";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

const stats = [
  { icon: FiShoppingBag, value: "10.5k", label: "Sellers active our site" },
  { icon: BsCurrencyDollar, value: "33k", label: "Monthly product sale", highlight: true },
  { icon: FiUsers, value: "45.5k", label: "Customer active in our site" },
  { icon: FiPackage, value: "25k", label: "Annual gross sale in our site" },
];

const services = [
  { icon: TbTruckDelivery, title: "FREE AND FAST DELIVERY", desc: "Free delivery for all orders over $140" },
  { icon: MdOutlineSupportAgent, title: "24/7 CUSTOMER SERVICE", desc: "Friendly 24/7 customer support" },
  { icon: RiRefund2Line, title: "MONEY BACK GUARANTEE", desc: "We return money within 30 days" },
];

const team = [
  { name: "Tom Cruise", role: "Founder & Chairman", image: "/team1.png" },
  { name: "Emma Watson", role: "Managing Director", image: "/team2.png" },
  { name: "Will Smith", role: "Product Designer", image: "/team3.png" },
];

export default function About() {
  return (
    <section className="container mx-auto mt-10 mb-24 px-4 md:px-10 lg:px-20">

      {/* Breadcrumb */}
      <p className="text-gray-500 text-sm mb-10">
        <Link to="/" className="hover:text-red-500 transition">Home</Link>
        {" "}/{" "}
        <span className="text-black font-medium">About</span>
      </p>

      {/* Hero: Story + Image */}
      <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
        <div className="space-y-5">
          <h1 className="text-3xl md:text-4xl font-bold">Our Story</h1>
          <p className="text-gray-600 leading-7 text-sm md:text-base">
            Launched in 2015, Exclusive is South Asia's premier online shopping
            marketplace with an active presence in Bangladesh. Supported by a wide
            range of tailored marketing, data and service solutions.
          </p>
          <p className="text-gray-600 leading-7 text-sm md:text-base">
            Exclusive now has 1 Million products to offer, growing at a very fast
            pace. Exclusive offers a diverse assortment in categories ranging from
            consumer electronics to fashion — the smartest way to shop online.
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl shadow-md group">
          <img
            src="/aboutMain.png"
            className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
            alt="About Exclusive"
          />
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mt-16">
        {stats.map(({ icon: Icon, value, label, highlight }, i) => (
          <div
            key={i}
            className={`rounded-xl py-8 px-4 text-center border transition duration-300 hover:-translate-y-1 hover:shadow-lg ${
              highlight
                ? "bg-red-500 text-white border-red-500"
                : "bg-white text-gray-800 border-gray-200 hover:border-red-300"
            }`}
          >
            <div className={`w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4 ${
              highlight ? "bg-white/20" : "bg-gray-100"
            }`}>
              <Icon size={28} className={highlight ? "text-white" : "text-gray-700"} />
            </div>
            <h2 className="text-2xl font-bold">{value}</h2>
            <p className={`text-sm mt-1 ${highlight ? "text-white/80" : "text-gray-500"}`}>
              {label}
            </p>
          </div>
        ))}
      </div>

      {/* Team */}
      <div className="mt-20">
        <div className="flex justify-between items-center mb-8">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-3 h-6 bg-red-500 rounded" />
              <span className="text-red-500 font-semibold text-sm">Team</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold">Meet the Team</h2>
          </div>
          <p className="text-gray-400 text-sm hidden md:block">Swipe to explore →</p>
        </div>

        <Swiper
          modules={[Navigation, Autoplay]}
          navigation
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          loop
          spaceBetween={20}
          breakpoints={{
            0:    { slidesPerView: 1 },
            640:  { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {team.map((m) => (
            <SwiperSlide key={m.name}>
              <div className="rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg transition duration-300 group">
                {/* Photo */}
                <div className="overflow-hidden bg-gray-100 h-72 md:h-88">
                  <img
                    src={m.image}
                    alt={m.name}
                    className="w-full h-full object-cover object-top transition duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Info */}
                <div className="p-5">
                  <h3 className="text-lg font-bold">{m.name}</h3>
                  <p className="text-gray-500 text-sm mt-0.5">{m.role}</p>

                  {/* Social icons */}
                  <div className="flex gap-4 mt-4">
                    <a
                      href="#"
                      aria-label="Twitter"
                      className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center hover:bg-sky-500 hover:border-sky-500 hover:text-white transition"
                    >
                      <AiOutlineTwitter size={16} />
                    </a>
                    <a
                      href="#"
                      aria-label="Instagram"
                      className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center hover:bg-pink-500 hover:border-pink-500 hover:text-white transition"
                    >
                      <AiOutlineInstagram size={16} />
                    </a>
                    <a
                      href="#"
                      aria-label="LinkedIn"
                      className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center hover:bg-blue-700 hover:border-blue-700 hover:text-white transition"
                    >
                      <AiOutlineLinkedin size={16} />
                    </a>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Services */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10 mt-20">
        {services.map(({ icon: Icon, title, desc }, i) => (
          <div
            key={i}
            className="flex flex-col items-center text-center p-6 rounded-2xl border border-gray-100 hover:border-red-200 hover:shadow-md transition duration-300 group"
          >
            <div className="w-16 h-16 rounded-full bg-gray-100 group-hover:bg-red-500 flex items-center justify-center transition duration-300 mb-4">
              <Icon size={30} className="text-gray-700 group-hover:text-white transition duration-300" />
            </div>
            <h3 className="font-bold text-sm tracking-wide">{title}</h3>
            <p className="text-gray-500 text-sm mt-1">{desc}</p>
          </div>
        ))}
      </div>

    </section>
  );
}
