"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Utensils, Coffee, Wine, Clock } from "lucide-react";


export default function DiningPage() {
  return (
    <div className="pt-24 pb-20 bg-gray-50 min-h-screen">
      {/* Hero */}
      <div className="container mx-auto px-6 text-center mb-16">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6"
        >
          Culinary Excellence
        </motion.h1>
         <motion.p
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.1 }}
           className="text-lg text-gray-600 max-w-2xl mx-auto"
        >
          Embark on a gastronomic journey with our world-class dining options, featuring locally sourced ingredients and panoramic views.
        </motion.p>
      </div>

      {/* Restaurant Showcase */}
      <div className="container mx-auto px-6 space-y-20">
        <RestaurantSection 
            title="The Sky Lounge"
            description="Perched at the highest peak, The Sky Lounge offers exquisite fine dining with a breathtaking 360-degree view. Enjoy our signature tasting menu paired with rare wines."
            image="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop"
            features={["Fine Dining", "Sunset Views", "Wine Cellar"]}
            schedule="Dinner: 6:00 PM - 11:00 PM"
            reversed={false}
        />
        <RestaurantSection 
            title="Azure Coastal Grill"
            description="A relaxed beachfront setting serving the freshest seafood and Mediterranean inspired dishes. Perfect for a casual lunch or a romantic dinner by the waves."
            image="https://images.unsplash.com/photo-1505299344687-99079f3dbb46?q=80&w=1974&auto=format&fit=crop"
            features={["Ocean Front", "Fresh Seafood", "Cocktail Bar"]}
            schedule="Lunch & Dinner: 12:00 PM - 10:00 PM"
            reversed={true}
        />
        <RestaurantSection 
            title="Cafe Horizon"
            description="Start your day with our gourmet breakfast buffet or enjoy artisanal coffee and pastries throughout the day in this sun-drenched sanctuary."
            image="https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2047&auto=format&fit=crop"
            features={["Breakfast Buffet", "Specialty Coffee", "Patio Seating"]}
            schedule="Breakfast & Light Bites: 7:00 AM - 5:00 PM"
            reversed={false}
        />
      </div>
    </div>
  );
}

function RestaurantSection({ title, description, image, features, schedule, reversed }) {
    return (
        <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`flex flex-col ${reversed ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-10 items-center bg-white rounded-3xl p-8 shadow-sm border border-gray-100`}
        >
            <div className="w-full lg:w-1/2 relative h-[300px] lg:h-[400px] rounded-2xl overflow-hidden">
                <Image src={image} alt={title} fill className="object-cover hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="w-full lg:w-1/2 space-y-6">
                <h2 className="text-3xl font-serif font-bold text-gray-900">{title}</h2>
                <p className="text-gray-600 leading-relaxed">{description}</p>
                
                <div className="flex flex-wrap gap-4">
                    {features.map(f => (
                         <span key={f} className="text-sm font-medium px-3 py-1 bg-gold-50 text-gold-700 rounded-full border border-gold-100">
                            {f}
                         </span>
                    ))}
                </div>

                <div className="flex items-center text-sm text-gray-500 pt-4 border-t border-gray-100">
                    <Clock className="w-4 h-4 mr-2" />
                    {schedule}
                </div>
            </div>
        </motion.div>
    );
}
