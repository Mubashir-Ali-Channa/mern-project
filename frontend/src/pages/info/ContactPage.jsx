import { useState } from "react";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import PageHero from "../../components/common/PageHero";

const ContactPage = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Name is required";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = "Valid email is required";
    if (form.message.trim().length < 15) next.message = "Message must be at least 15 characters";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submitHandler = (e) => {
    e.preventDefault();
    if (!validate()) return;
    toast.success("Thank you. Our team will contact you within 24 hours.");
    setForm({ name: "", email: "", message: "" });
    setErrors({});
  };

  return (
    <div className="w-full">
      <PageHero
        title="Contact Us"
        subtitle="We are here to help with orders, sizing, styling, and support."
        image="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=1800"
      />

      <section className="section-shell">
        <motion.div
          className="app-container grid gap-6 lg:grid-cols-[1.2fr_1fr]"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <form className="card space-y-3" onSubmit={submitHandler}>
            <h2 className="text-3xl font-bold">Send a Message</h2>
            <input
              className="input"
              placeholder="Your Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            {errors.name && <p className="text-sm text-red-500">{errors.name}</p>}
            <input
              className="input"
              placeholder="Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            {errors.email && <p className="text-sm text-red-500">{errors.email}</p>}
            <textarea
              className="input min-h-36"
              placeholder="How can we help?"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
            {errors.message && <p className="text-sm text-red-500">{errors.message}</p>}
            <button className="btn-primary" type="submit">
              Submit Inquiry
            </button>
          </form>

          <div className="space-y-4">
            <article className="card">
              <h3 className="text-2xl font-bold">Customer Care</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Email: support@zariyaatelier.com</p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Phone: +92 300 000 0000</p>
            </article>
            <article className="card">
              <h3 className="text-2xl font-bold">Social</h3>
              <div className="mt-3 flex flex-wrap gap-2 text-sm">
                <span className="rounded-full border border-slate-300 px-3 py-1 dark:border-slate-700">Instagram</span>
                <span className="rounded-full border border-slate-300 px-3 py-1 dark:border-slate-700">Facebook</span>
                <span className="rounded-full border border-slate-300 px-3 py-1 dark:border-slate-700">Pinterest</span>
              </div>
            </article>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default ContactPage;
