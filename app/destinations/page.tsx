'use client';

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import DestinationCard from '@/components/DestinationCard';
import { Filter, SlidersHorizontal } from 'lucide-react';
import { db } from '@/lib/firebase';
import { collection, query, getDocs, where } from 'firebase/firestore';

export default function Destinations() {
  const [filterType, setFilterType] = useState('All');
  const [packages, setPackages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDestinations = async () => {
      try {
        const q = query(collection(db, 'packages'), where('isActive', '==', true));
        const snap = await getDocs(q);
        setPackages(snap.docs.map(d => ({id: d.id, ...d.data()})));
      } catch (error) {
        console.error("Failed to fetch destinations:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchDestinations();
  }, []);
  
  const filtered = filterType === 'All' 
    ? packages 
    : packages.filter(d => d.type === filterType);

  return (
    <div className="pt-24 pb-20 min-h-screen bg-slate-50">
      
      {/* HEADER */}
      <div className="bg-white/70 backdrop-blur-[12px] border-b border-white/30 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] text-slate-900 py-16 mb-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-teal-50 opacity-50 z-0" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4"
          >
            Explore Destinations
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-slate-600 text-lg max-w-2xl"
          >
            Find your perfect getaway from our curated packages across the highest rated destinations.
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row gap-8">
        
        {/* SIDEBAR FILTERS */}
        <div className="w-full md:w-64 shrink-0">
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 sticky top-28">
            <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
              <Filter className="w-5 h-5 text-teal-600" />
              Filters
            </h3>

            <div className="mb-6">
              <h4 className="text-sm font-semibold text-slate-800 mb-3 uppercase tracking-wider">Location Type</h4>
              <div className="flex flex-col gap-2">
                {['All', 'Domestic', 'International'].map(type => (
                  <label key={type} className="flex items-center gap-3 cursor-pointer group">
                    <input 
                      type="radio" 
                      name="locationType" 
                      checked={filterType === type}
                      onChange={() => setFilterType(type)}
                      className="w-4 h-4 text-teal-600 focus:ring-teal-500 border-slate-300 cursor-pointer"
                    />
                    <span className={`text-sm font-medium transition-colors group-hover:text-teal-600 ${filterType === type ? 'text-slate-900' : 'text-slate-600'}`}>{type}</span>
                  </label>
                ))}
              </div>
            </div>

            <button onClick={() => setFilterType('All')} className="w-full py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl text-sm transition-colors flex items-center justify-center gap-2">
              <SlidersHorizontal className="w-4 h-4" />
              Reset Filters
            </button>
          </div>
        </div>

        {/* RESULTS GRID */}
        <div className="flex-1">
          <div className="mb-6 flex items-center justify-between">
            <p className="text-slate-500 font-medium text-sm">Showing {filtered.length} destinations</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {loading ? (
              <div className="col-span-1 border-t-2 py-8 mt-4 text-slate-500 text-center font-bold">Loading...</div>
            ) : filtered.length > 0 ? (
              filtered.map(dest => (
                <DestinationCard 
                  key={dest.id} 
                  id={dest.id} 
                  title={dest.title} 
                  location={dest.location} 
                  imageUrl={dest.imageUrl} 
                  price={dest.price} 
                  duration={dest.duration} 
                />
              ))
            ) : (
              <div className="col-span-full py-12 text-center text-slate-500 bg-white rounded-3xl border border-slate-100">
                <p className="font-bold text-lg text-slate-900 mb-2">No packages found</p>
                <p>Try adjusting your filters to see more results.</p>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
