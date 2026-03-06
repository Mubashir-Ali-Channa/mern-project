import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

const slides = [
  {
    title: "Festive Elegance, Reimagined",
    subtitle: "Discover premium Shalwar Kameez edits crafted for weddings, Eid, and intimate soirées.",
    image:
      "https://images.pexels.com/photos/291762/pexels-photo-291762.jpeg?auto=compress&cs=tinysrgb&w=1800"
  },
  {
    title: "Desi Streetwear with a Modern Soul",
    subtitle: "From relaxed kurtas to layered jackets, curated for daily confidence.",
    image:
      "https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=1800"
  },
  {
    title: "Timeless Drapes, Contemporary Cuts",
    subtitle: "Signature silhouettes inspired by South Asian heritage and refined minimalism.",
    image:
      "https://images.pexels.com/photos/1124465/pexels-photo-1124465.jpeg?auto=compress&cs=tinysrgb&w=1800"
  }
];

const fallbackImage =
  "https://images.pexels.com/photos/428340/pexels-photo-428340.jpeg?auto=compress&cs=tinysrgb&w=1800";

const HeroSlider = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setIndex((prev) => (prev + 1) % slides.length), 3500);
    return () => clearInterval(timer);
  }, []);

  const active = slides[index];

  return (
    <section className="relative min-h-[76vh] w-full overflow-hidden bg-[#f3eee4]">
      <AnimatePresence mode="wait">
        <motion.img
          key={active.image}
          src={active.image}
          alt={active.title}
          className="absolute inset-0 h-full w-full object-cover"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = fallbackImage;
          }}
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 1.1 }}
        />
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-r from-[#0e3a2f]/82 via-[#144a3b]/58 to-[#214f43]/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0b1f1a]/45 via-transparent to-transparent" />

      <div className="app-container relative flex min-h-[76vh] items-center py-10">
        <div className="max-w-3xl rounded-[32px] border border-white/25 bg-[#f7f2e8]/12 p-6 text-white shadow-2xl backdrop-blur md:p-10">
          <p className="mb-4 inline-block rounded-full border border-white/35 bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.2em]">
            Signature Fashion House
          </p>
          <h1 className="text-4xl font-bold leading-tight sm:text-6xl">{active.title}</h1>
          <p className="mt-5 max-w-2xl text-base text-slate-100 sm:text-lg">{active.subtitle}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/products" className="inline-block rounded-xl bg-[#f4ead7] px-5 py-3 font-semibold text-[#163d32] transition hover:bg-[#fff4df]">
              Explore Collection
            </Link>
            <Link
              to="/products?category=Shalwar%20Kameez"
              className="inline-block rounded-xl border border-white/45 bg-white/10 px-5 py-3 font-medium text-white transition hover:bg-white/20"
            >
              Shop Festive Wear
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSlider;
