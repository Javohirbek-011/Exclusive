import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { userDetail, userUpdate } from "../services";

export default function AccountProfile() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  useEffect(() => {
    window.scrollTo(0, 0);
    const token = localStorage.getItem("shopToken");
    if (!token) return;

    userDetail().then((data) => {
      if (!data) return;

      setFirstName(data.first_name || data.firstName || data.firstname || "");
      setLastName(data.last_name || data.lastName || data.lastname || "");
      setEmail(data.email || data.email_or_phone || data.emailOrPhone || "");
      setPhone(data.phone || data.phone_number || data.phoneNumber || "");
      setAddress(data.address || "");
    });
  }, []);

  return (
    <section className="container mx-auto mt-10 mb-20 px-20">
      <p className="text-gray-500 text-sm mb-8">
        Home / <span className="text-black">My Account</span>
      </p>

      <p className="text-right text-sm mb-6">
        Welcome!{" "}
        <span className="text-red-500 font-semibold">
          {firstName || "User"}
        </span>
      </p>

      <div className="grid grid-cols-4 gap-10">
        <div className="col-span-1">
          <h3 className="font-semibold text-gray-700 mb-2">
            Manage My Account
          </h3>
          <ul className="mb-6 ml-3 space-y-1 text-sm">
            <NavLink to="/account/profile">
              <li className="text-red-500 font-medium cursor-pointer">
                My Profile
              </li>
            </NavLink>
            <NavLink to="/account/address">
              <li className="cursor-pointer hover:text-red-500 transition">
                Address Book
              </li>
            </NavLink>
            <NavLink to="/account/payment">
              <li className="cursor-pointer hover:text-red-500 transition">
                My Payment Options
              </li>
            </NavLink>
          </ul>

          <h3 className="font-semibold text-gray-700 mb-2">My Orders</h3>
          <ul className="mb-6 ml-3 space-y-1 text-sm">
            <NavLink to="/account/returns">
              <li className="cursor-pointer hover:text-red-500 transition">
                My Returns
              </li>
            </NavLink>
            <NavLink to="/account/cancellations">
              <li className="cursor-pointer hover:text-red-500 transition">
                My Cancellations
              </li>
            </NavLink>
          </ul>

          <h3 className="font-semibold text-gray-700 mb-2">My Wishlist</h3>
          <ul className="ml-3 text-sm">
            <NavLink to="/wishlist">
              <li className="cursor-pointer hover:text-red-500 transition">
                Wishlist
              </li>
            </NavLink>
          </ul>
        </div>

        <div className="col-span-3 border rounded-xl p-8 shadow-sm">
          <h2 className="text-xl font-semibold mb-6 text-red-500">
            Edit Your Profile
          </h2>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setMessage({ type: "", text: "" });

              // Password validation
              if (newPassword && newPassword !== confirmPassword) {
                setMessage({
                  type: "error",
                  text: "New password and confirm password do not match!",
                });
                return;
              }

              setLoading(true);

              const passwordToSend =
                newPassword && newPassword === confirmPassword
                  ? newPassword
                  : currentPassword;

              userUpdate(
                email,
                firstName,
                lastName,
                address,
                phone,
                passwordToSend,
              )
                .then((info) => {
                  console.log("Response from update:", info);
                  
                  if (info.success || info.message === "Profile updated successfully" || info.first_name) {
                    setMessage({
                      type: "success",
                      text: "Profile updated successfully!",
                    });
                    
                    // Reset password fields
                    setCurrentPassword("");
                    setNewPassword("");
                    setConfirmPassword("");

                    // Reload user data
                    userDetail().then((data) => {
                      if (data) {
                        setFirstName(data.first_name || data.firstName || data.firstname || "");
                        setLastName(data.last_name || data.lastName || data.lastname || "");
                        setEmail(data.email || data.email_or_phone || data.emailOrPhone || "");
                        setPhone(data.phone || data.phone_number || data.phoneNumber || "");
                        setAddress(data.address || "");
                      }
                    });
                  } else {
                    setMessage({
                      type: "error",
                      text: info.error || info.message || "Failed to update profile",
                    });
                  }
                })
                .catch((error) => {
                  console.error("Update error:", error);
                  setMessage({
                    type: "error",
                    text: "An error occurred while updating profile",
                  });
                })
                .finally(() => {
                  setLoading(false);
                });
            }}
          >
            {message.text && (
              <div
                className={`mb-6 p-4 rounded-md text-sm font-medium ${
                  message.type === "success"
                    ? "bg-green-100 text-green-800 border border-green-300"
                    : "bg-red-100 text-red-800 border border-red-300"
                }`}
              >
                {message.text}
              </div>
            )}
            <div className="grid grid-cols-2 gap-6 mb-6">
              <div>
                <p className="text-sm mb-1">First Name</p>
                <input
                  type="text"
                  placeholder="Md"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="bg-gray-100 px-4 py-3 rounded-md w-full outline-none text-sm"
                />
              </div>

              <div>
                <p className="text-sm mb-1">Last Name</p>
                <input
                  value={lastName}
                  type="text"
                  placeholder="Rimel"
                  onChange={(e) => setLastName(e.target.value)}
                  className="bg-gray-100 px-4 py-3 rounded-md w-full outline-none text-sm"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6 mb-8">
              <div>
                <p className="text-sm mb-1">Email</p>
                <input
                  value={email}
                  type="text"
                  placeholder="rimel1111@gmail.com"
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-gray-100 px-4 py-3 rounded-md w-full outline-none text-sm"
                />
              </div>

              <div>
                <p className="text-sm mb-1">Phone</p>
                <input
                  value={phone}
                  type="text"
                  placeholder="(123) 456-7890"
                  onChange={(e) => setPhone(e.target.value)}
                  className="bg-gray-100 px-4 py-3 rounded-md w-full outline-none text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 mb-8">
              <div>
                <p className="text-sm mb-1">Address</p>
                <input
                  value={address}
                  type="text"
                  placeholder="Kingston, 5236, United State"
                  onChange={(e) => setAddress(e.target.value)}
                  className="bg-gray-100 px-4 py-3 rounded-md w-full outline-none text-sm"
                />
              </div>
            </div>
            <h3 className="text-sm font-semibold mb-3">Password Changes</h3>
            <input
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              type="password"
              placeholder="Current Password"
              className="bg-gray-100 px-4 py-3 rounded-md w-full outline-none text-sm mb-4"
            />
            <input
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              type="password"
              placeholder="New Password"
              className="bg-gray-100 px-4 py-3 rounded-md w-full outline-none text-sm mb-4"
            />
            <input
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              type="password"
              placeholder="Confirm New Password"
              className="bg-gray-100 px-4 py-3 rounded-md w-full outline-none text-sm mb-8"
            />
            <div className="flex items-center justify-end gap-5">
              <button
                type="button"
                onClick={() => {
                  setCurrentPassword("");
                  setNewPassword("");
                  setConfirmPassword("");
                  setMessage({ type: "", text: "" });
                }}
                className="text-gray-600 text-sm hover:underline"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={loading}
                className={`${
                  loading
                    ? "bg-red-300 cursor-not-allowed"
                    : "bg-red-500 hover:bg-red-600"
                } text-white px-8 py-3 rounded-md text-sm transition`}
              >
                {loading ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
