"use client";

import Link from "next/link";
import { Plus, Edit, Trash2, Search } from "lucide-react";
import { rooms } from "@/lib/data"; // Mock data
import Image from "next/image";

export default function AdminRoomsPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Manage Rooms</h1>
        <Link
          href="/admin/rooms/new"
          className="flex items-center px-4 py-2 bg-gold-600 text-white rounded-lg hover:bg-gold-700 transition"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add New Room
        </Link>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex gap-4">
           <div className="relative flex-1 max-w-sm">
             <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
             <input 
               type="text" 
               placeholder="Search rooms..." 
               className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:ring-1 focus:ring-gold-500 outline-none" 
             />
           </div>
        </div>

        <table className="w-full text-sm text-left">
          <thead className="text-xs text-gray-500 uppercase bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="px-6 py-3 w-16">Image</th>
              <th className="px-6 py-3">Title</th>
              <th className="px-6 py-3">Price</th>
              <th className="px-6 py-3">Guests</th>
              <th className="px-6 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {rooms.map((room) => (
              <tr key={room.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition">
                <td className="px-6 py-4">
                  <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-gray-100">
                     <Image src={room.images[0]} alt={room.title} fill className="object-cover" />
                  </div>
                </td>
                <td className="px-6 py-4 font-medium text-gray-900">{room.title}</td>
                <td className="px-6 py-4 text-gold-600 font-semibold">${room.price}</td>
                <td className="px-6 py-4 text-gray-500">{room.guests}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-end space-x-3">
                    <button className="text-blue-600 hover:text-blue-800 transition">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button className="text-red-600 hover:text-red-800 transition">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
