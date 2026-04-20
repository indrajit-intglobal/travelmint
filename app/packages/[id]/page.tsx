'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import { use } from 'react';
import { Calendar, Clock, MapPin, CheckCircle2, XCircle, Star, Bed, ChevronDown } from 'lucide-react';
import { useState } from 'react';

// Using a mock data function since we don't have a real backend
const getPackageData = (id: string) => {
  return {
    id,
    title: 'Majestic Sikkim Explorer',
    location: 'Sikkim, India',
    duration: '6N/7D',
    price: '24,999',
    rating: 4.8,
    reviews: 124,
    imageSeed: 'sikkim',
    overview: 'Experience the breathtaking beauty of Sikkim with our premium 7-day tour. From the stunning lakes to the ancient monasteries, this package covers the best of North and East Sikkim in comfort and style.',
    inclusions: [
      'Accommodation in 4-star premium hotels',
      'Daily breakfast and dinner',
      'Private AC vehicle for all transfers and sightseeing',
      'English/Hindi speaking professional guide',
      'All permits and entry fees'
    ],
    exclusions: [
      'Flights/Train tickets to Bagdogra/NJP',
      'Lunch and personal expenses',
      'Any optional activities not mentioned'
    ],
    itinerary: [
      { day: 1, title: 'Arrival in Gangtok', desc: 'Arrive at Bagdogra Airport or NJP Railway Station. Our representative will meet you and transfer you to Gangtok. Evening free to explore MG Marg.' },
      { day: 2, title: 'Tsomgo Lake & Baba Mandir', desc: 'Full day excursion to the pristine Tsomgo Lake (12,400 ft) and Baba Mandir (13,200 ft). Optional: Nathula Pass (subject to permit).' },
      { day: 3, title: 'Transfer to Lachung', desc: 'Drive to Lachung in North Sikkim. En route visit Seven Sisters Waterfall and Naga Waterfall. Overnight stay at Lachung.' },
      { day: 4, title: 'Yumthang Valley Excursion', desc: 'Early morning drive to Yumthang Valley, known as the Valley of Flowers. Enjoy the hot spring and scenic beauty. Return to Gangtok.' },
      { day: 5, title: 'Gangtok Local Sightseeing', desc: 'Visit Rumtek Monastery, Do Drul Chorten, Namgyal Institute of Tibetology, Directorate of Handicraft & Handloom, and Tashi View Point.' },
      { day: 6, title: 'Transfer to Darjeeling', desc: 'Drive through beautiful tea gardens to Darjeeling. Evening free to stroll around the Mall Road.' },
      { day: 7, title: 'Departure', desc: 'Early morning visit to Tiger Hill for sunrise. Transfer to Bagdogra/NJP for your onward journey.' }
    ]
  };
};

