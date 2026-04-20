'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { Search, MapPin, Calendar, Wallet } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function TripSearch() {
  const router = useRouter();
  const [destination, setDestination] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push('/destinations');
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="bg-white/70 backdrop-blur-[12px] p-4 rounded-[32px] shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] border border-white/30 max-w-5xl mx-auto -mt-16 relative z-20"
    >
      <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
        
        {/* Destination */}
        <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl md:col-span-1 border border-slate-100 hover:border-teal-200 transition-colors">
          <div className="w-10 h-10 rounded-full bg-teal-100 text-teal-600 flex items-center justify-center shrink-0">
            <MapPin className="w-5 h-5" />
          </div>
          <div className="flex-1">
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-0.5">Where to</label>
            <input 
              type="text" 
              placeholder="e.g. Sikkim, Bali" 
              className="w-full bg-transparent border-none p-0 text-slate-800 font-medium placeholder:text-slate-400 placeholder:font-normal focus:ring-0 outline-none text-sm"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
            />
          </div>
        </div>

        {/* Date */}
        <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl md:col-span-1 border border-slate-100 hover:border-teal-200 transition-colors">
          <div className="w-10 h-10 rounded-full bg-sky-100 text-sky-600 flex items-center justify-center shrink-0">
            <Calendar className="w-5 h-5" />
          </div>
          <div className="flex-1">
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-0.5">When</label>
            <input 
              type="text" 
              placeholder="Select Dates" 
              className="w-full bg-transparent border-none p-0 text-slate-800 font-medium placeholder:text-slate-400 placeholder:font-normal focus:ring-0 outline-none text-sm cursor-pointer"
              readOnly
            />
          </div>
        </div>

        {/* Budget */}
        <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl md:col-span-1 border border-slate-100 hover:border-teal-200 transition-colors">
          <div className="w-10 h-10 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center shrink-0">
            <Wallet className="w-5 h-5" />
          </div>
          <div className="flex-1">
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-0.5">Budget</label>
            <select className="w-full bg-transparent border-none p-0 text-slate-800 font-medium focus:ring-0 outline-none text-sm cursor-pointer">
              <option value="">Any Budget</option>
              <option value="low">₹10,000 - ₹30,000</option>
              <option value="medium">₹30,000 - ₹60,000</option>
              <option value="high">₹60,000+</option>
            </select>
          </div>
        </div>

        {/* Action Button */}
        <div className="h-full">
          <button type="submit" className="w-full h-full min-h-[64px] bg-[#FF6321] hover:-translate-y-0.5 text-white rounded-full font-bold text-lg shadow-lg shadow-orange-200 flex items-center justify-center gap-2 transition-transform active:scale-[0.98]">
            <Search className="w-5 h-5" />
            Find Trip
          </button>
        </div>

      </form>
    </motion.div>
  );
}
