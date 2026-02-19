"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { rooms } from "@/lib/data";
import { ArrowRight, Users, Maximize } from "lucide-react";


export default function RoomsPage() {
  return (
    <div className="pt-24 pb-20 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="container mx-auto px-6 mb-16 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6"
        >
          Our Accommodations
        </motion.h1>
        <motion.p
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.1 }}
           className="text-lg text-gray-600 max-w-2xl mx-auto"
        >
          Discover our collection of luxury suites and villas, each designed to provide an oasis of calm and comfort.
        </motion.p>
      </div>

      {/* Grid */}
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rooms.map((room, index) => (
            <RoomListCard key={room.id} room={room} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
}

function RoomListCard({ room, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col h-full"
    >
      <div className="relative h-64 overflow-hidden">
        <Image
          src={room.images[0]}
          alt={room.title}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-gold-700 uppercase tracking-wide">
          From ${room.price}
        </div>
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-gray-900 mb-2">{room.title}</h3>
        <p className="text-sm text-gray-500 line-clamp-2 mb-4 flex-grow">{room.description}</p>
        
        <div className="flex items-center space-x-4 mb-6 text-xs text-gray-400 font-medium">
          <div className="flex items-center">
            <Users className="w-4 h-4 mr-1 text-gold-500" /> {room.guests} Guests
          </div>
           <div className="flex items-center">
            <Maximize className="w-4 h-4 mr-1 text-gold-500" /> {room.size}
          </div>
        </div>

        <Link
          href={`/rooms/${room.slug}`}
          className="w-full mt-auto flex items-center justify-center py-3 border border-gold-200 text-gold-700 font-semibold rounded-lg hover:bg-gold-600 hover:text-white hover:border-transparent transition-all duration-300"
        >
          View Details
        </Link>
      </div>
    </motion.div>
  );
}