export default function PackageDetails({ params }: { params: Promise<{ id: string }> }) {
  // Use React.use to unwrap the Promise
  const resolvedParams = use(params);
  const pkg = getPackageData(resolvedParams.id);
  const [openDay, setOpenDay] = useState<number | null>(1);

  return (
    <div className="pt-20 pb-24 min-h-screen bg-slate-50">
      
      {/* BANNER */}
      <div className="relative h-[60vh] min-h-[400px] w-full">
        <Image src={`https://picsum.photos/seed/${pkg.imageSeed}/1920/1080`} fill className="object-cover" alt={pkg.title} referrerPolicy="no-referrer" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
        
        <div className="absolute bottom-0 left-0 w-full p-6 md:p-12">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="text-white">
              <div className="flex items-center gap-2 text-teal-400 font-bold mb-3 uppercase tracking-wider text-sm">
                <MapPin className="w-4 h-4" />
                {pkg.location}
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4">{pkg.title}</h1>
              <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-sm sm:text-base font-medium">
                <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full backdrop-blur-md">
                  <Clock className="w-5 h-5 text-sky-400" />
                  {pkg.duration}
                </div>
                <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full backdrop-blur-md">
                  <Star className="w-5 h-5 text-orange-400 fill-orange-400" />
                  {pkg.rating} ({pkg.reviews} reviews)
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-3xl p-6 shadow-xl flex flex-col min-w-[280px]">
              <p className="text-slate-500 font-bold uppercase tracking-wider text-xs mb-1">Starting from</p>
              <p className="text-3xl font-black text-slate-900 mb-6 flex items-end gap-1">₹{pkg.price} <span className="text-sm font-medium text-slate-500 mb-1.5">/ person</span></p>
              <button className="w-full bg-gradient-to-r from-orange-500 to-orange-400 hover:from-orange-600 hover:to-orange-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-orange-500/30 transition-all active:scale-95 mb-3">
                Book Now
              </button>
              <Link href="/custom-tour" className="w-full text-center py-3 text-teal-600 font-bold text-sm bg-teal-50 hover:bg-teal-100 rounded-xl transition-colors">
                Customize This Trip
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
        
        {/* MAIN CONTENT */}
        <div className="lg:col-span-2 space-y-12">
          
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Overview</h2>
            <p className="text-slate-600 leading-relaxed text-lg">{pkg.overview}</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Day-wise Itinerary</h2>
            <div className="space-y-4">
              {pkg.itinerary.map((day) => (
                <div key={day.day} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                  <button 
                    onClick={() => setOpenDay(openDay === day.day ? null : day.day)}
                    className="w-full flex items-center justify-between p-5 text-left bg-white hover:bg-slate-50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-teal-50 text-teal-600 flex items-center justify-center font-bold text-sm shrink-0">
                        D{day.day}
                      </div>
                      <h3 className="font-bold text-slate-900 text-lg">{day.title}</h3>
                    </div>
                    <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform ${openDay === day.day ? 'rotate-180' : ''}`} />
                  </button>
                  <motion.div 
                    initial={false}
                    animate={{ height: openDay === day.day ? 'auto' : 0, opacity: openDay === day.day ? 1 : 0 }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5 ml-[3.25rem] text-slate-600 border-t border-slate-100 pt-4">
                      {day.desc}
                    </div>
                  </motion.div>
                </div>
              ))}
            </div>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-green-50/50 rounded-3xl p-8 border border-green-100">
              <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                <CheckCircle2 className="w-6 h-6 text-green-500" />
                Inclusions
              </h3>
              <ul className="space-y-3">
                {pkg.inclusions.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-slate-600">
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 shrink-0"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-red-50/50 rounded-3xl p-8 border border-red-100">
              <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                <XCircle className="w-6 h-6 text-red-500" />
                Exclusions
              </h3>
              <ul className="space-y-3">
                {pkg.exclusions.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-slate-600">
                    <span className="w-1.5 h-1.5 bg-red-400 rounded-full mt-2 shrink-0"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </section>

        </div>

        {/* SIDEBAR */}
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
            <h3 className="font-bold text-slate-900 text-xl mb-6">Hotel Details</h3>
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-50">
                <Bed className="w-6 h-6 text-sky-500 shrink-0" />
                <div>
                  <p className="font-bold text-slate-900 text-sm">Lemon Tree Hotel or similar</p>
                  <p className="text-slate-500 text-xs mt-1">Gangtok • 3 Nights</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-50">
                <Bed className="w-6 h-6 text-sky-500 shrink-0" />
                <div>
                  <p className="font-bold text-slate-900 text-sm">Yashshree Lachung or similar</p>
                  <p className="text-slate-500 text-xs mt-1">Lachung • 1 Night</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-50">
                <Bed className="w-6 h-6 text-sky-500 shrink-0" />
                <div>
                  <p className="font-bold text-slate-900 text-sm">Ramada by Wyndham</p>
                  <p className="text-slate-500 text-xs mt-1">Darjeeling • 2 Nights</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 mt-6 text-center">
            <h3 className="font-bold text-slate-900 text-xl mb-2">Need Help?</h3>
            <p className="text-slate-500 text-sm mb-6">Our travel experts are ready to assist you.</p>
            <a href="tel:+919876543210" className="inline-block w-full py-3 bg-slate-100 text-slate-800 font-bold rounded-xl hover:bg-slate-200 transition-colors">
              Call us at +91 98765 43210
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
