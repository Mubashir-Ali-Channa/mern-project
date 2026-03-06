import { useState } from "react";
import { motion } from "framer-motion";
import PageHero from "../../components/common/PageHero";
import AccordionItem from "../../components/common/AccordionItem";

const faqItems = [
  { question: "How do I choose my size for Shalwar Kameez?", answer: "Use our size guide on each product page and compare chest, shoulder, and length measurements. If you are between sizes, choose the larger size for a relaxed fit." },
  { question: "Do you ship across Pakistan?", answer: "Yes, we deliver nationwide with tracked shipping. Metro cities usually receive orders faster than remote regions." },
  { question: "Do you offer international shipping?", answer: "Yes. We ship to selected countries in the Middle East, UK, North America, and Europe. Shipping rates are calculated at checkout." },
  { question: "How long does delivery take?", answer: "Standard local delivery takes 2-5 business days. International delivery generally takes 7-14 business days depending on customs." },
  { question: "Can I exchange a size after delivery?", answer: "Yes, size exchanges are available within the return window if the item is unworn, unwashed, and in original condition." },
  { question: "When will out-of-stock designs return?", answer: "Restocks depend on fabric and production schedules. Join our newsletter for restock alerts and launch updates." },
  { question: "Are your colors exactly like product photos?", answer: "We use natural-light studio photography. Minor variation can occur due to device display differences." },
  { question: "How do refunds work?", answer: "Once your return passes quality checks, refunds are processed to your original payment method within 5-10 business days." },
  { question: "Do you offer cash on delivery?", answer: "COD availability depends on location and order value. You will see available payment options at checkout." },
  { question: "How can I contact support quickly?", answer: "Email support@zariyaatelier.com with your order ID. Our team responds within 24 business hours." }
];

const FAQPage = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="w-full">
      <PageHero
        title="Frequently Asked Questions"
        subtitle="Answers to common questions about sizing, shipping, payments, and returns."
        image="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1800"
      />

      <section className="section-shell">
        <motion.div
          className="app-container space-y-3"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          {faqItems.map((item, index) => (
            <AccordionItem
              key={item.question}
              item={item}
              open={openIndex === index}
              onToggle={() => setOpenIndex((prev) => (prev === index ? -1 : index))}
            />
          ))}
        </motion.div>
      </section>
    </div>
  );
};

export default FAQPage;
