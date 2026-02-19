"use client";

import { Save } from "lucide-react";

export default function AdminSettingsPage() {
    return (
        <div className="max-w-2xl">
            <h1 className="text-2xl font-bold text-gray-900 mb-6">Settings</h1>
            
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 space-y-8">
                 {/* General Settings */}
                 <div>
                     <h2 className="text-lg font-semibold text-gray-900 mb-4 border-b border-gray-100 pb-2">General Information</h2>
                     <div className="space-y-4">
                         <div>
                             <label className="block text-sm font-medium text-gray-700 mb-1">Resort Name</label>
                             <input type="text" defaultValue="Heavens Resort" className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm outline-none focus:ring-1 focus:ring-gold-500" />
                         </div>
                         <div>
                             <label className="block text-sm font-medium text-gray-700 mb-1">Contact Email</label>
                             <input type="email" defaultValue="concierge@heavensresort.com" className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm outline-none focus:ring-1 focus:ring-gold-500" />
                         </div>
                     </div>
                 </div>

                 {/* Payment Settings */}
                 <div>
                     <h2 className="text-lg font-semibold text-gray-900 mb-4 border-b border-gray-100 pb-2">Payment Configuration</h2>
                     <div className="space-y-4">
                         <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                             <div>
                                 <h3 className="font-medium text-gray-900">Payoneer Integration</h3>
                                 <p className="text-sm text-gray-500">Linked to: muhammadhassaanrasool@gmail.com</p>
                             </div>
                             <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full">Active</span>
                         </div>
                         <div>
                             <label className="block text-sm font-medium text-gray-700 mb-1">Currency</label>
                             <select className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm outline-none focus:ring-1 focus:ring-gold-500">
                                 <option>USD ($)</option>
                                 <option>EUR (€)</option>
                                 <option>GBP (£)</option>
                             </select>
                         </div>
                     </div>
                 </div>

                 {/* Notifications */}
                 <div>
                     <h2 className="text-lg font-semibold text-gray-900 mb-4 border-b border-gray-100 pb-2">Notifications</h2>
                     <div className="space-y-3">
                         <label className="flex items-center">
                             <input type="checkbox" defaultChecked className="w-4 h-4 text-gold-600 rounded border-gray-300 focus:ring-gold-500" />
                             <span className="ml-3 text-sm text-gray-700">Email me when a new booking is made</span>
                         </label>
                         <label className="flex items-center">
                             <input type="checkbox" className="w-4 h-4 text-gold-600 rounded border-gray-300 focus:ring-gold-500" />
                             <span className="ml-3 text-sm text-gray-700">Email me daily revenue reports</span>
                         </label>
                     </div>
                 </div>

                 <div className="pt-4">
                     <button className="flex items-center justify-center px-6 py-2 bg-gold-600 text-white font-medium rounded-lg hover:bg-gold-700 transition w-full md:w-auto">
                         <Save className="w-4 h-4 mr-2" />
                         Save Changes
                     </button>
                 </div>
            </div>
        </div>
    );
}
