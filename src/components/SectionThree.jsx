import { motion } from "framer-motion";
import {
  fadeUp,
  fadeDown,
  fadeLeft,
  fadeRight,
  scaleIn,
} from "../animations/variants";

export default function SectionThree() {
  return (
    <section
      id="experience"
      className="relative py-44 overflow-hidden bg-white"
    >
      <div className="relative max-w-7xl mx-auto min-h-[750px] px-6">

        {/* RIGHT BACKGROUND PANEL */}
        <motion.div
          variants={scaleIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="absolute right-0 top-24 w-[48%] h-[520px] bg-[#efe9ff] rounded-[70px]"
        />

        {/* LARGE IMAGE (RIGHT) */}
        <motion.div
          custom={0.2}
          variants={fadeRight}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="absolute right-16 top-0 w-[420px] h-[520px] rounded-3xl overflow-hidden"
        >
          <img
            src="https://images.pexels.com/photos/7593003/pexels-photo-7593003.jpeg"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* SMALL FLOATING IMAGE */}
        <motion.div
          custom={0.35}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="absolute right-[420px] top-96 w-[260px] h-[300px] rounded-2xl overflow-hidden shadow-lg"
        >
          <img
            src="https://images.pexels.com/photos/6453950/pexels-photo-6453950.jpeg"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* TEXT CONTENT (LEFT, FLOATING) */}
        <motion.div
          custom={0.5}
          variants={fadeLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="absolute left-0 top-40 max-w-md"
        >
          <h3 className="text-4xl font-bold text-gray-900 mb-6">
            Mindful Movement Experience
          </h3>

          <p className="text-gray-700 leading-relaxed mb-4">
            Our practice is designed to feel spacious and grounding, allowing
            each movement to unfold naturally through breath awareness.
          </p>

          <p className="text-gray-700 leading-relaxed mb-8">
            The experience focuses on alignment, intention, and calm transitions
            rather than speed or intensity.
          </p>

          <button className="px-8 py-3 bg-purple-600 text-white rounded-full font-semibold">
            Explore practice
          </button>
        </motion.div>

      </div>
    </section>
  );
}
