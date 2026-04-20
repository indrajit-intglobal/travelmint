'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { auth, db, loginWithGoogle } from '@/lib/firebase';
import { doc, getDoc, setDoc, collection } from 'firebase/firestore';
import Image from 'next/image';
import { MapPin, Clock, ShieldCheck, Ticket, X, CheckCircle, Loader2 } from 'lucide-react';
import { useAuth } from '@/components/AuthProvider';

export default function PackageDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const { user } = useAuth();
  
  const [pkg, setPkg] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  
  // Checkout States
  const [showCheckout, setShowCheckout] = useState(false);
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [travelDate, setTravelDate] = useState('');
  const [travelers, setTravelers] = useState(2);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Discount States
  const [discountCode, setDiscountCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState<{type: string, value: number, code: string} | null>(null);
  const [discountError, setDiscountError] = useState('');
  const [isApplyingDiscount, setIsApplyingDiscount] = useState(false);

  useEffect(() => {
    const fetchPackage = async () => {
      if (!params.id) return;
      try {
        const docRef = doc(db, 'packages', params.id as string);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setPkg({ id: docSnap.id, ...docSnap.data() });
        } else {
          router.push('/destinations');
        }
      } catch (error) {
        console.error("Failed to fetch package", error);
        router.push('/destinations');
      } finally {
        setLoading(false);
      }
    };
    fetchPackage();
  }, [params.id, router]);

  useEffect(() => {
    if (user?.displayName) {
      setContactName(user.displayName);
    }
  }, [user]);

  const handleApplyDiscount = async () => {
    if (!discountCode.trim()) return;
    setIsApplyingDiscount(true);
    setDiscountError('');
    try {
      const discountRef = doc(db, 'discounts', discountCode.toUpperCase().trim());
      const discountSnap = await getDoc(discountRef);
      if (discountSnap.exists()) {
        const data = discountSnap.data();
        if (data.isActive) {
          setAppliedDiscount({ type: data.type, value: data.value, code: data.code });
        } else {
          setDiscountError('This promo code is no longer active.');
        }
      } else {
        setDiscountError('Invalid promo code.');
      }
    } catch (err) {
      setDiscountError('Error verifying code.');
    } finally {
      setIsApplyingDiscount(false);
    }
  };

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setIsSubmitting(true);
    try {
      const newBookingRef = doc(collection(db, 'bookings'));
      await setDoc(newBookingRef, {
        userId: user.uid,
        packageId: pkg.id,
        destination: pkg.title,
        travelDate,
        travelers: Number(travelers),
        budget: pkg.budget,
        status: 'pending',
        contactName,
        contactPhone,
        createdAt: Date.now(),
        updatedAt: Date.now()
      });
      setIsSuccess(true);
      setTimeout(() => {
         router.push('/');
      }, 3000);
    } catch (err) {
      console.error(err);
      alert('Failed to submit booking. Please try again or contact support.');
      setIsSubmitting(false);
    }
  };

  let subtotal = 0;
  let total = 0;
  let discountAmount = 0;

  if (pkg) {
    subtotal = pkg.price * travelers;
    if (appliedDiscount) {
      if (appliedDiscount.type === 'percentage') {
        discountAmount = subtotal * (appliedDiscount.value / 100);
      } else if (appliedDiscount.type === 'fixed') {
        discountAmount = appliedDiscount.value;
      }
    }
    total = Math.max(0, subtotal - discountAmount);
  }

  if (loading) {
    return <div className="min-h-screen pt-32 pb-20 flex items-center justify-center font-bold text-slate-500">Loading package details...</div>;
  }

  if (!pkg) return null;

  return (
    <div className="pt-24 pb-24 min-h-screen bg-slate-50 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        
        {/* Header Section */}
        <div className="bg-white rounded-[2rem] overflow-hidden shadow-sm border border-slate-100 mb-8 p-4">
          <div className="relative w-full h-[400px] md:h-[500px] rounded-[1.5rem] overflow-hidden mb-8">
            <Image 
              src={pkg.imageUrl || `https://picsum.photos/seed/${pkg.id}/1200/800`} 
              alt={pkg.title} 
              fill 
              className="object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <span className="px-3 py-1 bg-teal-500 font-bold text-xs uppercase tracking-wider rounded-lg mb-4 inline-block">{pkg.type} Trip</span>
              <h1 className="text-3xl md:text-5xl font-black mb-2 Drop-shadow-md">{pkg.title}</h1>
              <div className="flex items-center gap-4 text-sm font-medium">
                <div className="flex items-center gap-1.5"><MapPin className="w-4 h-4" /> {pkg.location}</div>
                <div className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> {pkg.duration}</div>
              </div>
            </div>
          </div>
          
          <div className="px-4 md:px-8 pb-4 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <p className="text-slate-500 font-medium text-sm mb-1 uppercase tracking-widest">Base Price</p>
              <p className="text-3xl font-black text-[#FF6321]">₹{pkg.price.toLocaleString()} <span className="text-sm text-slate-400 font-medium tracking-normal">/ person</span></p>
            </div>
            <button onClick={() => setShowCheckout(true)} className="px-8 py-4 bg-teal-600 text-white font-bold rounded-xl shadow-lg shadow-teal-200 hover:bg-teal-700 transition">
              Book This Package
            </button>
          </div>
        </div>

        {/* Content Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-8">
             <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
               <h2 className="text-2xl font-bold text-slate-900 mb-6">About the Trip</h2>
               <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed font-medium whitespace-pre-wrap">
                 {pkg.description || "No detailed description provided for this package yet."}
               </div>
             </div>

             <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
               <h2 className="text-2xl font-bold text-slate-900 mb-6">Itinerary</h2>
               <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed font-medium whitespace-pre-wrap">
                 {pkg.itineraryText ? pkg.itineraryText : "Detailed daily itinerary will be provided upon booking confirmation or by request."}
               </div>
             </div>
          </div>
          
          {/* Sidebar */}
          <div className="space-y-6">
             <div className="bg-orange-50 border border-orange-100 p-6 rounded-3xl text-orange-900">
               <ShieldCheck className="w-8 h-8 text-orange-500 mb-4" />
               <h3 className="font-bold text-lg mb-2">TravelMint Guarantee</h3>
               <p className="text-sm font-medium text-orange-800/80 leading-relaxed">Book securely. All our packages include 24/7 dedicated assistance and secure payment options.</p>
             </div>

             <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl text-white">
               <Ticket className="w-8 h-8 text-teal-400 mb-4" />
               <h3 className="font-bold text-lg mb-2">Have a Discount Code?</h3>
               <p className="text-sm text-slate-400 font-medium mb-4">You can apply promo codes during the checkout process to get instant discounts.</p>
               <button onClick={() => setShowCheckout(true)} className="w-full py-3 bg-white/10 hover:bg-white/20 transition-colors rounded-xl font-bold text-sm border border-white/10">Apply at Checkout</button>
             </div>
          </div>
        </div>
      </div>

      {/* Checkout Modal */}
      {showCheckout && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => !isSubmitting && !isSuccess && setShowCheckout(false)} />
          <div className="bg-white rounded-3xl w-full max-w-3xl relative z-10 flex flex-col max-h-[90vh] overflow-hidden shadow-2xl">
            
            {/* Modal Header */}
            <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <div>
                <h3 className="text-xl font-black text-slate-900">Complete Your Booking</h3>
                <p className="text-sm text-slate-500 font-medium mt-1">{pkg.title}</p>
              </div>
              {!isSubmitting && !isSuccess && (
                <button onClick={() => setShowCheckout(false)} className="w-8 h-8 bg-slate-200 rounded-full flex items-center justify-center text-slate-600 hover:bg-slate-300">
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Modal Body */}
            <div className="flex-1 overflow-y-auto w-full">
              {isSuccess ? (
                <div className="p-12 flex flex-col items-center text-center">
                   <CheckCircle className="w-20 h-20 text-green-500 mb-6" />
                   <h2 className="text-3xl font-black text-slate-900 mb-4">Booking Request Sent!</h2>
                   <p className="text-slate-600 text-lg">Thank you, {contactName}. Our team will contact you shortly to confirm the final details and payment.</p>
                   <p className="text-sm text-slate-400 mt-8 font-medium">Redirecting you to the home page...</p>
                </div>
              ) : !user ? (
                <div className="p-12 flex flex-col items-center text-center">
                  <ShieldCheck className="w-16 h-16 text-teal-500 mb-6" />
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">You need an account to book</h2>
                  <p className="text-slate-600 mb-8 max-w-sm">Please sign in with Google to continue booking this package. It ensures we have the right contact details.</p>
                  <button onClick={loginWithGoogle} className="px-8 py-3.5 bg-[#FF6321] hover:bg-[#e05318] text-white font-bold rounded-full shadow-md text-lg transition-colors">
                    Sign in with Google
                  </button>
                </div>
              ) : (
                <div className="p-6 md:p-8 flex flex-col md:flex-row gap-8">
                  {/* Form Left Side */}
                  <div className="flex-1">
                    <form id="booking-form" onSubmit={handleBookingSubmit} className="space-y-5">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Travel Date</label>
                          <input required type="date" value={travelDate} onChange={e => setTravelDate(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-800 focus:ring-2 focus:ring-teal-500/20 outline-none" />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Travelers</label>
                          <input required type="number" min="1" max="50" value={travelers} onChange={e => setTravelers(Number(e.target.value) || 1)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-800 focus:ring-2 focus:ring-teal-500/20 outline-none" />
                        </div>
                      </div>
                      
                      <div>
                        <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Primary Contact Name</label>
                        <input required type="text" value={contactName} onChange={e => setContactName(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-800 focus:ring-2 focus:ring-teal-500/20 outline-none" placeholder="Enter full name" />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Contact Phone</label>
                        <input required type="tel" value={contactPhone} onChange={e => setContactPhone(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-800 focus:ring-2 focus:ring-teal-500/20 outline-none" placeholder="+91 XXXXX XXXXX" />
                      </div>
                    </form>
                  </div>
                  
                  {/* Summary / Right Side */}
                  <div className="w-full md:w-72 bg-slate-50 rounded-2xl p-6 border border-slate-100 flex flex-col">
                     <h4 className="font-bold text-slate-900 mb-4">Price Summary</h4>
                     <div className="flex justify-between text-sm text-slate-600 mb-3">
                       <span>Base Price</span>
                       <span className="font-medium">₹{pkg.price.toLocaleString()}</span>
                     </div>
                     <div className="flex justify-between text-sm text-slate-600 mb-4 pb-4 border-b border-slate-200">
                       <span>Travelers</span>
                       <span className="font-medium">x {travelers}</span>
                     </div>
                     <div className="flex justify-between text-slate-800 font-bold mb-6">
                       <span>Subtotal</span>
                       <span>₹{subtotal.toLocaleString()}</span>
                     </div>
                     
                     {/* Promo Code area */}
                     <div className="mb-6 pb-6 border-b border-slate-200">
                       <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Promo Code</label>
                       <div className="flex gap-2">
                         <input 
                           type="text" 
                           value={discountCode} 
                           onChange={e => setDiscountCode(e.target.value)} 
                           className="flex-1 bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm uppercase text-slate-800 focus:ring-2 focus:ring-teal-500/20 outline-none" 
                           placeholder="Code" 
                           disabled={!!appliedDiscount || isApplyingDiscount}
                         />
                         {!appliedDiscount ? (
                           <button onClick={handleApplyDiscount} disabled={isApplyingDiscount} className="bg-slate-800 text-white px-3 py-2 rounded-lg text-sm font-bold hover:bg-slate-700 disabled:opacity-50 transition">
                             {isApplyingDiscount ? '...' : 'Apply'}
                           </button>
                         ) : (
                           <button onClick={() => { setAppliedDiscount(null); setDiscountCode(''); }} className="bg-red-50 text-red-600 px-3 py-2 rounded-lg text-sm font-bold hover:bg-red-100 transition">
                             <X className="w-4 h-4" />
                           </button>
                         )}
                       </div>
                       {discountError && <p className="text-red-500 text-xs font-medium mt-2">{discountError}</p>}
                       {appliedDiscount && (
                         <div className="mt-3 flex justify-between text-sm text-green-600 font-bold">
                           <span>Discount ({appliedDiscount.code})</span>
                           <span>- ₹{discountAmount.toLocaleString()}</span>
                         </div>
                       )}
                     </div>

                     <div className="flex justify-between items-baseline mb-6">
                       <span className="font-bold text-slate-900">Total</span>
                       <span className="text-2xl font-black text-[#FF6321]">₹{total.toLocaleString()}</span>
                     </div>

                     <button 
                       type="submit" 
                       form="booking-form"
                       disabled={isSubmitting} 
                       className="w-full py-4 bg-teal-600 text-white font-bold rounded-xl shadow-md hover:bg-teal-700 disabled:opacity-70 transition flex justify-center items-center gap-2 mt-auto"
                     >
                       {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Confirm Booking'}
                     </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
