import { NavLink } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="container mx-auto text-center mt-20 mb-32">

      {}
      <p className="text-gray-500 text-sm mb-10">
        <NavLink to="/" className="hover:text-black">
          Home
        </NavLink>{" "}/ <span className="text-black">404 Error</span>
      </p>

      {}
      <h1 className="text-6xl font-bold mb-5">404 Not Found</h1>
      <p className="text-gray-600 mb-10">
        Your visited page not found. You may go home page.
      </p>

      {}
      <NavLink to="/">
        <button className="bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded-md transition">
          Back to home page
        </button>
      </NavLink>

    </section>
  );
}