import React, { useContext, useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { updateProfile } from "firebase/auth";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FaEyeSlash, FaEye } from "react-icons/fa";
import { AuthContext } from "../Providers/AuthProvider";
import { Helmet } from "react-helmet";
import Spinner from "../Components/Spinner";
import SaveData from "../Utils/SaveData";
import { motion } from "framer-motion";

function RegisterPage() {
  const { createUser, setLoading, user, loading } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [msg, setMsg] = useState("");
  const [show, setShow] = useState(false);

  function isValidPassword(str) {
    return /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/.test(str);
  }

  function handleRegistration(e) {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
    const photoUrl = e.target.photoUrl.value;

    let ok = true;
    setMsg("");

    ok = isValidPassword(password);

    if (!ok) {
      setMsg(
        "Password should have at least 6 characters with one uppercase and one lowercase"
      );
      return;
    }

    createUser(email, password)
      .then((result) => {
        toast.success("Registration successful");
        updateProfile(result.user, {
          displayName: name,
          photoURL: photoUrl,
        })
          .then(() => {
            console.log(result.user.displayName, result.user.email);
            SaveData(result.user.displayName, result.user.email);

            setTimeout(() => {
              navigate(location?.state ? location.state : "/");
            }, 2000);
          })
          .catch((error) => {
            toast.error(error.message);
            setLoading(false);
          });
      })
      .catch((error) => {
        toast.error(error.message);
        setLoading(false);
      });
  }

  return (
    <>
      {user ? (
        <Navigate to="/profile" />
      ) : loading ? (
        <Spinner />
      ) : (
        <>
          <Helmet>
            <title>Deliver | Register</title>
          </Helmet>

          <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-200 to-purple-200 p-4">
            <motion.div
              initial={{ opacity: 0, x: 300 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9 }}
              className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8"
            >
              <h1 className="text-3xl font-bold text-center text-blue-700 mb-6">
                Create Account
              </h1>

              <form onSubmit={handleRegistration} className="space-y-5">
                {/* Name */}
                <div>
                  <label className="block mb-2 text-sm font-semibold text-gray-700">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    placeholder="John Doe"
                    required
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block mb-2 text-sm font-semibold text-gray-700">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    placeholder="name@gmail.com"
                    required
                  />
                </div>

                {/* Password */}
                <div>
                  <label className="block mb-2 text-sm font-semibold text-gray-700">
                    Password
                  </label>
                  <div className="flex items-center border border-gray-300 rounded-lg px-3">
                    <input
                      type={show ? "text" : "password"}
                      id="password"
                      className="flex-1 py-3 focus:outline-none"
                      placeholder="******"
                      required
                    />
                    <button
                      type="button"
                      className="text-gray-600"
                      onClick={() => setShow(!show)}
                    >
                      {show ? <FaEyeSlash /> : <FaEye />}
                    </button>
                  </div>
                  {msg && (
                    <p className="text-red-500 text-xs font-semibold mt-1">
                      {msg}
                    </p>
                  )}
                </div>

                {/* Photo URL */}
                <div>
                  <label className="block mb-2 text-sm font-semibold text-gray-700">
                    Photo URL
                  </label>
                  <input
                    type="text"
                    id="photoUrl"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    placeholder="https://picture.png"
                    required
                  />
                </div>

                {/* Register Button */}
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-semibold shadow-md hover:opacity-90 transition"
                >
                  Register
                </button>
              </form>

              {/* Login Link */}
              <p className="text-center text-sm text-gray-500 mt-4">
                Already have an account?{" "}
                <Link
                  to="/login"
                  state={location.state}
                  className="text-blue-600 hover:text-black font-semibold underline"
                >
                  Login
                </Link>
              </p>
            </motion.div>
          </div>

          <ToastContainer />
        </>
      )}
    </>
  );
}

export default RegisterPage;
