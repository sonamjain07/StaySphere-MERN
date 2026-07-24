import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Hotel, Mail, Lock, LogIn } from "lucide-react";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("https://staysphere-mern-production.up.railway.app/api/users/login", {
        email,
        password
      });

      // save token
      localStorage.setItem("token", response.data.token);

      // navigate to home page after login
      navigate("/home");
      alert("Login Successful!");

    } catch (error) {
      console.error(error);
      alert("Login Failed!");
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-amber-50 via-orange-50 to-amber-100 flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-2xl p-8 border border-amber-100">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="bg-linear-to-r from-amber-600 to-orange-600 p-4 rounded-full shadow-lg">
              <Hotel className="w-10 h-10 text-white" />
            </div>
          </div>
          <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-linear-to-r from-amber-600 to-orange-600">
            Welcome Back
          </h2>
          <p className="text-gray-600 mt-2 text-lg">Login to Stay Sphere</p>
        </div>

        <form onSubmit={handleLogin}>
          <div className="space-y-6">
            {/* Email Field */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2 text-sm">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-amber-500" />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-100 transition-all duration-300"
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2 text-sm">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-amber-500" />
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-100 transition-all duration-300"
                />
              </div>
            </div>

            {/* Forgot Password Link */}
            <div className="text-right">
              
               <a href="/forgot-password"
                className="text-sm text-amber-600 font-semibold hover:text-orange-600 transition-colors duration-300"
              >
                Forgot Password?
              </a>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-linear-to-r from-amber-600 to-orange-600 text-white py-3 rounded-xl font-bold text-lg hover:from-amber-700 hover:to-orange-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center space-x-2"
            >
              <LogIn className="w-5 h-5" />
              <span>Login</span>
            </button>

            {/* Additional Links */}
            <div className="text-center pt-4">
              <p className="text-gray-600">
                Don't have an account?{" "}
                
                 <a href="/"
                  className="text-amber-600 font-bold hover:text-orange-600 transition-colors duration-300"
                >
                  Sign Up
                </a>
              </p>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}