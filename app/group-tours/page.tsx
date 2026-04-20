'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import { Calendar, Users, MapPin, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const UPCOMING_TOURS = [
  { id: '1', title: 'Spiti Valley Winter Expedition', date: '15 Oct, 2026', duration: '8N/9D', price: '28,000', slotsLeft: 4, type: 'Adventure', image: 'spiti' },
  { id: '2', title: 'Meghalaya Backpacking', date: '02 Nov, 2026', duration: '5N/6D', price: '19,500', slotsLeft: 12, type: 'Backpacking', image: 'waterfall' },
  { id: '3', title: 'Kerala New Year Trip', date: '28 Dec, 2026', duration: '6N/7D', price: '32,000', slotsLeft: 8, type: 'Leisure', image: 'kerala' },
];

export default function GroupTours() {
  return (
    <div className="pt-24 pb-20 min-h-screen bg-slate-50">
      
      {/* HEADER */}
      <div className="bg-white/70 backdrop-blur-[12px] border-b border-white/30 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] text-slate-900 py-20 relative overflow-hidden">
        <Image src="https://picsum.photos/seed/groupfun/1920/600" fill className="object-cover opacity-10 mix-blend-overlay" alt="Group Trips" referrerPolicy="no-referrer" />
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/80 to-teal-50/80 z-0" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-100 border border-orange-200 text-[#FF6321] text-xs font-bold uppercase tracking-widest mb-4">
            Travel With Strangers, Return With Friends
          </div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 max-w-2xl leading-tight"
          >
            Upcoming Fixed Departure Group Tours
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-slate-600 text-lg max-w-2xl"
          >
            Join our curated group tours. Perfect for solo travelers, small friend groups, and those looking to meet new people.
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {UPCOMING_TOURS.map((tour, idx) => (
            <motion.div 
              key={tour.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-[2rem] overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl hover:shadow-slate-200/50 transition-all group"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src={`https://picsum.photos/seed/${tour.image}/800/600`}
                  alt={tour.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full text-white text-xs font-bold uppercase tracking-wider">
                  {tour.type}
                </div>
                {tour.slotsLeft <= 5 && (
                  <div className="absolute top-4 right-4 bg-orange-500 text-white px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm animate-pulse">
                    Few Slots Left!
                  </div>
                )}
              </div>

              <div className="p-6 md:p-8">
                <h3 className="text-2xl font-bold text-slate-900 leading-tight mb-6 group-hover:text-teal-600 transition-colors">
                  {tour.title}
                </h3>

                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-3 text-slate-600 font-medium">
                    <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center shrink-0">
                      <Calendar className="w-5 h-5 text-sky-500" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 uppercase tracking-wider mb-0.5">Departure</p>
                      <p>{tour.date} <span className="text-slate-400 font-normal">({tour.duration})</span></p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-slate-600 font-medium">
                    <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center shrink-0">
                      <Users className="w-5 h-5 text-orange-500" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 uppercase tracking-wider mb-0.5">Availability</p>
                      <p className={tour.slotsLeft <= 5 ? 'text-orange-600' : ''}>{tour.slotsLeft} Slots Remaining</p>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-100 flex items-end justify-between">
                  <div>
                    <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-1">Per Person</p>
                    <p className="text-2xl font-black text-slate-900">₹{tour.price}</p>
                  </div>
                  <Link href={`/destinations`} className="w-12 h-12 rounded-full bg-slate-100 hover:bg-teal-500 text-slate-600 hover:text-white flex items-center justify-center transition-all">
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
