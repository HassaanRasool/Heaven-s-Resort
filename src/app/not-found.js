"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center text-center px-4">
      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-9xl font-serif font-bold text-gold-200"
      >
        404
      </motion.h1>
      <motion.p
         initial={{ opacity: 0, y: 20 }}
         animate={{ opacity: 1, y: 0 }}
         transition={{ delay: 0.1 }}
         className="text-2xl font-serif text-gray-900 mt-4 mb-2"
      >
        Page Not Found
      </motion.p>
      <motion.p 
         initial={{ opacity: 0, y: 20 }}
         animate={{ opacity: 1, y: 0 }}
         transition={{ delay: 0.2 }}
         className="text-gray-500 mb-8 max-w-md"
      >
        The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
      </motion.p>
      <motion.div
         initial={{ opacity: 0, y: 20 }}
         animate={{ opacity: 1, y: 0 }}
         transition={{ delay: 0.3 }}
      >
        <Link 
            href="/"
            className="px-8 py-3 bg-gold-600 text-white font-bold rounded-lg hover:bg-gold-700 transition shadow-lg"
        >
            Return Home
        </Link>
      </motion.div>
    </div>
  );
}
