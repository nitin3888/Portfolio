"use client";

import { useState } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import { Send } from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({
    from_name: "",
    from_email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);

    try {
      await emailjs.send(
        "service_n1hspe3",
        "template_mf1adrn",
        {
          from_name: form.from_name,
          from_email: form.from_email,
          message: form.message,
        },
        "Y0c65oXs6KieK3sqf"
      );

      alert("✅ Message sent successfully!");

      setForm({
        from_name: "",
        from_email: "",
        message: "",
      });
    } catch (error) {
      console.error(error);
      alert("❌ Failed to send message. Please try again.");
    }

    setLoading(false);
  };

  return (
    <section id="contact" className="bg-[#050816] py-28">
      <div className="max-w-5xl mx-auto px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-500 px-5 py-2 text-blue-400">
            <Send size={16} />
            Let's Connect
          </span>

          <h2 className="mt-8 text-5xl font-bold">
            Send a Message
          </h2>

          <p className="mt-5 text-gray-400 text-lg">
            I usually respond within 24 hours.
          </p>
        </motion.div>

        {/* Contact Form */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 md:p-10"
        >
          <div className="grid md:grid-cols-2 gap-6">

            {/* Name */}
            <div>
              <label className="block text-sm font-semibold uppercase text-gray-400 mb-3">
                Full Name
              </label>

              <input
                type="text"
                name="from_name"
                value={form.from_name}
                onChange={handleChange}
                placeholder="John Doe"
                required
                className="w-full rounded-xl bg-[#111827] border border-white/10 px-5 py-4 outline-none focus:border-blue-500"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold uppercase text-gray-400 mb-3">
                Email Address
              </label>

              <input
                type="email"
                name="from_email"
                value={form.from_email}
                onChange={handleChange}
                placeholder="john@example.com"
                required
                className="w-full rounded-xl bg-[#111827] border border-white/10 px-5 py-4 outline-none focus:border-blue-500"
              />
            </div>

          </div>

          {/* Message */}
          <div className="mt-8">
            <label className="block text-sm font-semibold uppercase text-gray-400 mb-3">
              Message
            </label>

            <textarea
              rows={6}
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="How can I help you?"
              required
              className="w-full rounded-xl bg-[#111827] border border-white/10 px-5 py-4 outline-none resize-none focus:border-blue-500"
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            disabled={loading}
            className="mt-8 flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-blue-500 to-blue-700 py-4 text-lg font-semibold transition hover:scale-[1.02] disabled:opacity-60"
          >
            <Send size={20} />

            {loading ? "Sending..." : "Send Message"}
          </button>
        </motion.form>

      </div>
    </section>
  );
}