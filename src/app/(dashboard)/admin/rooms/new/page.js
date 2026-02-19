"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Upload, X } from "lucide-react";

export default function AddRoomPage() {
  const [formData, setFormData] = useState({
    title: "",
    price: "",
    guests: "",
    size: "",
    description: "",
    amenities: "",
  });
  const [images, setImages] = useState([]);

  const handleImageUpload = (e) => {
    // Mock image upload preview
    const files = Array.from(e.target.files);
    const newImages = files.map(file => URL.createObjectURL(file));
    setImages([...images, ...newImages]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitting room:", { ...formData, images });
    // logic to save to DB would go here
  };

  return (
    <div className="max-w-4xl mx-auto pb-10">
      <div className="mb-6">
        <Link href="/admin/rooms" className="text-gray-500 hover:text-gray-900 flex items-center text-sm mb-4">
          <ArrowLeft className="w-4 h-4 mr-1" /> Back to List
        </Link>
        <h1 className="text-2xl font-bold text-gray-900">Add New Room</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 space-y-6">
           <h2 className="text-lg font-semibold border-b border-gray-100 pb-4">Basic Information</h2>
           
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div>
               <label className="block text-sm font-medium text-gray-700 mb-2">Room Title</label>
               <input
                 type="text"
                 className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-gold-500 outline-none"
                 placeholder="e.g. Ocean View Suite"
                 value={formData.title}
                 onChange={e => setFormData({...formData, title: e.target.value})}
               />
             </div>
             <div>
               <label className="block text-sm font-medium text-gray-700 mb-2">Price per Night ($)</label>
               <input
                 type="number"
                 className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-gold-500 outline-none"
                 placeholder="e.g. 450"
                 value={formData.price}
                 onChange={e => setFormData({...formData, price: e.target.value})}
               />
             </div>
             <div>
               <label className="block text-sm font-medium text-gray-700 mb-2">Max Guests</label>
               <input
                 type="number"
                 className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-gold-500 outline-none"
                 placeholder="e.g. 2"
                 value={formData.guests}
                 onChange={e => setFormData({...formData, guests: e.target.value})}
               />
             </div>
              <div>
               <label className="block text-sm font-medium text-gray-700 mb-2">Size (sqm)</label>
               <input
                 type="text"
                 className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-gold-500 outline-none"
                 placeholder="e.g. 65 sqm"
                 value={formData.size}
                 onChange={e => setFormData({...formData, size: e.target.value})}
               />
             </div>
           </div>

           <div>
             <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
             <textarea
               rows={4}
               className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-gold-500 outline-none"
               placeholder="Describe the room..."
               value={formData.description}
               onChange={e => setFormData({...formData, description: e.target.value})}
             />
           </div>

            <div>
             <label className="block text-sm font-medium text-gray-700 mb-2">Amenities (comma separated)</label>
             <input
               type="text"
               className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-gold-500 outline-none"
               placeholder="e.g. Ocean View, King Bed, Wi-Fi"
               value={formData.amenities}
               onChange={e => setFormData({...formData, amenities: e.target.value})}
             />
           </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 space-y-6">
           <h2 className="text-lg font-semibold border-b border-gray-100 pb-4">Images</h2>
           
           <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
             {images.map((img, idx) => (
                <div key={idx} className="relative aspect-square rounded-lg overflow-hidden bg-gray-100">
                    <Image src={img} alt="Preview" fill className="object-cover" />
                    <button 
                      type="button"
                      onClick={() => setImages(images.filter((_, i) => i !== idx))}
                      className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600"
                    >
                        <X className="w-3 h-3" />
                    </button>
                </div>
             ))}
             
             <label className="flex flex-col items-center justify-center aspect-square rounded-lg border-2 border-dashed border-gray-300 cursor-pointer hover:border-gold-500 hover:bg-gold-50 transition">
               <Upload className="w-6 h-6 text-gray-400 mb-2" />
               <span className="text-sm text-gray-500">Upload Image</span>
               <input type="file" multiple className="hidden" onChange={handleImageUpload} />
             </label>
           </div>
        </div>

        <div className="flex justify-end pt-4">
           <button
             type="button"
             className="px-6 py-3 mr-4 text-gray-600 hover:text-gray-900 font-medium"
           >
             Cancel
           </button>
           <button
             type="submit"
             className="px-8 py-3 bg-gold-600 text-white font-bold rounded-lg hover:bg-gold-700 transition shadow-lg shadow-gold-900/20"
           >
             Create Room
           </button>
        </div>
      </form>
    </div>
  );
}
