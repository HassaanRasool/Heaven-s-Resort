"use client";

import { motion } from "framer-motion";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white">
      <div className="relative">
        <motion.div
           animate={{
             scale: [1, 1.2, 1],
             opacity: [1, 0.5, 1],
           }}
           transition={{
             duration: 2,
             repeat: Infinity,
             ease: "easeInOut",
           }}
           className="w-16 h-16 border-4 border-gold-200 rounded-full"
        />
        <motion.div 
           animate={{
            rotate: 360,
           }}
           transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "linear",
           }}
           className="absolute inset-0 w-16 h-16 border-4 border-t-gold-600 border-r-transparent border-b-transparent border-l-transparent rounded-full"
        />
      </div>
    </div>
  );
}
