'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'motion/react';
import { useAuth } from '@/components/AuthProvider';
import { db } from '@/lib/firebase';
import { collection, query, where, getDocs, orderBy } from 'firebase/firestore';
import { Calendar, MapPin, Loader2, ArrowRight, User as UserIcon } from 'lucide-react';
import Link from 'next/link';

export default function ProfilePage() {
  const { user, profile, loading } = useAuth();
  const router = useRouter();
  const [bookings, setBookings] = useState<any[]>([]);
  const [loadingBookings, setLoadingBookings] = useState(true);

  useEffect(() => {
    if (!loading && !user) {
      router.push('/');
    }
  }, [user, loading, router]);

  useEffect(() => {
    const fetchBookings = async () => {
      if (!user) return;
      try {
        const q = query(collection(db, 'bookings'), where('userId', '==', user.uid));
        const snapshot = await getDocs(q);
        const fetchedBookings = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        // Note: orderBy requires an index. If index is missing, we manual sort client-side.
        fetchedBookings.sort((a: any, b: any) => b.createdAt - a.createdAt);
        setBookings(fetchedBookings);
      } catch (error) {
        console.error("Error fetching bookings:", error);
      } finally {
        setLoadingBookings(false);
      }
    };

    fetchBookings();
  }, [user]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <Loader2 className="w-8 h-8 animate-spin text-teal-600" />
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* User Info Header */}
        <div className="bg-white/70 backdrop-blur-[12px] border border-white/30 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] rounded-[32px] p-8 md:p-12 mb-8 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-teal-50 opacity-50 z-0" />
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
            <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-xl bg-teal-100 flex-shrink-0">
               {user.photoURL ? (
                 <img src={user.photoURL} alt="Profile" className="w-full h-full object-cover" />
               ) : (
                 <div className="w-full h-full flex items-center justify-center text-3xl font-bold text-teal-600">
                   {user.displayName?.charAt(0) || 'U'}
                 </div>
               )}
            </div>
            <div className="text-center md:text-left">
              <h1 className="text-3xl font-bold text-slate-900 tracking-tight mb-2">{user.displayName || 'Traveler'}</h1>
              <p className="text-slate-500 font-medium mb-4">{user.email}</p>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-teal-100 text-teal-700 rounded-full text-xs font-bold uppercase tracking-wider">
                {profile?.role === 'admin' ? 'Administrator' : 'Explorer'}
              </div>
            </div>
          </div>
        </div>

        {/* Bookings Section */}
        <h2 className="text-2xl font-bold text-slate-900 mb-6">My Trips</h2>
        {loadingBookings ? (
          <div className="py-12 flex justify-center">
            <Loader2 className="w-8 h-8 animate-spin text-slate-400" />
          </div>
        ) : bookings.length === 0 ? (
          <div className="bg-white rounded-[24px] border border-slate-100 p-12 text-center shadow-sm">
            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
              <MapPin className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">No trips booked yet</h3>
            <p className="text-slate-500 mb-6 max-w-sm mx-auto">Looks like you haven't started your travel journey with us. Let's find your next destination!</p>
            <Link href="/destinations" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[#FF6321] text-white rounded-full font-bold shadow-lg shadow-orange-200 transition-transform hover:-translate-y-0.5">
              Explore Packages <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {bookings.map((booking) => (
              <div key={booking.id} className="bg-white rounded-[20px] p-6 border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                       <h3 className="text-lg font-bold text-slate-900">{booking.destination}</h3>
                       <span className={`px-2.5 py-1 text-[10px] font-bold uppercase rounded-full tracking-wider ${
                         booking.status === 'confirmed' ? 'bg-green-100 text-green-700' :
                         booking.status === 'cancelled' ? 'bg-red-100 text-red-700' :
                         'bg-orange-100 text-orange-700'
                       }`}>
                         {booking.status}
                       </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-4 text-sm font-medium text-slate-500">
                      <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> {booking.travelDate}</span>
                      <span className="flex items-center gap-1.5"><UserIcon className="w-4 h-4" /> {booking.travelers} Travelers</span>
                    </div>
                  </div>
                  
                  <div className="text-right">
                     <p className="text-xs text-slate-400 font-medium">Requested on {new Date(booking.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
        
      </div>
    </div>
  );
}
