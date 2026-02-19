"use client";

import { useState } from "react";
import { Search, Filter, MoreHorizontal, CheckCircle, XCircle } from "lucide-react";

export default function AdminBookingsPage() {
    // Mock bookings data
    const bookings = [
        { id: "BK-7829", guest: "Sarah Johnson", room: "Ocean View Suite", checkIn: "Oct 24, 2026", checkOut: "Oct 28, 2026", status: "Confirmed", total: "$1,800" },
        { id: "BK-7830", guest: "Michael Liu", room: "Mountain Villa", checkIn: "Nov 02, 2026", checkOut: "Nov 05, 2026", status: "Pending", total: "$2,250" },
        { id: "BK-7831", guest: "Emma Davis", room: "Garden Bungalow", checkIn: "Dec 12, 2026", checkOut: "Dec 15, 2026", status: "Cancelled", total: "$1,050" },
        { id: "BK-7832", guest: "James Wilson", room: "Royal Penthouse", checkIn: "Jan 05, 2027", checkOut: "Jan 10, 2027", status: "Confirmed", total: "$6,000" },
    ];

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <h1 className="text-2xl font-bold text-gray-900">Bookings Management</h1>
                <div className="flex gap-2">
                     <button className="flex items-center px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium hover:bg-gray-50">
                        <Filter className="w-4 h-4 mr-2" />
                        Filter
                     </button>
                     <button className="flex items-center px-4 py-2 bg-gold-600 text-white rounded-lg text-sm font-medium hover:bg-gold-700">
                        Export CSV
                     </button>
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                 <div className="p-4 border-b border-gray-100">
                    <div className="relative max-w-sm">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <input 
                            type="text" 
                            placeholder="Search bookings..." 
                            className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:ring-1 focus:ring-gold-500 outline-none" 
                        />
                    </div>
                 </div>

                 <div className="overflow-x-auto">
                     <table className="w-full text-sm text-left">
                         <thead className="text-xs text-gray-500 uppercase bg-gray-50 border-b border-gray-100">
                             <tr>
                                 <th className="px-6 py-3">Booking ID</th>
                                 <th className="px-6 py-3">Guest</th>
                                 <th className="px-6 py-3">Room</th>
                                 <th className="px-6 py-3">Dates</th>
                                 <th className="px-6 py-3">Total</th>
                                 <th className="px-6 py-3">Status</th>
                                 <th className="px-6 py-3 text-right">Actions</th>
                             </tr>
                         </thead>
                         <tbody>
                             {bookings.map((booking) => (
                                 <tr key={booking.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition">
                                     <td className="px-6 py-4 font-medium text-gray-900">{booking.id}</td>
                                     <td className="px-6 py-4 text-gray-600">{booking.guest}</td>
                                     <td className="px-6 py-4 text-gray-600">{booking.room}</td>
                                     <td className="px-6 py-4 text-gray-500">
                                         <div className="flex flex-col text-xs">
                                             <span>In: {booking.checkIn}</span>
                                             <span>Out: {booking.checkOut}</span>
                                         </div>
                                     </td>
                                     <td className="px-6 py-4 font-semibold text-gray-900">{booking.total}</td>
                                     <td className="px-6 py-4">
                                         <StatusBadge status={booking.status} />
                                     </td>
                                     <td className="px-6 py-4 text-right">
                                         <button className="text-gray-400 hover:text-gray-600">
                                             <MoreHorizontal className="w-4 h-4" />
                                         </button>
                                     </td>
                                 </tr>
                             ))}
                         </tbody>
                     </table>
                 </div>
                 
                 {/* Pagination Mock */}
                 <div className="p-4 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
                     <span>Showing 1-4 of 48 bookings</span>
                     <div className="flex gap-1">
                         <button className="px-3 py-1 border border-gray-200 rounded hover:bg-gray-50 disabled:opacity-50">Prev</button>
                         <button className="px-3 py-1 border border-gray-200 rounded hover:bg-gray-50">Next</button>
                     </div>
                 </div>
            </div>
        </div>
    );
}

function StatusBadge({ status }) {
    const styles = {
        Confirmed: "bg-green-100 text-green-700",
        Pending: "bg-yellow-100 text-yellow-700",
        Cancelled: "bg-red-100 text-red-700",
    };
    
    return (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${styles[status] || "bg-gray-100 text-gray-600"}`}>
            {status}
        </span>
    );
}
