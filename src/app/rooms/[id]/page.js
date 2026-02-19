"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams, notFound } from "next/navigation";
import { rooms } from "@/lib/data";
import { Users, Maximize, Check, Calendar, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function RoomDetailPage() {
  const { id } = useParams(); // Using 'id' as the slug from the URL
  const room = rooms.find((r) => r.slug === id);
  const [activeImage, setActiveImage] = useState(room?.images[0]);

  if (!room) {
    return <div className="min-h-screen flex items-center justify-center">Room not found</div>;
  }

  return (
    <div className="pt-24 pb-20 bg-white min-h-screen">
      <div className="container mx-auto px-6">
        <Link href="/rooms" className="inline-flex items-center text-gray-500 hover:text-gold-600 mb-8 transition">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Rooms
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Gallery Side */}
          <div className="space-y-4">
            <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               className="relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden shadow-lg"
            >
              <Image 
                src={activeImage || room.images[0]} 
                alt={room.title} 
                fill 
                className="object-cover"
                priority
              />
            </motion.div>
            <div className="flex space-x-4 overflow-x-auto pb-2">
              {room.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(img)}
                  className={cn(
                    "relative w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden border-2 transition-all",
                    activeImage === img ? "border-gold-600 ring-2 ring-gold-100" : "border-transparent opacity-70 hover:opacity-100"
                  )}
                >
                  <Image src={img} alt={`${room.title} ${idx}`} fill className="object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Details Side */}
          <div className="flex flex-col">
             <motion.div
               initial={{ opacity: 0, x: 20 }}
               animate={{ opacity: 1, x: 0 }}
             >
              <h1 className="text-4xl font-serif font-bold text-gray-900 mb-4">{room.title}</h1>
              <div className="flex items-center space-x-6 text-gray-500 text-sm mb-8 border-b border-gray-100 pb-8">
                <span className="flex items-center"><Users className="w-4 h-4 mr-2 text-gold-500" /> {room.guests} Guests</span>
                <span className="flex items-center"><Maximize className="w-4 h-4 mr-2 text-gold-500" /> {room.size}</span>
              </div>
              
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Description</h3>
                <p className="text-gray-600 leading-relaxed font-light">{room.description}</p>
              </div>

              <div className="mb-10">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Amenities</h3>
                <div className="grid grid-cols-2 gap-y-3 gap-x-4">
                  {room.amenities.map((amenity) => (
                    <div key={amenity} className="flex items-center text-gray-600 text-sm">
                      <Check className="w-4 h-4 text-green-500 mr-2" />
                      {amenity}
                    </div>
                  ))}
                </div>
              </div>

              {/* Booking Card */}
              <div className="mt-auto bg-gray-50 p-6 rounded-xl border border-gray-100">
                <div className="flex justify-between items-center mb-6">
                  <div>
                    <span className="text-3xl font-bold text-gold-700">${room.price}</span>
                    <span className="text-gray-400 text-sm"> / night</span>
                  </div>
                </div>
                <Link
                  href={`/book?room=${room.slug}`}
                  className="w-full block text-center bg-gray-900 text-white font-bold py-4 rounded-lg hover:bg-gold-600 transition-colors duration-300"
                >
                  Book This Room
                </Link>
                <p className="text-xs text-center text-gray-400 mt-3">No payments charged yet. Check availability.</p>
              </div>
             </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
