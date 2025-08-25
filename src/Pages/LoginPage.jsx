import React, { useContext, useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { AuthContext } from "../Providers/AuthProvider";
import {
  GithubAuthProvider,
  GoogleAuthProvider,
  getAuth,
  signInWithPopup,
} from "firebase/auth";
import app from "../Firebase/firebase.config";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FaGoogle, FaGithub, FaEyeSlash, FaEye } from "react-icons/fa";
import { Helmet } from "react-helmet";
import Spinner from "../Components/Spinner";
import SaveData from "../Utils/SaveData";
import { motion } from "framer-motion";

function LoginPage() {
  const { signIn, setLoading, user, loading } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [msg, setMsg] = useState("");
  const [show, setShow] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    let ok = true;
    setMsg("");

    function isValidPassword(str) {
      return /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/.test(str);
    }
    ok = isValidPassword(password);

    if (!ok) {
      setMsg("Wrong password");
      return;
    }

    signIn(email, password)
      .then(() => {
        toast.success("Login Successful");
        setTimeout(() => {
          navigate(location?.state ? location.state : "/");
        }, 2000);
      })
      .catch((error) => {
        toast.error(error.message);
        setLoading(false);
      });
  };

  const auth = getAuth(app);
  const provider = new GoogleAuthProvider();
  const githubProvier = new GithubAuthProvider();

  const handleGoogleSignIn = (method) => {
    function navigateToPage() {
      toast.success("Login Successful");

      if (user) {
        axios
          .put("http://localhost:5000/users", user)
          .then((res) => console.log(res.data))
          .then((err) => console.log(err));
      }

      setTimeout(() => {
        navigate(location?.state ? location.state : "/");
      }, 1500);
    }

    if (method === "google") {
      signInWithPopup(auth, provider)
        .then((result) => {
          console.log(result.user.displayName, result.user.email);
          SaveData(result.user.displayName, result.user.email);
          navigateToPage();
        })
        .catch((error) => {
          toast.error(error.message);
          setLoading(false);
        });
    } else {
      signInWithPopup(auth, githubProvier)
        .then(() => {
          navigateToPage();
        })
        .catch((error) => {
          toast.error(error.message);
          setLoading(false);
        });
    }
  };

  return (
    <>
      {user ? (
        <Navigate to="/profile" />
      ) : loading ? (
        <Spinner />
      ) : (
        <>
          <Helmet>
            <title>Deliver | Login</title>
          </Helmet>

          <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-200 to-purple-200 p-4">
            <motion.div
              initial={{ opacity: 0, x: 300 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9 }}
              className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8"
            >
              <h1 className="text-3xl font-bold text-center text-blue-700 mb-6">
                Welcome Back 👋
              </h1>

              <form onSubmit={handleLogin} className="space-y-5">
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

                {/* Login Button */}
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-semibold shadow-md hover:opacity-90 transition"
                >
                  Login
                </button>
              </form>

              {/* Register Link */}
              <p className="text-center text-sm text-gray-500 mt-4">
                Don&apos;t have an account?{" "}
                <Link
                  to="/register"
                  state={location?.state}
                  className="text-blue-600 font-semibold underline"
                >
                  Register
                </Link>
              </p>

              {/* Divider */}
              <div className="flex items-center my-6">
                <div className="flex-1 h-px bg-gray-300"></div>
                <span className="px-2 text-gray-400 text-sm">OR</span>
                <div className="flex-1 h-px bg-gray-300"></div>
              </div>

              {/* Social Buttons */}
              <div className="flex flex-col gap-3">
                <button
                  className="flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 text-white py-3 rounded-lg font-semibold transition"
                  onClick={() => handleGoogleSignIn("google")}
                >
                  <FaGoogle /> Login with Google
                </button>
              </div>
            </motion.div>
          </div>

          <ToastContainer />
        </>
      )}
    </>
  );
}

export default LoginPage;
