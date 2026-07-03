"use client";

import { useState } from "react";

import {
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";

import { auth } from "../lib/firebase";

export default function LoginPage() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // EMAIL LOGIN
  const handleLogin = async () => {

    try {

      await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      alert("Login Successful ✨");

    } catch (error) {

      alert("Invalid Email or Password");
    }
  };

  // GOOGLE LOGIN
  const handleGoogleLogin = async () => {

    try {

      const provider = new GoogleAuthProvider();

      await signInWithPopup(auth, provider);

      alert("Google Login Successful ✨");

    } catch (error) {

      alert("Google Login Failed");
    }
  };

  return (

    <div className="min-h-screen flex items-center justify-center bg-black relative overflow-hidden">

      {/* Background Glow */}
      <div className="absolute w-[600px] h-[600px] bg-pink-500/20 blur-[160px] rounded-full"></div>

      {/* Login Box */}
      <div className="relative z-10 w-[420px] bg-white/10 backdrop-blur-xl border border-white/10 rounded-[40px] p-10 shadow-2xl">

        {/* Heading */}
        <h1 className="text-white text-6xl font-serif text-center">
          Serendipity
        </h1>

        <p className="text-pink-200 text-center mt-3 tracking-wide">
          Luxury Floral Experience ✨
        </p>

        {/* Email */}
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mt-10 p-5 rounded-2xl bg-white/10 border border-white/10 text-white placeholder:text-gray-300 outline-none"
        />

        {/* Password */}
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mt-5 p-5 rounded-2xl bg-white/10 border border-white/10 text-white placeholder:text-gray-300 outline-none"
        />

        {/* Login Button */}
        <button
          onClick={handleLogin}
          className="w-full mt-8 bg-gradient-to-r from-pink-500 to-rose-500 text-white p-5 rounded-2xl text-xl font-semibold hover:scale-105 transition-all duration-300 shadow-lg shadow-pink-500/30"
        >
          Login ✨
        </button>

        {/* Divider */}
        <div className="flex items-center gap-4 mt-8">

          <div className="flex-1 h-[1px] bg-white/10"></div>

          <span className="text-gray-300 text-sm">
            OR
          </span>

          <div className="flex-1 h-[1px] bg-white/10"></div>

        </div>

        {/* Google Button */}
        <button
          onClick={handleGoogleLogin}
          className="w-full mt-8 bg-white text-black p-5 rounded-2xl text-lg font-semibold hover:scale-105 transition-all duration-300"
        >
          Continue with Google 🌸
        </button>

      </div>
    </div>
  );
}