"use client";

import { motion } from "framer-motion";
import { DollarSign, Users, Calendar, TrendingUp } from "lucide-react";

export default function AdminDashboard() {
  return (
    <div className="space-y-8">
      <div>
         <h1 className="text-3xl font-serif font-bold text-gray-900">Dashboard Overview</h1>
         <p className="text-gray-500 mt-1">Welcome back, Admin.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard icon={DollarSign} label="Total Revenue" value="$124,500" change="+12.5%" />
        <StatCard icon={Calendar} label="Bookings" value="48" change="+8.2%" />
        <StatCard icon={Users} label="Guests" value="1,200" change="+3.1%" />
        <StatCard icon={TrendingUp} label="Occupancy Rate" value="85%" change="+2.4%" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Bookings Table Mock */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-lg font-bold text-gray-900 mb-6">Recent Bookings</h3>
              <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                      <thead className="text-xs text-gray-500 uppercase bg-gray-50">
                          <tr>
                              <th className="px-4 py-3 rounded-l-lg">Guest</th>
                              <th className="px-4 py-3">Room</th>
                              <th className="px-4 py-3">Status</th>
                              <th className="px-4 py-3 rounded-r-lg">Date</th>
                          </tr>
                      </thead>
                      <tbody>
                          {[1, 2, 3].map((i) => (
                              <tr key={i} className="border-b border-gray-50">
                                  <td className="px-4 py-4 font-medium text-gray-900">John Doe</td>
                                  <td className="px-4 py-4 text-gray-500">Ocean Suite</td>
                                  <td className="px-4 py-4"><span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">Confirmed</span></td>
                                  <td className="px-4 py-4 text-gray-500">Oct 24</td>
                              </tr>
                          ))}
                      </tbody>
                  </table>
              </div>
          </div>

          {/* Room Status or something else */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-center text-gray-400">
              Chart Placeholder
          </div>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, change }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 p-6"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="w-10 h-10 rounded-full bg-gold-50 flex items-center justify-center text-gold-600">
             <Icon className="w-5 h-5" />
        </div>
        <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">{change}</span>
      </div>
      <h3 className="text-2xl font-bold text-gray-900">{value}</h3>
      <p className="text-sm text-gray-500">{label}</p>
    </motion.div>
  );
}
