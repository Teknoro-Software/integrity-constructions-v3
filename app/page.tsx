/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Home() {
  const [dark, setDark] = useState(true);

  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    message: "",
  });

  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setSending(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setSent(true);
        setForm({ name: "", email: "", mobile: "", message: "" });
      }
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setSending(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div
        className="fixed inset-0 flex flex-col items-center justify-center z-[9999]"
        style={{
          background: dark ? "#1a1a1a" : "#ffffff",
        }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex flex-col items-center"
        >
          <motion.img
            src="/IC.png"
            alt="Integrity Constructions Logo"
            className="h-28 w-auto mb-10 drop-shadow-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          />

          <div className="flex space-x-4 mt-2">
            {["#b27b52", "#d9b18d", "#b27b52"].map((color, i) => (
              <motion.div
                key={i}
                animate={{
                  height: ["10px", "40px", "10px"],
                }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                  repeatDelay: 0.3,
                  ease: "easeInOut",
                  delay: i * 0.2,
                }}
                style={{
                  width: "10px",
                  borderRadius: "4px",
                  background: color,
                }}
              />
            ))}
          </div>

          <motion.div
            className="mt-10"
            initial={{ width: 0 }}
            animate={{ width: 140 }}
            transition={{
              duration: 1,
              ease: "easeInOut",
              repeat: Infinity,
              repeatType: "reverse",
            }}
            style={{
              height: "3px",
              background: dark ? "#d9b18d" : "#b27b52",
              borderRadius: "4px",
            }}
          />
        </motion.div>
      </div>
    );
  }

  return (
    <main
      className={`font-[Inter] transition-all duration-500 ${
        dark ? "bg-[#22201f] text-[#f8f6f0]" : "bg-white text-[#1a1a1a]"
      }`}
    >
      <div className="pointer-events-none fixed inset-0 opacity-[0.03] z-0 transition-all">
        <svg width="100%" height="100%">
          <pattern
            id="grid-pattern"
            width="60"
            height="60"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M60 0 L0 0 0 60"
              fill="none"
              stroke={dark ? "#b27b52" : "#4b4b4b"}
              strokeWidth="0.4"
            />
          </pattern>
          <rect width="100%" height="100%" fill="url(#grid-pattern)" />
        </svg>
      </div>

      <header
        className={`backdrop-blur-xl border-b shadow-md sticky top-0 z-40 transition ${
          dark
            ? "bg-[rgba(34,32,31,0.75)] border-[#4b4b4b]"
            : "bg-[rgba(243,237,230,0.75)] border-[#d6cfc6]"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
          <img
            src="/logo-1.png"
            alt="Integrity Constructions Logo"
            className="h-14 w-auto object-contain select-none"
          />

          <div className="flex items-center space-x-6">
            <nav className="space-x-8 text-lg font-medium hidden md:flex">
              {["Home", "Services", "Projects", "About", "Contact"].map(
                (item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    className="transition-all duration-300 hover:tracking-wide"
                    style={{ color: dark ? "#f8f6f0" : "#4b4b4b" }}
                  >
                    {item}
                  </a>
                )
              )}
            </nav>

            <button
              onClick={() => setDark(!dark)}
              className="p-3 rounded-xl border flex items-center justify-center transition-all duration-300 hover:scale-110"
              style={{
                borderColor: dark ? "#b27b52" : "#4b4b4b",
                background: dark ? "#2b2928" : "#ffffff80",
              }}
            >
              {dark ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-[#d9b18d] transition-all duration-500 rotate-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 3v2m0 14v2m9-9h-2M5 12H3m15.364 6.364l-1.414-1.414M7.05 7.05 5.636 5.636m12.728 0-1.414 1.414M7.05 16.95l-1.414 1.414M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                  />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-[#4b4b4b] transition-all duration-500 rotate-180"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>

      <section
        id="home"
        className="relative h-[88vh] w-full flex items-center justify-center overflow-hidden"
      >
        <img
          src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1600&q=80"
          alt="Construction"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div
          className="absolute inset-0"
          style={{
            background: dark
              ? "linear-gradient(to bottom right, rgba(0,0,0,0.7), rgba(34,32,31,0.7))"
              : "linear-gradient(to bottom right, rgba(26,26,26,0.7), rgba(178,123,82,0.3))",
          }}
        />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 text-center max-w-4xl px-6 py-10 
          backdrop-blur-xl bg-white/10 border border-white/20
          rounded-[40px] shadow-[0_10px_50px_rgba(0,0,0,0.3)]"
        >
          <h2 className="text-6xl font-extrabold mb-6">
            Crafting Spaces With Integrity
          </h2>

          <p className="text-2xl opacity-90 mb-10">
            Modern Architecture • Premium Construction • Trusted Delivery
          </p>

          <motion.a
            whileHover={{ scale: 1.08 }}
            href="#contact"
            className="px-14 py-5 text-xl font-semibold rounded-xl transition shadow-lg"
            style={{ background: "#b27b52", color: "white" }}
          >
            Contact Us
          </motion.a>
        </motion.div>
      </section>

      <div className="w-full overflow-hidden">
        <svg
          viewBox="0 0 1440 120"
          className="w-full"
          preserveAspectRatio="none"
        >
          <path
            fill={dark ? "#22201f" : "#f3ede6"}
            d="M0,80 C480,140 960,20 1440,80 L1440,0 L0,0 Z"
          ></path>
        </svg>
      </div>

      <section className="py-24 px-6 max-w-7xl mx-auto" id="services">
        <h3
          className="text-5xl font-bold text-center mb-16"
          style={{ color: dark ? "#d9b18d" : "#b27b52" }}
        >
          Our Expertise
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-14">
          {[
            "Residential Construction",
            "Commercial Projects",
            "Renovation & Remodeling",
            "Industrial Construction",
            "Interior & Exterior Design",
            "Project Management",
          ].map((title, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className={`p-12 rounded-3xl shadow-lg border transition hover:shadow-2xl ${
                dark
                  ? "bg-[#3b3938] border-[#5a5756]"
                  : "bg-white border-[#e5e5e5]"
              }`}
            >
              <h4
                className="text-3xl font-semibold mb-4"
                style={{ color: dark ? "#f8f6f0" : "#4b4b4b" }}
              >
                {title}
              </h4>
              <p className="leading-relaxed opacity-80">
                Premium modern construction with aesthetic and structural
                precision.
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      <section
        id="projects"
        className="py-28 px-6 text-white"
        style={{ background: dark ? "#1a1a1a" : "#4b4b4b" }}
      >
        <h3 className="text-5xl font-bold text-center mb-16">
          Featured Projects
        </h3>

        <div className="flex justify-center mb-16">
          <svg width="200" height="20">
            <line
              x1="0"
              y1="10"
              x2="200"
              y2="10"
              stroke="#b27b52"
              strokeWidth="4"
            />
          </svg>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-14 max-w-7xl mx-auto">
          {[
            "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1486304873000-235643847519?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
          ].map((src, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="bg-white text-[#1a1a1a] rounded-3xl overflow-hidden shadow-xl"
            >
              <img src={src} className="w-full h-64 object-cover" />
              <div className="p-8">
                <h4
                  className="text-2xl font-semibold mb-2"
                  style={{ color: "#b27b52" }}
                >
                  Project {i + 1}
                </h4>
                <p className="text-gray-700">
                  Premium craftsmanship & contemporary engineering.
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section
        id="about"
        className="py-28 px-6 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center"
      >
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="rounded-3xl overflow-hidden shadow-xl"
        >
          <img
            src="https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1200&q=80"
            className="w-full object-cover"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
        >
          <h3
            className="text-5xl font-extrabold mb-6"
            style={{ color: dark ? "#d9b18d" : "#b27b52" }}
          >
            Building With Purpose & Passion
          </h3>

          <p
            className="text-xl leading-relaxed mb-8"
            style={{ color: dark ? "#f8f6f0" : "#4b4b4b" }}
          >
            At <strong>Integrity Constructions</strong>, We specializes in
            modern architecture, premium construction, residential & commercial
            builds, renovation, and project management. Built with excellence.
          </p>

          <p
            className="text-xl leading-relaxed mb-8"
            style={{ color: dark ? "#f8f6f0" : "#4b4b4b" }}
          >
            From residential to commercial builds, we ensure every project
            carries a signature blend of craftsmanship, modern design, and
            structural integrity.
          </p>
          <a
            href="#contact"
            className="px-10 py-4 rounded-xl text-lg font-semibold shadow-md transition"
            style={{ background: "#b27b52", color: "white" }}
          >
            Learn More
          </a>
        </motion.div>
      </section>

      <section
        id="contact"
        className="py-28 px-6 max-w-6xl mx-auto rounded-[40px] shadow-xl my-12"
        style={{ background: dark ? "#3b3938" : "#f3ede6" }}
      >
        <h3
          className="text-5xl font-bold text-center mb-12"
          style={{ color: dark ? "#d9b18d" : "#b27b52" }}
        >
          Get in Touch
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className={`p-10 rounded-3xl shadow-xl border ${
              dark
                ? "bg-[#22201f] border-[#4b4b4b]"
                : "bg-white border-[#e5e5e5]"
            }`}
          >
            <h4
              className="text-3xl font-bold mb-6"
              style={{ color: dark ? "#d9b18d" : "#b27b52" }}
            >
              Contact Details
            </h4>

            <p className="text-lg mb-3">
              <strong>Email:</strong> info@integrityconstructions.in
            </p>

            <p className="text-lg mb-3">
              <strong>Phone:</strong> +91 8590981280
            </p>

            <p className="text-lg">
              We respond within <strong>24 hours</strong>. Lets build something
              exceptional together.
            </p>

            <img
              src="https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1200&q=80"
              className="w-full h-56 object-cover rounded-2xl mt-8 shadow-md"
            />
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className={`p-12 rounded-3xl shadow-xl border ${
              dark
                ? "bg-[#22201f] border-[#4b4b4b]"
                : "bg-white border-[#e5e5e5]"
            }`}
          >
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="p-4 border rounded-xl mb-6 w-full bg-transparent"
              placeholder="Name"
              required
            />

            <input
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="p-4 border rounded-xl mb-6 w-full bg-transparent"
              placeholder="Email"
              type="email"
              required
            />

            <input
              value={form.mobile}
              onChange={(e) => setForm({ ...form, mobile: e.target.value })}
              className="p-4 border rounded-xl mb-6 w-full bg-transparent"
              placeholder="Phone Number"
              required
            />

            <textarea
              rows={3}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="p-4 border rounded-xl mb-6 w-full bg-transparent"
              placeholder="Message"
              required
            />

            <button
              disabled={sending}
              className="py-4 rounded-xl text-xl font-semibold w-full transition shadow-md disabled:opacity-50"
              style={{ background: "#b27b52", color: "white" }}
            >
              {sending ? "Sending..." : "Send Message"}
            </button>

            {sent && (
              <p className="text-green-400 text-center mt-4 text-lg">
                ✔ Message sent successfully!
              </p>
            )}
          </motion.form>
        </div>
      </section>

      <footer
        className="text-lg tracking-wide pt-20 pb-5 px-6 transition-all"
        style={{
          background: dark ? "#1a1a1a" : "#4b4b4b",
          color: "white",
        }}
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-14">
          <div>
            <img
              src="/logo-1.png"
              alt="Integrity Constructions Logo"
              className="h-16 w-auto mb-6 opacity-90"
            />

            <p className="text-sm leading-relaxed opacity-90">
              Integrity Constructions delivers modern, durable, and
              aesthetically refined architectural and construction projects with
              excellence and precision.
            </p>
          </div>

          <div>
            <h4
              className="text-xl font-semibold mb-4"
              style={{ color: "#b27b52" }}
            >
              Quick Links
            </h4>

            <ul className="space-y-2 text-sm opacity-90">
              {["Home", "Services", "Projects", "About", "Contact"].map(
                (item) => (
                  <li key={item}>
                    <a
                      href={`#${item.toLowerCase()}`}
                      className="hover:text-[#b27b52] transition"
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          <div>
            <h4
              className="text-xl font-semibold mb-4"
              style={{ color: "#b27b52" }}
            >
              Our Services
            </h4>

            <ul className="space-y-2 text-sm opacity-90">
              {[
                "Residential Construction",
                "Commercial Projects",
                "Renovations",
                "Industrial Builds",
                "Interior Design",
                "Project Management",
              ].map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4
              className="text-xl font-semibold mb-4"
              style={{ color: "#b27b52" }}
            >
              Contact Us
            </h4>

            <p className="text-sm opacity-90">
              Email: info@integrityconstructions.in
            </p>
            <p className="text-sm opacity-90 mt-2">Phone: +91 8590981280</p>

            <div className="mt-6">
              <h4
                className="text-xl font-semibold mb-3"
                style={{ color: "#b27b52" }}
              >
                Follow Us
              </h4>

              <div className="flex space-x-6 text-2xl opacity-80">
                <a href="#" className="hover:text-[#b27b52] transition">
                  <svg
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    className="w-7 h-7"
                  >
                    <path d="M7 2C4.2 2 2 4.2 2 7v10c0 2.8 2.2 5 5 5h10c2.8 0 5-2.2 5-5V7c0-2.8-2.2-5-5-5H7zm10 2c1.6 0 3 1.4 3 3v10c0 1.6-1.4 3-3 3H7c-1.6 0-3-1.4-3-3V7c0-1.6 1.4-3 3-3h10zm-5 3.5A5.5 5.5 0 1 0 17.5 13 5.51 5.51 0 0 0 12 7.5zm0 2A3.5 3.5 0 1 1 8.5 13 3.5 3.5 0 0 1 12 9.5zm4.3-3.7a1.2 1.2 0 1 0 1.2 1.2 1.19 1.19 0 0 0-1.2-1.2z" />
                  </svg>
                </a>

                <a href="#" className="hover:text-[#b27b52] transition">
                  <svg
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    className="w-7 h-7"
                  >
                    <path d="M22 12a10 10 0 1 0-11.6 9.9v-7H8v-3h2.4V9.5c0-2.4 1.4-3.8 3.6-3.8 1 0 2 .1 2 .1v2.3h-1.1c-1.1 0-1.5.7-1.5 1.4V12H16l-.4 3h-2.4v7A10 10 0 0 0 22 12z" />
                  </svg>
                </a>

                <a
                  href="https://wa.me/8590981280"
                  className="hover:text-[#b27b52] transition"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 32 32"
                    className="w-7 h-7 fill-current"
                  >
                    <path d="M16.1 3C9 3 3.2 8.8 3.2 16c0 2.6.7 5.1 2 7.3L3 29l5.9-2.1c2.1 1.1 4.4 1.6 6.8 1.6 7.2 0 13-5.8 13-13S23.3 3 16.1 3zm7.5 18.6c-.3.8-1.6 1.5-2.2 1.5-.6.1-1.3.1-2.1-.1-.5-.1-1.2-.4-2.1-.8-3.7-1.6-6.1-5.2-6.3-5.4-.2-.3-1.5-2-1.5-3.7s1-2.6 1.3-3c.3-.4.7-.5 1-.5h.7c.2 0 .5 0 .7.6.3.7 1 2.4 1.1 2.6.1.2.1.4 0 .6-.1.2-.1.4-.3.6-.2.2-.4.5-.5.7-.2.2-.4.5-.2.8.2.3 1 1.7 2.1 2.8 1.5 1.5 2.8 2 3.2 2.2.3.1.6.1.8-.1s1-.9 1.3-1.2c.3-.4.6-.3 1-.2s2.4 1.1 2.8 1.3c.4.2.7.3.8.5.1.4.1 1.1-.2 1.9z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center mt-16 pt-6 border-t border-white/20 text-sm opacity-80">
          © {new Date().getFullYear()} INTEGRITY CONSTRUCTIONS — Built With
          Excellence.
        </div>
      </footer>
    </main>
  );
}
