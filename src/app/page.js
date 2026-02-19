"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Star, Wifi, Coffee, MapPin, Calendar } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen min-h-[800px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
             src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=2070&auto=format&fit=crop"
             alt="Luxury Resort Background"
             fill
             className="object-cover brightness-50"
             priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />
        </div>

        <div className="relative z-10 container mx-auto px-6 text-center text-white space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="text-gold-300 font-medium tracking-[0.2em] uppercase mb-4 text-sm md:text-base">
              Welcome to Paradise
            </h2>
            <h1 className="text-5xl md:text-7xl font-serif font-bold leading-tight mb-6">
              Heavens Resort
            </h1>
            <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto font-light leading-relaxed">
              Escape to a world where luxury meets nature. Experience an unforgettable stay above the clouds.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col md:flex-row items-center justify-center gap-4 mt-8"
          >
            <Link
              href="/rooms"
              className="px-8 py-4 bg-gold-600 text-white font-semibold rounded-full hover:bg-gold-700 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-gold-900/20"
            >
              Explore Rooms
            </Link>
            <Link
              href="/book"
              className="px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/30 text-white font-semibold rounded-full hover:bg-white hover:text-gray-900 transition-all duration-300"
            >
              Book Your Stay
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4">World-Class Amenities</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">We provide the highest standard of services to ensure your stay is comfortable and memorable.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <FeatureCard
              icon={Star}
              title="5-Star Experience"
              description="Award-winning service and facilities designed for your ultimate comfort."
            />
            <FeatureCard
              icon={Coffee}
              title="Fine Dining"
              description="Savor exquisite culinary masterpieces prepared by our world-renowned chefs."
            />
            <FeatureCard
              icon={Wifi}
              title="High-Speed Wi-Fi"
              description="Stay connected with complimentary high-speed internet access throughout the resort."
            />
          </div>
        </div>
      </section>

      {/* Room Showcase (Mock) */}
      <section className="py-24 bg-gold-50">
        <div className="container mx-auto px-6">
           <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div className="max-w-xl">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4">Luxurious Accommodations</h2>
              <p className="text-gray-600">Choose from our selection of premium suites and villas, each offering breathtaking views.</p>
            </div>
            <Link href="/rooms" className="hidden md:flex items-center text-gold-700 font-semibold hover:text-gold-800 transition group mt-4 md:mt-0">
              View All Rooms <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <RoomCard
              image="https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=2070&auto=format&fit=crop"
              title="Ocean View Suite"
              price="$450"
              guests="2 Guests"
            />
            <RoomCard
              image="https://images.unsplash.com/photo-1570129477492-45c003edd2be?q=80&w=870&auto=format&fit=crop"
              title="Mountain Villa"
              price="$750"
              guests="4 Guests"
            />
            <RoomCard
              image="https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=2025&auto=format&fit=crop"
              title="Royal Penthouse"
              price="$1,200"
              guests="6 Guests"
            />
          </div>
           <Link href="/rooms" className="md:hidden flex items-center justify-center text-gold-700 font-semibold hover:text-gold-800 transition group mt-8">
              View All Rooms <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
        </div>
      </section>

      {/* Booking CTA */}
      <section className="py-24 relative overflow-hidden bg-gray-900 text-white">
        <div className="absolute inset-0 opacity-20">
           <Image
             src="https://images.unsplash.com/photo-1530053969600-caed2596d242?q=80&w=774&auto=format&fit=crop"
             alt="Pool Texture"
             fill
             className="object-cover"
          />
        </div>
        <div className="relative z-10 container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">Ready for your Dream Vacation?</h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-10">Book your stay at Heavens Resort today and get exclusive access to our premium benefits.</p>
          <Link
            href="/book"
            className="inline-flex items-center px-10 py-5 bg-gold-600 text-white font-bold rounded-full text-lg hover:bg-gold-700 transition shadow-lg shadow-gold-900/30"
          >
            Check Availability <Calendar className="ml-3 w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon: Icon, title, description }) {
  return (
    <div className="flex flex-col items-center text-center space-y-4 p-8 rounded-2xl bg-gray-50 hover:bg-white hover:shadow-xl transition-all duration-300 border border-transparent hover:border-gold-100 group">
      <div className="w-16 h-16 rounded-full bg-gold-100 flex items-center justify-center text-gold-600 group-hover:bg-gold-600 group-hover:text-white transition-colors duration-300">
        <Icon className="w-8 h-8" />
      </div>
      <h3 className="text-xl font-bold text-gray-900">{title}</h3>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </div>
  );
}

function RoomCard({ image, title, price, guests }) {
  return (
    <div className="group rounded-xl overflow-hidden bg-white shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
      <div className="relative h-64 overflow-hidden">
        <Image src={image} alt={title} fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
        <p className="text-sm text-gray-500 mb-4 flex items-center">
            <span className="w-2 h-2 rounded-full bg-gold-500 mr-2"></span>
            {guests}
        </p>
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <p className="text-gold-700 font-bold text-lg">{price} <span className="text-xs text-gray-400 font-normal">/ night</span></p>
          <Link href={"/rooms"} className="text-sm font-semibold text-gray-900 underline decoration-gold-400 underline-offset-4 group-hover:text-gold-700 transition">View more</Link>
        </div>
      </div>
    </div>
  );
}
