"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

export default function WellnessPage() {
  return (
    <div className="pt-24 pb-20 bg-white min-h-screen">
       {/* Hero */}
      <div className="container mx-auto px-6 text-center mb-16">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6"
        >
          Sanctuary Spa & Wellness
        </motion.h1>
         <motion.p
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.1 }}
           className="text-lg text-gray-600 max-w-2xl mx-auto"
        >
          Rejuvenate your mind, body, and soul. Experience holistic treatments inspired by ancient traditions in a serene setting.
        </motion.p>
      </div>

       <div className="container mx-auto px-6">
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
               <motion.div 
                 initial={{ opacity: 0, x: -30 }}
                 whileInView={{ opacity: 1, x: 0 }}
                 viewport={{ once: true }}
                 className="space-y-8"
               >
                   <h2 className="text-3xl font-serif font-bold text-gray-900">Signature Treatments</h2>
                   <p className="text-gray-600 leading-relaxed">
                       Our expert therapists use organic, locally-sourced ingredients to create personalized journeys of relaxation. From deep tissue massages to revitalizing facials, every treatment is designed to restore balance.
                   </p>
                   <ul className="space-y-4">
                       <TreatmentItem name="Aromatherapy Massage" duration="60 / 90 min" price="$120 / $160" />
                       <TreatmentItem name="Volcanic Stone Therapy" duration="75 min" price="$150" />
                       <TreatmentItem name="Hydrating Facial" duration="60 min" price="$130" />
                       <TreatmentItem name="Full Body Scrub & Wrap" duration="90 min" price="$180" />
                   </ul>
                   <button className="px-8 py-3 bg-gray-900 text-white font-bold rounded-lg hover:bg-gold-600 transition shadow-lg">
                       Book Appointment
                   </button>
               </motion.div>
                <motion.div 
                 initial={{ opacity: 0, x: 30 }}
                 whileInView={{ opacity: 1, x: 0 }}
                 viewport={{ once: true }}
                 className="relative h-[600px] rounded-3xl overflow-hidden shadow-2xl"
               >
                 <Image 
                    src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=2070&auto=format&fit=crop" 
                    alt="Spa Treatment" 
                    fill 
                    className="object-cover" 
                 />
               </motion.div>
           </div>
           
           <div className="bg-gold-50 rounded-3xl p-12 lg:p-20 text-center relative overflow-hidden">
                <div className="relative z-10 max-w-3xl mx-auto space-y-6">
                    <h2 className="text-3xl font-serif font-bold text-gray-900">Yoga & Mindfulness</h2>
                    <p className="text-gray-600">
                        Join our daily sunrise yoga sessions on the infinity deck or book private meditation classes to find your inner peace. Complimentary for all resort guests.
                    </p>
                </div>
                {/* Decorative background element could go here */}
           </div>
       </div>
    </div>
  );
}

function TreatmentItem({ name, duration, price }) {
    return (
        <li className="flex justify-between items-center border-b border-gray-100 pb-4">
            <div>
                <h4 className="font-bold text-gray-900">{name}</h4>
                <span className="text-sm text-gray-500">{duration}</span>
            </div>
            <span className="font-serif text-gold-700 font-bold">{price}</span>
        </li>
    );
}
