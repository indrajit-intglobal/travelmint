'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import { ShieldCheck, Headset, Map as MapIcon, Users, ArrowRight, Quote, Star } from 'lucide-react';
import TripSearch from '@/components/TripSearch';
import DestinationCard from '@/components/DestinationCard';
import { useEffect, useState } from 'react';
import { db } from '@/lib/firebase';
import { collection, query, getDocs, limit, where } from 'firebase/firestore';

export default function Home() {
  const [packages, setPackages] = useState<any[]>([]);
  const [testimonials, setTestimonials] = useState<any[]>([]);

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        const pkgQ = query(collection(db, 'packages'), where('isActive', '==', true), limit(4));
        const testQ = query(collection(db, 'testimonials'), where('isActive', '==', true), limit(3));
        
        const [pkgSnap, testSnap] = await Promise.all([getDocs(pkgQ), getDocs(testQ)]);
        
        setPackages(pkgSnap.docs.map(d => ({id: d.id, ...d.data()})));
        setTestimonials(testSnap.docs.map(d => ({id: d.id, ...d.data()})));
      } catch (e) {
        console.error("Failed to fetch home data", e);
      }
    };
    fetchHomeData();
  }, []);
  return (
    <div className="flex flex-col min-h-screen">
      
      {/* 1. HERO SECTION */}
      <section className="relative h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Light Overlay / No heavy image */}
        <div className="absolute inset-0 z-0 bg-gradient-to-br from-blue-50 to-teal-50">
          <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/cubes.png")' }} />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 pt-32 pb-32 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-teal-100 text-teal-700 rounded-full text-xs font-bold uppercase tracking-wider mb-6 w-fit"
          >
            <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
            📍 Based in Kolkata, India
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-7xl font-extrabold leading-[1.1] text-slate-900 mb-6 max-w-4xl"
          >
            Explore the World <br/>With <span className="text-teal-600">TravelMint</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-slate-600 mb-8 max-w-lg leading-relaxed"
          >
            Crafting Journeys, Creating Memories. Discover curated group tours and personalized travel experiences designed for the modern explorer.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <Link href="/destinations" className="px-8 py-3.5 rounded-full bg-[#FF6321] text-white hover:-translate-y-0.5 font-bold shadow-lg shadow-orange-200 transition-transform flex items-center justify-center gap-2">
              Explore Packages <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="/custom-tour" className="px-8 py-3.5 rounded-full bg-white/70 backdrop-blur-md border border-white/30 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] text-slate-700 font-bold transition-transform hover:-translate-y-0.5 flex items-center justify-center">
              Plan My Trip
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 2. SEARCH PLANNER */}
      <div className="px-4 sm:px-6 relative z-20">
        <TripSearch />
      </div>

      {/* 3. FEATURED DESTINATIONS */}
      <section className="py-24 px-4 sm:px-6 max-w-7xl mx-auto w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <h2 className="text-sm font-bold text-teal-600 tracking-widest uppercase mb-2">Featured Destinations</h2>
            <h3 className="text-3xl md:text-5xl font-bold text-slate-900 tracking-tight">Popular Places to Visit</h3>
          </div>
          <Link href="/destinations" className="inline-flex items-center gap-2 text-slate-600 hover:text-teal-600 font-medium transition-colors group">
            View All Destinations
            <span className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center group-hover:bg-teal-50 transition-colors">
               <ArrowRight className="w-4 h-4" />
            </span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {packages.length > 0 ? (
            packages.map(pkg => (
              <DestinationCard 
                key={pkg.id} 
                id={pkg.id} 
                title={pkg.title} 
                location={pkg.location} 
                imageUrl={pkg.imageUrl} 
                price={pkg.price} 
                duration={pkg.duration} 
              />
            ))
          ) : (
            <div className="md:col-span-4 py-12 text-center text-slate-500 font-medium">Loading featured destinations...</div>
          )}
        </div>
      </section>

      {/* 4. WHY CHOOSE US */}
      <section className="py-24 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-sm font-bold text-orange-500 tracking-widest uppercase mb-2">Our Promise</h2>
            <h3 className="text-3xl md:text-5xl font-bold text-slate-900 tracking-tight mb-6">Why Travel With Us?</h3>
            <p className="text-slate-500 text-lg relative z-10">We provide premium travel experiences that are hassle-free, secure, and tailored to give you the best value for your money.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: ShieldCheck, title: 'Best Price Guarantee', desc: 'We match any price for the same package.', color: 'text-sky-500', bg: 'bg-sky-50' },
              { icon: Headset, title: '24/7 Support', desc: 'Always available team to assist you during your trip.', color: 'text-orange-500', bg: 'bg-orange-50' },
              { icon: MapIcon, title: 'Custom Packages', desc: 'Tailor-made itineraries crafted just for you.', color: 'text-teal-500', bg: 'bg-teal-50' },
              { icon: Users, title: 'Trusted by Travelers', desc: 'Over 10,000+ happy customers and counting.', color: 'text-purple-500', bg: 'bg-purple-50' }
            ].map((feature, idx) => (
              <div key={idx} className="flex flex-col items-center text-center p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:shadow-xl hover:shadow-slate-200/50 transition-all hover:-translate-y-1">
                <div className={`w-16 h-16 rounded-2xl ${feature.bg} flex items-center justify-center mb-6`}>
                  <feature.icon className={`w-8 h-8 ${feature.color}`} />
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h4>
                <p className="text-slate-500 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. GROUP TOURS HIGHLIGHT BANNER */}
      <section className="py-24 px-4 sm:px-6 max-w-7xl mx-auto w-full relative z-10">
        <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl shadow-slate-900/10">
          <div className="absolute inset-0 bg-slate-900">
            <Image src="https://picsum.photos/seed/groupfun/1600/600" fill className="object-cover opacity-50 mix-blend-overlay" alt="Group Tour" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-slate-900/40" />
          </div>
          
          <div className="relative z-10 p-10 md:p-16 lg:p-24 flex flex-col items-start max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white text-xs font-bold uppercase tracking-widest mb-6">
              Exclusive Group Trips
            </div>
            <h3 className="text-4xl md:text-6xl font-bold text-white tracking-tight mb-6 leading-tight">
              Join Our Upcoming Spiti Valley Expedition
            </h3>
            <p className="text-slate-300 text-lg mb-8 max-w-xl">
              Experience the magic of the mountains with like-minded travelers. Fully guided, all-inclusive 8N/9D package starting at ₹28,000.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link href="/group-tours" className="px-8 py-4 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-bold text-lg transition-colors shadow-lg shadow-orange-500/30">
                View Details & Join
              </Link>
              <div className="text-white text-sm font-medium px-4 py-3 bg-black/40 backdrop-blur-md rounded-full border border-white/10">
                <span className="text-orange-400 font-bold">Only 4 slots left!</span> Departure: 15 Oct
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. TESTIMONIALS */}
      <section className="py-24 bg-gradient-to-br from-teal-50 to-blue-50 text-slate-900 overflow-hidden relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full relative">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-sm font-bold text-teal-600 tracking-widest uppercase mb-2">Testimonials</h2>
            <h3 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">What Travelers Say</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.length > 0 ? testimonials.map((review, i) => (
              <div key={review.id} className="bg-white/70 backdrop-blur-[12px] border border-white/30 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] p-8 rounded-[24px] relative">
                <Quote className="absolute top-6 right-8 w-12 h-12 text-slate-300" />
                <div className="flex items-center gap-1 text-[#FF6321] mb-6">
                  {Array.from({length: review.rating || 5}).map((_, j) => <Star key={j} className="w-5 h-5 fill-current" />)}
                  {review.rating < 5 && Array.from({length: 5 - review.rating}).map((_, j) => <Star key={`empty-${j}`} className="w-5 h-5 text-slate-300" />)}
                </div>
                <p className="text-slate-600 text-lg leading-relaxed mb-8 relative z-10">&ldquo;{review.content}&rdquo;</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center text-teal-600 font-bold border border-white">
                    {review.authorName.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">{review.authorName}</h4>
                  </div>
                </div>
              </div>
            )) : (
              <div className="md:col-span-3 text-center text-slate-500 py-8">Loading testimonials...</div>
            )}
          </div>
        </div>
      </section>

      {/* 9. CTA BANNER */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight">Ready for your next big adventure?</h2>
          <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto">Let our experts design a memorable and hassle-free travel experience for you.</p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link href="/contact" className="px-8 py-4 rounded-full bg-[#FF6321] text-white hover:-translate-y-0.5 font-bold text-lg transition-transform w-full sm:w-auto shadow-lg shadow-orange-200">
              Contact Us Today
            </Link>
            <Link href="/custom-tour" className="px-8 py-4 rounded-full bg-orange-50 hover:bg-orange-100 text-orange-600 font-bold text-lg transition-colors w-full sm:w-auto border border-orange-200">
              Request Custom Plan
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
