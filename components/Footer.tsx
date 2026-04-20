import Link from 'next/link';
import { Plane, Facebook, Instagram, Twitter, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-16 border-t border-slate-800">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          
          <div className="flex flex-col gap-6">
            <Link href="/" className="flex items-center gap-2 group w-fit">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-400 to-sky-500 flex items-center justify-center text-white shadow-lg shadow-teal-500/30">
                <Plane className="w-5 h-5 -rotate-45" />
              </div>
              <span className="font-bold text-2xl tracking-tight text-white">
                TravelMint
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed">
              Crafting Journeys, Creating Memories. We are a premium travel agency based in Kolkata, specializing in group tours and customized travel experiences worldwide.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-300 hover:bg-teal-500 hover:text-white transition-all">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-300 hover:bg-teal-500 hover:text-white transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-300 hover:bg-teal-500 hover:text-white transition-all">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6 flex items-center gap-2">
              <span className="w-1 h-4 bg-teal-500 rounded-full"></span>
              Quick Links
            </h3>
            <ul className="flex flex-col gap-3">
              {['Home', 'Destinations', 'Group Tours', 'Custom Tour', 'About Us', 'Contact'].map((item) => (
                <li key={item}>
                  <Link href={`/${item === 'Home' ? '' : item.toLowerCase().replace(' ', '-')}`} className="text-slate-400 hover:text-teal-400 transition-colors text-sm flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-700"></span>
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6 flex items-center gap-2">
              <span className="w-1 h-4 bg-sky-500 rounded-full"></span>
              Popular Packages
            </h3>
            <ul className="flex flex-col gap-3">
              {['Majestic Sikkim 6N/7D', 'Darjeeling Tea Retreat 4N/5D', 'Goa Beach Party 5N/6D', 'Bali Honeymoon Special', 'Thailand Explorer', 'Kashmir Winter Spiti'].map((item) => (
                <li key={item}>
                  <Link href="/destinations" className="text-slate-400 hover:text-sky-400 transition-colors text-sm flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-700"></span>
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6 flex items-center gap-2">
              <span className="w-1 h-4 bg-orange-500 rounded-full"></span>
              Contact Info
            </h3>
            <ul className="flex flex-col gap-4 text-sm text-slate-400">
              <li className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-teal-400 shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <span>123 Park Street, 4th Floor<br />Kolkata, West Bengal 700016<br />India</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-teal-400 shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div className="flex flex-col">
                  <a href="tel:+919876543210" className="hover:text-teal-400 transition-colors">+91 98765 43210</a>
                  <a href="tel:+913324567890" className="hover:text-teal-400 transition-colors">+91 33 2456 7890</a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-teal-400 shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <a href="mailto:hello@travelmint.in" className="hover:text-teal-400 transition-colors">hello@travelmint.in</a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="mt-16 pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} TravelMint. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-slate-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-slate-300 transition-colors">Refund Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
