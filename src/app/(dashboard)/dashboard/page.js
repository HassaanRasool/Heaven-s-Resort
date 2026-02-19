"use client";

import { motion } from "framer-motion";
import { bookings } from "@/lib/data"; // We will add mock bookings later or use empty entitlement
import { Calendar, MapPin, Clock } from "lucide-react";

export default function UserDashboard() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
           <h1 className="text-3xl font-serif font-bold text-gray-900">My Bookings</h1>
           <p className="text-gray-500 mt-1">Manage your upcoming and past stays.</p>
        </div>
      </div>

      <div className="grid gap-6">
        {/* Mock Booking Card */}
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col md:flex-row gap-6"
        >
             <div className="h-48 md:h-auto md:w-64 bg-gray-200 rounded-lg relative overflow-hidden shrink-0">
               {/* Use a real image logic here later */}
               <div className="absolute inset-0 bg-gold-100 flex items-center justify-center text-gold-400">
                   Image
               </div>
             </div>
             <div className="flex-1 flex flex-col">
                 <div className="flex justify-between items-start mb-4">
                     <div>
                         <span className="inline-block px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full mb-2">CONFIRMED</span>
                         <h3 className="text-xl font-bold text-gray-900">Ocean View Suite</h3>
                     </div>
                     <span className="text-sm text-gray-500">Booking #12345</span>
                 </div>
                 
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                     <div className="flex items-center text-gray-600 text-sm">
                         <Calendar className="w-4 h-4 mr-2 text-gold-500" />
                         <span>Oct 24 - Oct 28, 2026</span>
                     </div>
                      <div className="flex items-center text-gray-600 text-sm">
                         <Clock className="w-4 h-4 mr-2 text-gold-500" />
                         <span>4 Nights</span>
                     </div>
                      <div className="flex items-center text-gray-600 text-sm">
                         <MapPin className="w-4 h-4 mr-2 text-gold-500" />
                         <span>Heavens Resort, Sky Valley</span>
                     </div>
                 </div>
                 
                 <div className="mt-auto flex justify-between items-center border-t border-gray-100 pt-4">
                     <span className="font-bold text-lg text-gray-900">$1,800.00</span>
                     <button className="text-sm font-semibold text-gray-500 hover:text-gray-900 transition">View Receipt</button>
                 </div>
             </div>
        </motion.div>
        
        {/* Empty State */}
         <div className="text-center py-16 bg-white rounded-xl border border-dashed border-gray-200">
            <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900">No more upcoming bookings</h3>
            <p className="text-gray-500 text-sm mb-6">Time to plan your next escape?</p>
            <a href="/book" className="text-gold-600 font-semibold hover:text-gold-700">Book a Stay</a>
         </div>
      </div>
    </div>
  );
}
