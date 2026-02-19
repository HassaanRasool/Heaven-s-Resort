"use client";

import Link from "next/link";
import { CheckCircle, Home, User } from "lucide-react";
import { motion } from "framer-motion";

export default function BookingSuccessPage() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full text-center"
      >
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-12 h-12 text-green-600" />
        </div>
        
        <h1 className="text-3xl font-serif font-bold text-gray-900 mb-2">Booking Confirmed!</h1>
        <p className="text-gray-500 mb-8">Thank you for choosing Heavens Resort. We have sent a confirmation email to your inbox.</p>
        
        <div className="space-y-3">
          <Link 
            href="/dashboard"
            className="block w-full py-3 bg-gold-600 text-white font-bold rounded-lg hover:bg-gold-700 transition"
          >
            View My Booking
          </Link>
          <Link 
            href="/"
            className="block w-full py-3 bg-gray-100 text-gray-700 font-bold rounded-lg hover:bg-gray-200 transition"
          >
            Return Home
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
