import { motion } from "framer-motion";

export default function Opening({ onStart }) {
  return (
    <section className="opening-page">
      <motion.div
        className="opening-card cinematic"
        initial={{
          opacity: 0,
          scale: 0.9,
          y: 50,
        }}
        animate={{
          opacity: 1,
          scale: 1,
          y: 0,
        }}
        transition={{
          duration: 1,
        }}
      >
        <h1>🎀 Happy Birthday Melisa 🎀</h1>

        <p className="opening-text">
          A tiny scrapbook of our memories,
          made with love, laughs, and
          little moments 💗
        </p>

        <button onClick={onStart}>
          Open Our Memories 📸
        </button>
      </motion.div>
    </section>
  );
}