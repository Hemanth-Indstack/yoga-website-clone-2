// src/animations/variants.js

const base = {
  duration: 1.2,
  ease: "easeOut",
};

export const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (d = 0) => ({
    opacity: 1,
    y: 0,
    transition: { ...base, delay: d },
  }),
};

export const fadeDown = {
  hidden: { opacity: 0, y: -40 },
  visible: (d = 0) => ({
    opacity: 1,
    y: 0,
    transition: { ...base, delay: d },
  }),
};

export const fadeLeft = {
  hidden: { opacity: 0, x: 40 },
  visible: (d = 0) => ({
    opacity: 1,
    x: 0,
    transition: { ...base, delay: d },
  }),
};

export const fadeRight = {
  hidden: { opacity: 0, x: -40 },
  visible: (d = 0) => ({
    opacity: 1,
    x: 0,
    transition: { ...base, delay: d },
  }),
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.88 },
  visible: (d = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 1.3, ease: "easeOut", delay: d },
  }),
};

export const rotateInLeft = {
  hidden: { opacity: 0, rotate: -6, x: 30 },
  visible: (d = 0) => ({
    opacity: 1,
    rotate: 0,
    x: 0,
    transition: { duration: 1.4, ease: "easeOut", delay: d },
  }),
};

export const rotateInRight = {
  hidden: { opacity: 0, rotate: 6, x: -30 },
  visible: (d = 0) => ({
    opacity: 1,
    rotate: 0,
    x: 0,
    transition: { duration: 1.4, ease: "easeOut", delay: d },
  }),
};

export const flipInX = {
  hidden: { opacity: 0, rotateX: 8 },
  visible: (d = 0) => ({
    opacity: 1,
    rotateX: 0,
    transition: { duration: 1.1, ease: "easeOut", delay: d },
  }),
};
