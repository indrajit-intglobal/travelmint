'use client';

import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Send, MessageCircle } from 'lucide-react';
import { useState } from 'react';

export default function ContactUs() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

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
            Get in Touch
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-slate-600 text-lg max-w-2xl"
          >
            Have a question? Ready to book? Our team is here to help you plan your perfect trip.
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-8">
          
          {/* CONTACT INFO */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
              <h3 className="font-bold text-xl text-slate-900 mb-6">Contact Information</h3>
              
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-teal-50 flex items-center justify-center text-teal-600 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900 mb-1">Head Office</p>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      123 Park Street, 4th Floor<br />
                      Kolkata, West Bengal 700016<br />
                      India
                    </p>
                  </div>
                </li>
                
                <li className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-sky-50 flex items-center justify-center text-sky-600 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900 mb-1">Phone</p>
                    <p className="text-slate-600 text-sm mb-1">+91 98765 43210</p>
                    <p className="text-slate-600 text-sm">+91 33 2456 7890</p>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-orange-50 flex items-center justify-center text-orange-600 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900 mb-1">Email</p>
                    <p className="text-slate-600 text-sm">hello@travelmint.in</p>
                    <p className="text-slate-600 text-sm">support@travelmint.in</p>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-purple-50 flex items-center justify-center text-purple-600 shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900 mb-1">Working Hours</p>
                    <p className="text-slate-600 text-sm">Mon - Sat: 10:00 AM - 7:00 PM</p>
                    <p className="text-slate-600 text-sm">Sunday: Closed</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 gap-4">
              <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="bg-[#25D366] text-white p-4 rounded-2xl flex flex-col items-center text-center gap-2 hover:bg-[#1ebd5a] transition-colors shadow-sm">
                <MessageCircle className="w-6 h-6" />
                <span className="font-bold text-sm">WhatsApp Us</span>
              </a>
              <a href="tel:+919876543210" className="bg-slate-900 text-white p-4 rounded-2xl flex flex-col items-center text-center gap-2 hover:bg-slate-800 transition-colors shadow-sm">
                <Phone className="w-6 h-6" />
                <span className="font-bold text-sm">Call Now</span>
              </a>
            </div>
          </div>

          {/* CONTACT FORM */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-[2rem] p-8 md:p-10 border border-slate-100 shadow-xl shadow-slate-900/5">
              <h3 className="font-bold text-2xl text-slate-900 mb-8">Send us a Message</h3>
              
              {submitted ? (
                <motion.div 
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  className="bg-green-50 text-green-800 p-8 rounded-2xl text-center border border-green-200"
                >
                  <p className="text-lg font-bold mb-2">Message Sent Successfully!</p>
                  <p className="text-green-700">We will get back to you shortly.</p>
                  <button onClick={() => setSubmitted(false)} className="mt-6 px-6 py-2 bg-green-600 text-white rounded-full text-sm font-bold">
                    Send Another message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">First Name</label>
                      <input type="text" required className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Last Name</label>
                      <input type="text" required className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all" />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
                      <input type="email" required className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Phone Number</label>
                      <input type="tel" required className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Subject</label>
                    <select required className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all cursor-pointer">
                      <option value="">Select subject</option>
                      <option value="general">General Inquiry</option>
                      <option value="booking">Booking Assistance</option>
                      <option value="support">Existing Trip Support</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Message</label>
                    <textarea required rows={5} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all resize-none"></textarea>
                  </div>

                  <button type="submit" className="w-full flex items-center justify-center gap-2 bg-[#FF6321] text-white rounded-[99px] py-4 font-bold text-lg shadow-lg shadow-orange-200 transition-transform hover:-translate-y-0.5">
                    <Send className="w-5 h-5" />
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* MAP PLACEHOLDER */}
        <div className="mt-16 bg-slate-200 rounded-3xl h-[400px] w-full relative overflow-hidden flex items-center justify-center border border-slate-300">
             {/* Note: I'm putting a placeholder since I can't embed actual interactive map without key easily */}
             <div className="text-center">
                <MapPin className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                <p className="text-slate-500 font-medium">Google Maps Embed Placeholder</p>
                <p className="text-slate-400 text-sm">123 Park Street, Kolkata</p>
             </div>
        </div>

      </div>
    </div>
  );
}
