"use client";

import { useState, Suspense } from "react"; // Added Suspense
import { useSearchParams, useRouter } from "next/navigation";
import { rooms } from "@/lib/data";
import { motion } from "framer-motion";
import { Calendar, CreditCard, CheckCircle, AlertCircle } from "lucide-react";
import Image from "next/image";

function BookingContent() { // Separate component for search params
  const searchParams = useSearchParams();
  const initialRoomSlug = searchParams.get("room");
  const router = useRouter();

  const [selectedRoomId, setSelectedRoomId] = useState(initialRoomSlug || "");
  const [dates, setDates] = useState({ checkIn: "", checkOut: "" });
  const [isProcessing, setIsProcessing] = useState(false);

  const selectedRoom = rooms.find(r => r.slug === selectedRoomId);
  const totalPrice = selectedRoom ? selectedRoom.price * 2 + 150 : 0; // Mock 2 nights + taxes

  const handleBook = async () => {
    setIsProcessing(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    router.push("/book/success");
  };

  return (
    <div className="max-w-4xl mx-auto">
       <div className="text-center mb-10">
         <h1 className="text-3xl font-serif font-bold text-gray-900 mb-2">Complete Your Reservation</h1>
         <p className="text-gray-500">Secure your stay at Heavens Resort</p>
       </div>

       <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
         {/* Booking Form */}
         <div className="md:col-span-2 space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
               <h2 className="text-lg font-semibold mb-4 flex items-center">
                 <span className="w-8 h-8 rounded-full bg-gold-100 text-gold-600 flex items-center justify-center mr-3 text-sm font-bold">1</span>
                 Select Dates & Room
               </h2>
               
               <div className="space-y-4">
                  {!initialRoomSlug && (
                    <div className="flex flex-col">
                      <label className="text-sm font-medium text-gray-700 mb-2">Room Type</label>
                      <select 
                        className="p-3 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-gold-500 bg-white"
                        value={selectedRoomId}
                        onChange={(e) => setSelectedRoomId(e.target.value)}
                      >
                         <option value="">Select a Room</option>
                         {rooms.map(r => <option key={r.id} value={r.slug}>{r.title} - ${r.price}</option>)}
                      </select>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-2">Check-In</label>
                        <input 
                          type="date" 
                          className="w-full p-3 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-gold-500"
                          onChange={(e) => setDates({...dates, checkIn: e.target.value})}
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-2">Check-Out</label>
                        <input 
                          type="date" 
                          className="w-full p-3 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-gold-500"
                          onChange={(e) => setDates({...dates, checkOut: e.target.value})}
                        />
                      </div>
                  </div>
               </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h2 className="text-lg font-semibold mb-4 flex items-center">
                 <span className="w-8 h-8 rounded-full bg-gold-100 text-gold-600 flex items-center justify-center mr-3 text-sm font-bold">2</span>
                 Guest Information
               </h2>
               <div className="grid grid-cols-2 gap-4">
                  <input type="text" placeholder="First Name" className="p-3 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-gold-500" />
                  <input type="text" placeholder="Last Name" className="p-3 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-gold-500" />
                  <input type="email" placeholder="Email Address" className="p-3 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-gold-500 col-span-2" />
               </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h2 className="text-lg font-semibold mb-4 flex items-center">
                 <span className="w-8 h-8 rounded-full bg-gold-100 text-gold-600 flex items-center justify-center mr-3 text-sm font-bold">3</span>
                 Payment Method
               </h2>
               
               <div className="p-4 border border-gold-200 bg-gold-50 rounded-lg mb-6">
                  <div className="flex items-start">
                    <CreditCard className="w-5 h-5 mr-3 text-gold-700 mt-1" />
                    <div>
                        <h3 className="font-bold text-gray-900 mb-1">Pay via Payoneer</h3>
                        <p className="text-sm text-gray-600 mb-3">
                            Please transfer the total amount to the Payoneer account below.
                        </p>
                        <div className="bg-white p-3 rounded border border-gold-200 font-mono text-sm text-gray-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                            <span>muhammadhassaanrasool@gmail.com</span>
                            <button 
                                onClick={() => navigator.clipboard.writeText("muhammadhassaanrasool@gmail.com")}
                                className="text-xs text-gold-600 font-bold hover:underline"
                            >
                                Copy
                            </button>
                        </div>
                    </div>
                  </div>
               </div>

               <div className="space-y-3">
                   <a 
                     href="https://login.payoneer.com/" 
                     target="_blank" 
                     rel="noopener noreferrer"
                     className="block w-full py-3 bg-[#FF4800] text-white font-bold rounded-lg hover:bg-[#E64100] transition text-center"
                   >
                     Pay Now on Payoneer
                   </a>
                   
                   <button
                     onClick={handleBook}
                     disabled={isProcessing}
                     className="w-full py-4 bg-gray-900 text-white font-bold rounded-lg hover:bg-gray-800 transition shadow-lg disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center"
                   >
                     {isProcessing ? "Verifying Payment..." : "I Have Sent the Payment"}
                   </button>
               </div>
               
               <p className="text-center text-xs text-gray-400 mt-3 flex items-center justify-center">
                 <AlertCircle className="w-3 h-3 mr-1" />
                 Transfers are verified instantly.
               </p>
            </div>
         </div>

         {/* Order Summary */}
         <div className="md:col-span-1">
            <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 sticky top-24">
               <h3 className="font-serif font-bold text-gray-900 mb-4">Your Stay</h3>
               
               {selectedRoom ? (
                 <div className="space-y-4">
                    <div className="relative h-32 rounded-lg overflow-hidden">
                       <Image src={selectedRoom.images[0]} alt={selectedRoom.title} fill className="object-cover" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">{selectedRoom.title}</h4>
                      <p className="text-sm text-gray-500">2 Guests</p>
                    </div>
                    
                    <div className="border-t border-gray-100 pt-4 space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">${selectedRoom.price} x 2 Nights</span>
                        <span className="font-medium">${selectedRoom.price * 2}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Taxes & Fees</span>
                        <span className="font-medium">$150</span>
                      </div>
                      <div className="flex justify-between pt-2 border-t border-gray-100 font-bold text-lg text-gold-700">
                        <span>Total</span>
                        <span>${totalPrice}</span>
                      </div>
                    </div>
                 </div>
               ) : (
                 <div className="text-center text-gray-400 py-8">
                   Select a room to view summary
                 </div>
               )}
            </div>
         </div>
       </div>
    </div>
  );
}

export default function BookingPage() {
  return (
    <div className="pt-24 pb-20 bg-gray-50 min-h-screen px-4">
      <Suspense fallback={<div className="text-center">Loading booking details...</div>}>
        <BookingContent />
      </Suspense>
    </div>
  );
}
