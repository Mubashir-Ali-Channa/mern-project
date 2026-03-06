import { motion } from "framer-motion";

const PageHero = ({ title, subtitle, image }) => {
  return (
    <section className="relative w-full overflow-hidden">
      <div className="h-[300px] w-full sm:h-[360px]">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-950/55 to-transparent" />
      <motion.div
        className="app-container absolute inset-0 flex items-center"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
      >
        <div className="max-w-3xl text-white">
          <h1 className="text-4xl font-bold sm:text-5xl">{title}</h1>
          <p className="mt-3 text-slate-100">{subtitle}</p>
        </div>
      </motion.div>
    </section>
  );
};

export default PageHero;
