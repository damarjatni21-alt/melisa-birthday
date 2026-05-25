import { motion } from "framer-motion";

export default function Timeline() {
  const memories = [
    "foto1.jpeg",
    "foto2.jpeg",
    "foto3.jpeg",
    "foto4.jpeg",
    "foto5.jpeg",
    "foto6.jpeg",
    "foto7.jpeg",
    "foto16.jpeg",
  ];

  return (
    <section className="timeline">
      <h1>Our Journey 📸</h1>

      <div className="timeline-grid">
        {memories.map((img, i) => (
          <motion.div
            key={i}
            className="polaroid"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.5,
            }}
          >
            <img src={`/images/${img}`} />

            <h3>
              Memory {i + 1} 💕
            </h3>
          </motion.div>
        ))}
      </div>
    </section>
  );
}