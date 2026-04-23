"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface CounterProps {
  value: number;
  label: string;
  suffix?: string;
}

const Counter = ({ value, label, suffix = "" }: CounterProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  return (
    <div ref={ref} className="text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-4xl md:text-5xl font-display font-bold text-gold mb-2"
      >
        {isInView && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            {value.toLocaleString()}
            {suffix}
          </motion.span>
        )}
      </motion.div>
      <p className="text-gray-600 font-medium uppercase tracking-widest text-xs">
        {label}
      </p>
    </div>
  );
};

const StatsCounter = () => {
  const stats = [
    { value: 1250, label: "Properties Sold", suffix: "+" },
    { value: 15, label: "Years Experience" },
    { value: 98, label: "Happy Clients", suffix: "%" },
    { value: 850, label: "Million in Sales", suffix: "M" },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 py-12">
      {stats.map((stat, index) => (
        <Counter key={index} {...stat} />
      ))}
    </div>
  );
};

export default StatsCounter;
