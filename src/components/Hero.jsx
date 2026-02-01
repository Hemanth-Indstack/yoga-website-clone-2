import { motion } from "framer-motion";
import { fadeUp, fadeLeft, scaleIn } from "../animations/variants";

export default function Hero() {
  return (
    <section id="hero" className="relative py-32 overflow-hidden">
      <div className="relative max-w-6xl mx-auto min-h-[600px]">

        {/* SVG RING */}
        <motion.div
          variants={scaleIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="absolute -top-16 left-12 w-48 h-48 text-purple-300"
        >
          <svg viewBox="0 0 160 160" fill="none">
            <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="18"/>
          </svg>
        </motion.div>

        {/* IMAGE CIRCLE */}
        <motion.div
          custom={0.2}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="absolute top-24 left-24 w-72 h-72 rounded-full overflow-hidden"
        >
          <img
            src="https://media.istockphoto.com/id/1076946688/photo/young-sporty-attractive-woman-practicing-yoga-in-half-lotus-pose.jpg?s=2048x2048&w=is&k=20&c=kR0IPWAiFS037p8gFUfObQerBjukXK3EzdHTvZcSsos="
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* COLOR BLOB */}
        <motion.div
          variants={scaleIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="absolute top-64 left-64 w-40 h-40 rounded-full bg-purple-200"
        />

        {/* CONTENT SLAB */}
        <motion.div
          custom={0.4}
          variants={fadeLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="absolute right-0 top-32 bg-purple-300 rounded-xl50 p-12 max-w-md"
        >
          <h2 className="text-white text-3xl font-bold mb-4">
            Yoga for Relaxation
          </h2>
          <p className="text-white/90 mb-4 text-sm leading-relaxed">
            Gentle movements and mindful breathing help release tension and
            restore balance to both body and mind.
          </p>
          <p className="text-white text-xs mb-6">
            Images from Unsplash
          </p>
          <button className="bg-white text-purple-600 px-6 py-3 rounded-full font-semibold">
            Learn more
          </button>
        </motion.div>

      </div>
    </section>
  );
}
