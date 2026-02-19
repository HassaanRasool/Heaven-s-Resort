"use client";

import { User, Mail, Phone, MapPin } from "lucide-react";

export default function UserProfilePage() {
    return (
        <div className="max-w-2xl">
            <h1 className="text-2xl font-bold text-gray-900 mb-6">My Profile</h1>
            
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                {/* Header/Cover */}
                <div className="h-32 bg-gold-600 relative">
                     <div className="absolute -bottom-10 left-8">
                         <div className="w-20 h-20 rounded-full bg-white p-1 shadow-lg">
                             <div className="w-full h-full rounded-full bg-gray-200 flex items-center justify-center">
                                 <User className="w-10 h-10 text-gray-400" />
                             </div>
                         </div>
                     </div>
                </div>
                
                <div className="pt-14 px-8 pb-8">
                    <h2 className="text-xl font-bold text-gray-900">John Doe</h2>
                    <p className="text-gray-500 text-sm">Member since Jan 2026</p>
                    
                    <div className="mt-8 space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Full Name</label>
                                <div className="flex items-center px-4 py-3 bg-gray-50 rounded-lg text-sm text-gray-900">
                                    <User className="w-4 h-4 text-gray-400 mr-3" />
                                    John Doe
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Email Address</label>
                                <div className="flex items-center px-4 py-3 bg-gray-50 rounded-lg text-sm text-gray-900">
                                    <Mail className="w-4 h-4 text-gray-400 mr-3" />
                                    john.doe@example.com
                                </div>
                            </div>
                             <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Phone Number</label>
                                <div className="flex items-center px-4 py-3 bg-gray-50 rounded-lg text-sm text-gray-900">
                                    <Phone className="w-4 h-4 text-gray-400 mr-3" />
                                    +1 (555) 000-0000
                                </div>
                            </div>
                             <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Address</label>
                                <div className="flex items-center px-4 py-3 bg-gray-50 rounded-lg text-sm text-gray-900">
                                    <MapPin className="w-4 h-4 text-gray-400 mr-3" />
                                    New York, USA
                                </div>
                            </div>
                        </div>
                        
                        <div className="pt-6 border-t border-gray-100 flex justify-end">
                            <button className="px-6 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50 mr-3">
                                Change Password
                            </button>
                            <button className="px-6 py-2 bg-gold-600 text-white rounded-lg text-sm font-medium hover:bg-gold-700">
                                Edit Profile
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
