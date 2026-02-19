"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="pt-24 pb-20 bg-gray-50 min-h-screen">
       <div className="container mx-auto px-6">
           <div className="text-center mb-16">
                <motion.h1 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-4xl font-serif font-bold text-gray-900 mb-4"
                >
                    Get in Touch
                </motion.h1>
                <p className="text-gray-500">We are here to assist you with any inquiries or special requests.</p>
           </div>

           <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
               {/* Contact Info */}
               <div className="space-y-6">
                   <ContactCard 
                        icon={Phone} 
                        title="Phone" 
                        info="+1 (555) 123-4567" 
                        subInfo="Available 24/7" 
                   />
                    <ContactCard 
                        icon={Mail} 
                        title="Email" 
                        info="concierge@heavensresort.com" 
                        subInfo="Response within 2 hours" 
                   />
                    <ContactCard 
                        icon={MapPin} 
                        title="Location" 
                        info="123 Paradise Lane" 
                        subInfo="Sky Valley, Luxury District" 
                   />
               </div>

               {/* Form */}
               <motion.div 
                 initial={{ opacity: 0, y: 20 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ delay: 0.2 }}
                 className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 p-8 md:p-10"
               >
                   <h2 className="text-2xl font-bold text-gray-900 mb-6">Send us a Message</h2>
                   <form className="space-y-6">
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                           <div>
                               <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                               <input type="text" className="w-full px-4 py-3 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-gold-500" placeholder="John" />
                           </div>
                           <div>
                               <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                               <input type="text" className="w-full px-4 py-3 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-gold-500" placeholder="Doe" />
                           </div>
                       </div>
                       <div>
                           <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                           <input type="email" className="w-full px-4 py-3 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-gold-500" placeholder="you@example.com" />
                       </div>
                       <div>
                           <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                           <textarea rows={5} className="w-full px-4 py-3 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-gold-500" placeholder="How can we help you?"></textarea>
                       </div>
                       <button className="w-full bg-gold-600 text-white font-bold py-4 rounded-lg hover:bg-gold-700 transition flex items-center justify-center">
                           Send Message <Send className="ml-2 w-4 h-4" />
                       </button>
                   </form>
               </motion.div>
           </div>
       </div>
    </div>
  );
}

function ContactCard({ icon: Icon, title, info, subInfo }) {
    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-start space-x-4">
            <div className="w-12 h-12 rounded-full bg-gold-50 flex items-center justify-center text-gold-600 flex-shrink-0">
                <Icon className="w-6 h-6" />
            </div>
            <div>
                <h3 className="font-bold text-gray-900 mb-1">{title}</h3>
                <p className="text-gray-800 font-medium">{info}</p>
                <p className="text-sm text-gray-400">{subInfo}</p>
            </div>
        </div>
    );
}
