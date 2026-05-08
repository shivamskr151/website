"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Particle from "./Particle";

const TransitionVariants = {
  initial: {
    x: "100%",
    width: "100%",
  },
  animate: {
    x: "0%",
    width: "0%",
  },
  exit: {
    x: ["0%", "100%"],
    width: ["0%", "100%"],
  },
};

const Transition = () => {
  return (
    <div className="relative">
      <motion.div
        className="fixed top-0 bottom-0 h-screen w-screen right-full z-[30] bg-black"
        variants={TransitionVariants}
        initial="initial"
        exit="exit"
        animate="animate"
        transition={{ delay: 0.4, duration: 0.8, ease: [0.42, 0, 0.58, 1] }}
      >
        <div className="w-full h-full grid place-content-center">
          <Image
            src="/assets/rounded-text-logo.png"
            alt="projects"
            width={160}
            height={160}
            className="slow-spin"
          />
        </div>
      </motion.div>
      <motion.div
        className="fixed top-0 bottom-0 h-screen w-screen right-full z-[20] bg-black"
        variants={TransitionVariants}
        initial="initial"
        exit="exit"
        animate="animate"
        transition={{ delay: 0.4, duration: 0.8, ease: [0.42, 0, 0.58, 1] }}
      >
        <div className="w-full h-full grid place-content-center">
          <Image
            src="/assets/rounded-text.png"
            alt="projects"
            width={160}
            height={160}
            className="slow-spin"
          />
        </div>
      </motion.div>
    </div>
  );
};

export default Transition;
