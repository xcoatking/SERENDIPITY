"use client";

import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../lib/firebase";

export default function SignupPage() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async () => {

    try {

      await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      alert("Account Created ✨");

    } catch (error) {

      alert("Signup Failed");

    }
  };

  return (

    <div className="min-h-screen bg-black flex items-center justify-center overflow-hidden relative">

      <div className="absolute w-[500px] h-[500px] bg-pink-500/20 blur-[120px] rounded-full"></div>

      <div className="bg-white/10 backdrop-blur-2xl border border-white/10 rounded-[40px] p-10 w-[420px] relative z-10">

        <h1 className="text-5xl text-white text-center font-serif">
          Create Account
        </h1>

        <p className="text-center text-pink-200 mt-3">
          Join Serendipity ✨
        </p>

        <input
          type="email"
          placeholder="Email"
          className="w-full mt-10 p-4 rounded-2xl bg-white/10 text-white outline-none border border-white/10"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full mt-5 p-4 rounded-2xl bg-white/10 text-white outline-none border border-white/10"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleSignup}
          className="w-full mt-8 bg-gradient-to-r from-pink-500 to-rose-500 p-4 rounded-2xl text-white text-lg hover:scale-105 transition-all duration-300"
        >
          Sign Up ✨
        </button>

      </div>

    </div>
  );
}