import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useState } from "react";

export default function Landing() {
  const [dark, setDark] = useState(false);

  const toggleDark = () => {
    document.documentElement.classList.toggle("dark");
    setDark(!dark);
  };

  return (
    <div className="min-h-screen transition-all bg-gray-100 text-gray-900 dark:bg-gray-900 dark:text-white">

      {/* 🔥 NAVBAR */}
      <nav className="flex justify-between items-center px-4 md:px-10 py-6 border-b dark:border-gray-700">
        <h1 className="text-xl font-bold">SmartTag</h1>

        <div className="flex items-center gap-4">
          <button onClick={toggleDark}>
            {dark ? "☀️" : "🌙"}
          </button>

          <Link to="/login" className="px-4 py-2 border rounded-lg">
            Login
          </Link>
        </div>
      </nav>

      {/* 🔥 HERO */}
      <section className="text-center py-20 px-4 md:px-10">
        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-5xl font-bold mb-6"
        >
          Never Lose Your Items Again
        </motion.h1>

        <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-xl mx-auto">
          Attach QR codes to your belongings and let anyone return them safely without exposing your personal info.
        </p>

        <Link
          to="/add-item"
          className="bg-black text-white dark:bg-white dark:text-black px-8 py-3 rounded-xl"
        >
          Get Started
        </Link>
      </section>

      {/* 🔥 QR ANIMATION */}
      <section className="flex justify-center pb-20">
        <motion.img
          src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=SmartTag"
          className="rounded-xl shadow-lg"
          animate={{ y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        />
      </section>

      {/* 🔥 FEATURES */}
      <section className="grid md:grid-cols-3 gap-6 px-4 md:px-10 pb-20">
        <div className="p-6 bg-white/70 backdrop-blur border rounded-xl shadow-sm">
          🔐 Privacy First
          <p className="text-sm text-gray-500">No contact info exposed</p>
        </div>

        <div className="p-6 bg-white/70 backdrop-blur border rounded-xl shadow-sm">
          ⚡ Instant Access
          <p className="text-sm text-gray-500">Scan & connect instantly</p>
        </div>

        <div className="p-6 bg-white/70 backdrop-blur border rounded-xl shadow-sm">
          🌍 Works Anywhere
          <p className="text-sm text-gray-500">No app required</p>
        </div>
      </section>

      {/* 🔥 USE CASES */}
      <section className="px-4 md:px-10 pb-20">
        <h2 className="text-2xl font-semibold text-center mb-10">
          Use Cases
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="p-6 bg-white/70 rounded-xl shadow">🎒 Luggage</div>
          <div className="p-6 bg-white/70 rounded-xl shadow">💻 Electronics</div>
          <div className="p-6 bg-white/70 rounded-xl shadow">🚗 Vehicles</div>
        </div>
      </section>

      {/* 🔥 TESTIMONIALS */}
      <section className="px-4 md:px-10 pb-20">
        <h2 className="text-2xl text-center mb-10">What Users Say</h2>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="p-6 border rounded-xl">“Got my bag back fast!”</div>
          <div className="p-6 border rounded-xl">“Super secure system.”</div>
          <div className="p-6 border rounded-xl">“Very useful idea.”</div>
        </div>
      </section>

      {/* 🔥 STATS */}
      <section className="grid md:grid-cols-3 text-center pb-20">
        <div>
          <h3 className="text-3xl font-bold">10K+</h3>
          <p>Items Protected</p>
        </div>
        <div>
          <h3 className="text-3xl font-bold">2K+</h3>
          <p>Recovered</p>
        </div>
        <div>
          <h3 className="text-3xl font-bold">99%</h3>
          <p>Satisfaction</p>
        </div>
      </section>

      {/* 🔥 CTA */}
      <section className="text-center pb-20">
        <h2 className="text-xl mb-4">Start Protecting Today</h2>

        <Link to="/add-item" className="border px-8 py-3 rounded-xl">
          Create QR
        </Link>
      </section>

      {/* 🔥 FOOTER */}
      <footer className="text-center p-6 border-t dark:border-gray-700">
        © 2026 SmartTag
      </footer>

    </div>
  );
}