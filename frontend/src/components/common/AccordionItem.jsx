import { AnimatePresence, motion } from "framer-motion";

const AccordionItem = ({ item, open, onToggle }) => {
  return (
    <article className="card">
      <button className="flex w-full items-center justify-between text-left" onClick={onToggle}>
        <h3 className="text-lg font-semibold">{item.question}</h3>
        <span className="text-xl">{open ? "−" : "+"}</span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <p className="pt-3 text-sm text-slate-600 dark:text-slate-300">{item.answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
};

export default AccordionItem;
