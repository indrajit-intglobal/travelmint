'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import { Target, Heart, Shield, Award } from 'lucide-react';

export default function AboutUs() {
  return (
    <div className="pt-24 pb-20 min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* BRAND STORY */}
        <section className="py-12 md:py-20 flex flex-col md:flex-row items-center gap-12 lg:gap-20">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="w-full md:w-1/2"
          >
            <h4 className="text-sm font-bold text-teal-600 tracking-widest uppercase mb-2">Our Story</h4>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 tracking-tight mb-6 leading-tight">
              Crafting Journeys Since 2018
            </h1>
            <div className="space-y-4 text-lg text-slate-600 leading-relaxed font-light">
              <p>
                Founded in the heart of Kolkata, TravelMint started with a simple belief: travel should be more than just visiting places; it should be about creating lifelong memories.
              </p>
              <p>
                What started as a small team organizing local weekend getaways has now grown into a premium travel agency managing bespoke international holidays and large-scale group expeditions.
              </p>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="w-full md:w-1/2 relative"
          >
            <div className="relative aspect-square w-full max-w-md mx-auto">
              <div className="absolute inset-0 bg-teal-100 rounded-full blur-3xl opacity-50 translate-x-10 translate-y-10"></div>
              <Image 
                src="https://picsum.photos/seed/traveloffice/800/800" 
                alt="TravelMint Team" 
                fill 
                className="object-cover rounded-[3rem] relative z-10 shadow-2xl shadow-slate-900/10"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
        </section>

        {/* STATS */}
        <section className="py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { num: '10K+', label: 'Happy Travelers' },
              { num: '50+', label: 'Destinations' },
              { num: '12', label: 'Expert Guides' },
              { num: '4.9', label: 'Star Rating' },
            ].map((stat, idx) => (
              <div key={idx} className="bg-white rounded-3xl p-8 text-center border border-slate-100 shadow-sm">
                <p className="text-4xl md:text-5xl font-black text-slate-900 mb-2">{stat.num}</p>
                <p className="text-sm font-bold text-slate-500 uppercase tracking-widest">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* MISSION & VISION */}
        <section className="py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-slate-900 rounded-[2.5rem] p-10 md:p-16 text-white relative overflow-hidden">
              <div className="relative z-10">
                <Target className="w-12 h-12 text-teal-400 mb-8" />
                <h3 className="text-3xl font-bold mb-4">Our Mission</h3>
                <p className="text-slate-300 text-lg leading-relaxed">
                  To provide hassle-free, premium, and meaningful travel experiences that connect people with new cultures, nature, and themselves, without compromising on quality or safety.
                </p>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-teal-500 to-sky-500 rounded-[2.5rem] p-10 md:p-16 text-white relative overflow-hidden">
              <div className="relative z-10">
                <Heart className="w-12 h-12 text-white mb-8" />
                <h3 className="text-3xl font-bold mb-4">Our Vision</h3>
                <p className="text-white/90 text-lg leading-relaxed">
                  To become India&apos;s most trusted travel companion, known for our innovative itineraries, unparalleled customer service, and commitment to sustainable tourism.
                </p>
              </div>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
