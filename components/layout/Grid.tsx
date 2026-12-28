"use client";

import { memo, useEffect, useState } from "react";
import { motion, type Variants } from "framer-motion";

const gridContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.2,
    },
  },
};

const easeOutCustom: [number, number, number, number] = [0.22, 1, 0.36, 1];

const gridColumnVariants: Variants = {
  hidden: {
    opacity: 0,
    scaleY: 0,
  },
  visible: {
    opacity: 1,
    scaleY: 1,
    transition: {
      duration: 0.6,
      ease: easeOutCustom,
    },
  },
};

const getGridColumns = (width: number) => {
  if (width < 640) return 2;
  if (width < 768) return 3;
  if (width < 1024) return 5;
  if (width < 1280) return 7;
  if (width < 1536) return 9;
  return 11;
};

const Grid = memo(function Grid() {
  const [columns, setColumns] = useState(() =>
    typeof window !== "undefined" ? getGridColumns(window.innerWidth) : 2
  );

  useEffect(() => {
    const handleResize = () => {
      setColumns(getGridColumns(window.innerWidth));
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      <motion.div
        className="
        fixed inset-0
        min-h-[100dvh] h-[100dvh]
        grid
        divide-x-2 divide-dashed divide-base-content/35
        pointer-events-none
        opacity-45
        z-10
      "
        style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
        variants={gridContainerVariants}
        initial="hidden"
        animate="visible"
      >
        {Array.from({ length: columns }).map((_, i) => (
          <motion.div
            key={i}
            variants={gridColumnVariants}
            style={{ originY: 0 }}
            className={`
            h-full
          `}
          />
        ))}
      </motion.div>
    </>
  );
});

export default Grid;
