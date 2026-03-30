import {
  AiOutlineInstagram,
  AiOutlineLinkedin,
  AiOutlineTwitter,
} from "react-icons/ai";
import { TbTruckDelivery } from "react-icons/tb";
import { MdOutlineSupportAgent } from "react-icons/md";
import { RiRefund2Line } from "react-icons/ri";
import { Link } from "react-router-dom";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

export default function About() {
  const team = [
    {
      name: "Tom Cruise",
      role: "Founder & Chairman",
      image: "/team1.png",
    },
    {
      name: "Emma Watson",
      role: "Managing Director",
      image: "/team2.png",
    },
    {
      name: "Will Smith",
      role: "Product Designer",
      image: "/team3.png",
    },
  ];

  return (
    <section className="container mx-auto mt-10 mb-24 px-6 lg:px-20">
      {}
      <p className="text-gray-500 text-sm mb-10">
        <Link to="/" className="hover:text-black transition">
          Home
        </Link>{" "}
        / <span className="text-black font-medium">About</span>
      </p>

      {}
      <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
        {}
        <div className="space-y-5">
          <h1 className="text-4xl font-bold">Our Story</h1>

          <p className="text-gray-600 leading-7">
            Launched in 2015, Exclusive is South Asia’s premier online shopping
            marketplace with an active presence in Bangladesh.
          </p>

          <p className="text-gray-600 leading-7">
            Exclusive now has 1 Million products to offer, growing at a very fast
            pace with categories from electronics to fashion.
          </p>
        </div>

        {}
        <div className="overflow-hidden rounded-xl group">
          <img
            src="/aboutMain.png"
            className="w-full h-full object-cover transition duration-500 group-hover:scale-110"
            alt=""
          />
        </div>
      </div>

      {}
      <div className="grid gap-6 mt-16 md:grid-cols-2 lg:grid-cols-4">

        {[
          ["🛒", "10.5k", "Sellers active"],
          ["💰", "33k", "Monthly sales"],
          ["👥", "45.5k", "Customers"],
          ["📦", "25k", "Annual sales"],
        ].map((item, i) => (
          <div
            key={i}
            className="
            shadow-2xl rounded-xl py-8 text-center transition duration-300 hover:shadow-xl hover:-translate-y-1"
          >
            <div className="text-4xl mb-3">{item[0]}</div>
            <h2 className="text-2xl font-bold">{item[1]}</h2>
            <p className="text-gray-500 text-sm">{item[2]}</p>
          </div>
        ))}

      </div>

      {}
      <div className="mt-24">

        <div className="flex justify-between items-center">
          <h2 className="text-3xl font-bold">Meet the Team</h2>
          <p className="text-gray-500 text-sm">Swipe →</p>
        </div>

        <Swiper
          modules={[Navigation, Autoplay]}
          navigation
          autoplay={{ delay: 2500 }}
          loop
          spaceBetween={20}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="mt-10"
        >
          {team.map((m) => (
            <SwiperSlide key={m.name}>
              <div className="rounded-xl h-150 overflow-hidden transition duration-300 hover:shadow-2xl group">

                {}
                <div className="overflow-hidden">
                  <img
                    src={m.image}
                    alt=""
                    className="h-110 w-full transition duration-500 group-hover:scale-110"
                  />
                </div>

                {}
                <div className="p-5 text-center space-y-2">
                  <h3 className="text-xl font-semibold">
                    {m.name}
                  </h3>

                  <p className="text-gray-500 text-sm">
                    {m.role}
                  </p>

                  {}
                  <div className="flex justify-center gap-4 text-xl text-gray-500 mt-3">

                    <AiOutlineInstagram className="hover:text-red-500 hover:scale-125 transition cursor-pointer" />

                    <AiOutlineTwitter className="hover:text-blue-500 hover:scale-125 transition cursor-pointer" />

                    <AiOutlineLinkedin className="hover:text-blue-700 hover:scale-125 transition cursor-pointer" />

                  </div>
                </div>

              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {}
      <div className="grid gap-10 mt-24 md:grid-cols-3">

        {[
          [TbTruckDelivery, "FREE DELIVERY", "Free over $140"],
          [MdOutlineSupportAgent, "24/7 SUPPORT", "Customer support"],
          [RiRefund2Line, "MONEY BACK", "30 days guarantee"],
        ].map((item, i) => {
          const Icon = item[0];

          return (
            <div
              key={i}
              className="text-center space-y-3 transition hover:-translate-y-1 hover:shadow-xl p-5 rounded-xl"
            >
              <Icon className="text-5xl mx-auto" />

              <h3 className="font-semibold">
                {item[1]}
              </h3>

              <p className="text-gray-600 text-sm">
                {item[2]}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}