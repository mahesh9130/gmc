"use client";
import { useState } from "react";

export default function ComingSoon() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");

  const handleNotify = async () => {
    if (!email) {
      setStatus("Please enter a valid email.");
      return;
    }

    try {
      const res = await fetch("/api/notify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (res.ok) {
        setStatus("Thanks! We'll keep you posted.");
        setEmail("");
      } else {
        setStatus("Something went wrong. Try again.");
      }
    } catch (err) {
      setStatus("Error connecting to server.");
    }
  };

  return (
    <>
      <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-green-100 via-white to-green-200 text-center">
        <h1 className="text-5xl font-extrabold text-green-700 mb-4">
          GutMindConnect
        </h1>
        <p className="text-xl text-gray-700 mb-8">
          We’re working hard to bring you something amazing. Stay tuned!
        </p>
        <div className="flex space-x-4">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <button
            onClick={handleNotify}
            className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition transform hover:scale-105 hover:animate-pulse"
          >
            Notify Me
          </button>
        </div>
        {status && <p className="mt-4 text-sm text-gray-600">{status}</p>}
      </main>
    </>
  );
}
