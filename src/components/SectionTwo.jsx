import { motion } from "framer-motion";
import { fadeUp, fadeLeft, fadeRight, scaleIn } from "../animations/variants";

export default function SectionTwo() {
  return (
    <section
      id="practice"
      className="relative py-40 overflow-hidden bg-[#f6f6f6]"
    >
      <div className="relative max-w-7xl mx-auto min-h-[700px] px-6">

        {/* BACKGROUND SLAB */}
        <motion.div
          variants={scaleIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="absolute left-0 top-32 w-[55%] h-[420px] bg-purple-200 rounded-[60px]"
        />

        {/* IMAGE LEFT */}
        <motion.div
          custom={0.2}
          variants={fadeLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="absolute left-16 top-0 w-[360px] h-[460px] overflow-hidden rounded-3xl"
        >
          <img
            src="https://images.pexels.com/photos/8534444/pexels-photo-8534444.jpeg"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* IMAGE RIGHT (OFFSET, SMALLER) */}
        <motion.div
          custom={0.35}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="absolute left-[420px] top-80 w-[260px] h-[320px] overflow-hidden rounded-2xl"
        >
          <img
            src="https://images.pexels.com/photos/4324098/pexels-photo-4324098.jpeg"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* TEXT BLOCK */}
        <motion.div
          custom={0.5}
          variants={fadeRight}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="absolute right-0 top-40 max-w-md"
        >
          <h3 className="text-4xl font-bold mb-6 text-gray-900">
            Daily Yoga Practice
          </h3>

          <p className="text-gray-700 leading-relaxed mb-4">
            A consistent yoga routine improves flexibility, strengthens the body,
            and supports mental clarity through intentional movement.
          </p>

          <p className="text-gray-700 leading-relaxed mb-8">
            Our sessions are designed to flow naturally, allowing practitioners
            to reconnect with breath and posture.
          </p>

          <button className="px-8 py-3 bg-purple-600 text-white rounded-full font-semibold">
            View sessions
          </button>
        </motion.div>

      </div>
    </section>
  );
}
