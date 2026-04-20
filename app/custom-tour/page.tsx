'use client';

import { motion } from 'motion/react';
import { Send, MapPin, Calendar, Users, Wallet, CheckCircle2, User as UserIcon } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '@/components/AuthProvider';
import { loginWithGoogle, db } from '@/lib/firebase';
import { collection, doc, setDoc } from 'firebase/firestore';

export default function CustomTour() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();
  
  // Form State
  const [destination, setDestination] = useState('');
  const [dates, setDates] = useState('');
  const [travelers, setTravelers] = useState('');
  const [budget, setBudget] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [details, setDetails] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      alert("Please login to submit a request!");
      return;
    }
    setLoading(true);
    
    try {
      const newBookingRef = doc(collection(db, 'bookings'));
      // Mapping the "Travelers" select to a number so it passes Firestore Validation
      let travelerCount = 1;
      if (travelers === '2') travelerCount = 2;
      else if (travelers === '3-5') travelerCount = 4;
      else if (travelers === '6+') travelerCount = 6;

      await setDoc(newBookingRef, {
        userId: user.uid,
        destination,
        travelDate: dates,
        travelers: travelerCount,
        budget,
        details: details || '',
        contactName: name,
        contactPhone: phone,
        status: 'pending',
        createdAt: Date.now(),
        updatedAt: Date.now()
      });
      
      setSubmitted(true);
      // Reset form
      setDestination(''); setDates(''); setTravelers(''); setBudget(''); setName(''); setPhone(''); setDetails('');
    } catch (error) {
      console.error("Booking failed:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-24 pb-20 min-h-screen bg-slate-50">
      
      {/* HEADER */}
      <div className="bg-white/70 backdrop-blur-[12px] border-b border-white/30 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] text-slate-900 py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-teal-50 opacity-50 z-0" />
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/cubes.png")' }}></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4"
          >
            Design Your Dream Trip
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-slate-600 text-lg max-w-2xl mx-auto"
          >
            Tell us what you want, and our travel experts will craft a personalized itinerary just for you. No compromises.
          </motion.p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 -mt-10 relative z-20">
        
        {submitted ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-[2.5rem] p-12 shadow-2xl shadow-slate-900/10 border border-slate-100 text-center"
          >
            <div className="w-24 h-24 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-12 h-12" />
            </div>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Request Received!</h2>
            <p className="text-slate-600 text-lg mb-8 max-w-md mx-auto">
              Thank you! Our travel experts are reviewing your preferences and will get back to you with a custom plan within 24 hours.
            </p>
            <button 
              onClick={() => setSubmitted(false)}
              className="px-8 py-3 rounded-full bg-slate-100 font-semibold text-slate-700 hover:bg-slate-200 transition-colors"
            >
              Submit Another Request
            </button>
          </motion.div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-2xl shadow-slate-900/10 border border-slate-100"
          >
            {!user && (
              <div className="bg-orange-50 border border-orange-200 rounded-2xl p-6 mb-8 text-center">
                <p className="text-slate-700 mb-4">You need to log in to request a custom tour so we can save it to your profile.</p>
                <button onClick={loginWithGoogle} className="inline-flex items-center gap-2 px-6 py-2 bg-[#FF6321] text-white rounded-full font-bold shadow-lg shadow-orange-200 transition-transform hover:-translate-y-0.5">
                  <UserIcon className="w-4 h-4" /> Login with Google
                </button>
              </div>
            )}
          
            <form onSubmit={handleSubmit} className="space-y-8">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Destination */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-bold text-slate-700 uppercase tracking-wider mb-2">
                    <MapPin className="w-4 h-4 text-teal-500" /> Destination
                  </label>
                  <input type="text" required value={destination} onChange={e => setDestination(e.target.value)} disabled={!user} placeholder="Where do you want to go?" className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-slate-800 font-medium placeholder:font-normal focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all disabled:opacity-50" />
                </div>

                {/* Dates */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-bold text-slate-700 uppercase tracking-wider mb-2">
                    <Calendar className="w-4 h-4 text-sky-500" /> Travel Month / Dates
                  </label>
                  <input type="text" required value={dates} onChange={e => setDates(e.target.value)} disabled={!user} placeholder="e.g. Next month, Nov 15-20" className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-slate-800 font-medium placeholder:font-normal focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all disabled:opacity-50" />
                </div>

                {/* Travelers */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-bold text-slate-700 uppercase tracking-wider mb-2">
                    <Users className="w-4 h-4 text-orange-500" /> Travelers
                  </label>
                  <select required value={travelers} onChange={e => setTravelers(e.target.value)} disabled={!user} className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all cursor-pointer disabled:opacity-50">
                    <option value="">Select number</option>
                    <option value="1">Solo</option>
                    <option value="2">Couple (2)</option>
                    <option value="3-5">Family/Friends (3-5)</option>
                    <option value="6+">Group (6+)</option>
                  </select>
                </div>

                {/* Budget */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-bold text-slate-700 uppercase tracking-wider mb-2">
                    <Wallet className="w-4 h-4 text-purple-500" /> Budget Per Person
                  </label>
                  <select required value={budget} onChange={e => setBudget(e.target.value)} disabled={!user} className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all cursor-pointer disabled:opacity-50">
                    <option value="">Select budget limit</option>
                    <option value="low">Under ₹20,000</option>
                    <option value="medium">₹20,000 - ₹50,000</option>
                    <option value="high">₹50,000 - ₹100,000</option>
                    <option value="premium">Over ₹100,000</option>
                  </select>
                </div>
              </div>

              {/* Preferences */}
              <div>
                <label className="flex items-center gap-2 text-sm font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Tell us more (Optional)
                </label>
                <textarea rows={4} value={details} onChange={e => setDetails(e.target.value)} disabled={!user} placeholder="Any specific requirements?" className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-slate-800 font-medium placeholder:font-normal focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all resize-none disabled:opacity-50"></textarea>
              </div>

              {/* Contact Info */}
              <div className="pt-6 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label className="flex items-center gap-2 text-sm font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Your Name
                  </label>
                  <input type="text" required value={name} onChange={e => setName(e.target.value)} disabled={!user} placeholder="John Doe" className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-slate-800 font-medium placeholder:font-normal focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all disabled:opacity-50" />
                </div>
                <div>
                  <label className="flex items-center gap-2 text-sm font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Phone Number
                  </label>
                  <input type="tel" required value={phone} onChange={e => setPhone(e.target.value)} disabled={!user} placeholder="+91" className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-slate-800 font-medium placeholder:font-normal focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all disabled:opacity-50" />
                </div>
              </div>

              <button type="submit" disabled={!user || loading} className="w-full py-5 rounded-[99px] bg-[#FF6321] disabled:opacity-50 hover:-translate-y-0.5 disabled:hover:translate-y-0 text-white font-bold text-lg shadow-lg shadow-orange-200 transition-transform flex items-center justify-center gap-2 mt-8">
                {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Send className="w-5 h-5" />}
                {loading ? 'Submitting...' : 'Get My Custom Plan'}
              </button>

            </form>
          </motion.div>
        )}
      </div>
    </div>
  );
}
