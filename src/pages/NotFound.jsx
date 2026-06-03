import { NavLink } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="container mx-auto text-center px-4 mt-16 md:mt-24 mb-24">

      <p className="text-gray-500 text-sm mb-8">
        <NavLink to="/" className="hover:text-red-500 transition">Home</NavLink>
        {" "}/ <span className="text-black font-medium">404 Error</span>
      </p>

      <h1 className="text-5xl md:text-7xl font-bold mb-5">404</h1>
      <p className="text-xl md:text-2xl font-semibold mb-3">Page Not Found</p>
      <p className="text-gray-500 text-sm md:text-base mb-10 max-w-md mx-auto">
        The page you visited does not exist. You may have mistyped the address
        or the page may have moved.
      </p>

      <NavLink to="/">
        <button className="bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded-md transition font-medium">
          Back to Home
        </button>
      </NavLink>

    </section>
  );
}
