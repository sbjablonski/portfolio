/** Shared Figma Motion timeline for the Bealls case study (Desktop - Bealls). */
export const FIGMA_LOOP_DURATION = 2.621;

const loop = { repeat: Infinity };

/** Letter rise-in keyframes exported from Figma Motion. */
export function letterLoop(
  opacityTimes: [number, number, number, number],
  yTimes: [number, number, number, number, number],
) {
  return {
    initial: { opacity: 0, x: 0, y: 80 },
    animate: {
      opacity: [0, 0, 1, 1],
      y: [80, 80, -8, 0, 0],
    },
    transition: {
      opacity: {
        duration: FIGMA_LOOP_DURATION,
        times: opacityTimes,
        ease: "linear" as const,
        ...loop,
      },
      y: {
        duration: FIGMA_LOOP_DURATION,
        times: yTimes,
        ease: [
          "linear",
          [0.16, 1, 0.3, 1],
          "easeInOut",
          "linear",
        ],
        ...loop,
      },
    },
  };
}

export const heroLetterMotion = {
  a: letterLoop([0, 0.0368, 0.0406, 1], [0, 0.0368, 0.1207, 0.1512, 1]),
  e: letterLoop([0, 0.0558, 0.0597, 1], [0, 0.0558, 0.1398, 0.1703, 1]),
  b: letterLoop([0, 0.0749, 0.0787, 1], [0, 0.0749, 0.1589, 0.1894, 1]),
  s: letterLoop([0, 0.094, 0.0978, 1], [0, 0.094, 0.1779, 0.2085, 1]),
  l1: letterLoop([0, 0.1131, 0.1169, 1], [0, 0.1131, 0.197, 0.2275, 1]),
  l2: letterLoop([0, 0.1131, 0.1169, 1], [0, 0.1131, 0.197, 0.2275, 1]),
};

export const heroArchDotMotion = {
  initial: { x: 0, y: 0 },
  animate: { x: [0, 0, 25.319, -19.894, 14.468, -7.234, 3.617, 0, 0] },
  transition: {
    x: {
      duration: FIGMA_LOOP_DURATION,
      times: [0, 0.4271, 0.4809, 0.551, 0.6211, 0.6749, 0.718, 0.7612, 1],
      ease: [
        "linear",
        "easeOut",
        "easeInOut",
        "easeInOut",
        "easeInOut",
        "easeInOut",
        "easeOut",
        "linear",
      ],
      ...loop,
    },
  },
};

export const heroArchMotion = {
  initial: { rotate: 0 },
  animate: {
    rotate: [0, 0, -8, 24, -33, 10, -8, 4, -2, 0, 0],
  },
  transition: {
    rotate: {
      duration: FIGMA_LOOP_DURATION,
      times: [
        0, 0.1524, 0.2062, 0.3631, 0.438, 0.5026, 0.5673, 0.6212, 0.6643,
        0.7074, 1,
      ],
      ease: [
        "linear",
        [0.5, 0, 0.5, 1],
        [0.45, 1.45, 0.8, 1],
        "easeInOut",
        "easeInOut",
        "easeInOut",
        "easeInOut",
        "easeInOut",
        "easeOut",
        "linear",
      ],
      ...loop,
    },
  },
};
