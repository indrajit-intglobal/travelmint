'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/components/AuthProvider';
import { db } from '@/lib/firebase';
import { collection, query, getDocs, updateDoc, doc, setDoc, deleteDoc } from 'firebase/firestore';
import { Loader2, Users, CalendarDays, KeyRound, AlertTriangle, Package, Plus, Trash2, Edit2, TicketPercent, MessageSquareQuote, ImageIcon, Settings, UploadCloud } from 'lucide-react';

export default function AdminPage() {
  const { user, isAdmin, loading } = useAuth();
  const router = useRouter();
  
  const [activeTab, setActiveTab] = useState<'bookings' | 'packages' | 'users' | 'discounts' | 'testimonials' | 'gallery' | 'seo'>('bookings');
  
  const [users, setUsers] = useState<any[]>([]);
  const [bookings, setBookings] = useState<any[]>([]);
  const [packages, setPackages] = useState<any[]>([]);
  const [discounts, setDiscounts] = useState<any[]>([]);
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [gallery, setGallery] = useState<any[]>([]);
  const [seo, setSeo] = useState<any[]>([]);
  const [loadingData, setLoadingData] = useState(true);

  // Form State for Packages
  const [isAddingPackage, setIsAddingPackage] = useState(false);
  const [editingPkgId, setEditingPkgId] = useState<string | null>(null);
  const [pkgForm, setPkgForm] = useState({
    title: '', location: '', price: '', duration: '', type: 'Domestic', budget: 'Medium', imageUrl: '', description: '', itineraryText: '', isActive: true
  });
  
  // Generic adding state
  const [isAddingGeneric, setIsAddingGeneric] = useState(false);
  const [discountForm, setDiscountForm] = useState({ code: '', type: 'percentage', value: '', isActive: true });
  const [testimonialForm, setTestimonialForm] = useState({ authorName: '', content: '', rating: '5', isActive: true });
  const [galleryForm, setGalleryForm] = useState({ title: '', imageUrl: '', isActive: true });
  const [seoForm, setSeoForm] = useState({ key: '', value: '' });

  // Image Upload State
  const [isUploadingImage, setIsUploadingImage] = useState(false);

  const uploadToCloudinary = async (file: File) => {
    const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
    const uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;

    if (!cloudName || !uploadPreset) {
      throw new Error("Cloudinary credentials are missing. Please add NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME and NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET to your environment variables.");
    }

    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', uploadPreset);

    const res = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
      method: 'POST',
      body: formData,
    });

    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error?.message || "Failed to upload image.");
    }

    const data = await res.json();
    return data.secure_url;
  };

  useEffect(() => {
    if (!loading && !user) {
      router.push('/');
    }
  }, [user, loading, router]);

  useEffect(() => {
    const fetchData = async () => {
      if (!user || !isAdmin) return;
      try {
        const [usersSnap, bookingsSnap, packagesSnap, discountsSnap, testimonialsSnap, gallerySnap, seoSnap] = await Promise.all([
          getDocs(query(collection(db, 'users'))),
          getDocs(query(collection(db, 'bookings'))),
          getDocs(query(collection(db, 'packages'))),
          getDocs(query(collection(db, 'discounts'))),
          getDocs(query(collection(db, 'testimonials'))),
          getDocs(query(collection(db, 'gallery'))),
          getDocs(query(collection(db, 'settings')))
        ]);
        
        const fetchedUsers = usersSnap.docs.map(d => ({id: d.id, ...d.data()}));
        const fetchedBookings = bookingsSnap.docs.map(d => ({id: d.id, ...d.data()}));
        const fetchedPackages = packagesSnap.docs.map(d => ({id: d.id, ...d.data()}));
        const fetchedDiscounts = discountsSnap.docs.map(d => ({id: d.id, ...d.data()}));
        const fetchedTestimonials = testimonialsSnap.docs.map(d => ({id: d.id, ...d.data()}));
        const fetchedGallery = gallerySnap.docs.map(d => ({id: d.id, ...d.data()}));
        const fetchedSeo = seoSnap.docs.map(d => ({id: d.id, ...d.data()}));
        
        fetchedUsers.sort((a: any, b: any) => b.createdAt - a.createdAt);
        fetchedBookings.sort((a: any, b: any) => b.createdAt - a.createdAt);
        fetchedPackages.sort((a: any, b: any) => b.createdAt - a.createdAt);

        setUsers(fetchedUsers);
        setBookings(fetchedBookings);
        setPackages(fetchedPackages);
        setDiscounts(fetchedDiscounts);
        setTestimonials(fetchedTestimonials);
        setGallery(fetchedGallery);
        setSeo(fetchedSeo);
      } catch (error) {
        console.error("Error fetching admin data:", error);
      } finally {
        setLoadingData(false);
      }
    };

    if (isAdmin) fetchData();
    else if (!loading && user && !isAdmin) {
      setLoadingData(false);
    }
  }, [user, isAdmin, loading]);

  const updateBookingStatus = async (id: string, status: string, travelDate: string, travelers: number, destination: string, contactName: string, contactPhone: string) => {
    try {
      await updateDoc(doc(db, 'bookings', id), { 
        status, 
        travelDate, 
        travelers, 
        destination, 
        contactName, 
        contactPhone,
        updatedAt: Date.now() 
      });
      setBookings(bookings.map(b => b.id === id ? { ...b, status, updatedAt: Date.now() } : b));
    } catch (e) {
      console.error(e);
      alert("Failed to update status");
    }
  };

  const makeAdmin = async (userId: string, displayName: string, email: string, createdAt: number) => {
    try {
      await updateDoc(doc(db, 'users', userId), { 
        role: 'admin', 
        displayName,
        updatedAt: Date.now() 
      });
      setUsers(users.map(u => u.id === userId ? { ...u, role: 'admin', updatedAt: Date.now() } : u));
    } catch (e) {
      console.error(e);
      alert("Failed to update user role");
    }
  }

  const handleSavePackage = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingPkgId) {
        await updateDoc(doc(db, 'packages', editingPkgId), {
          title: pkgForm.title,
          location: pkgForm.location,
          price: Number(pkgForm.price),
          duration: pkgForm.duration,
          type: pkgForm.type,
          budget: pkgForm.budget,
          imageUrl: pkgForm.imageUrl,
          description: pkgForm.description || '',
          itineraryText: pkgForm.itineraryText || '',
          isActive: pkgForm.isActive,
          updatedAt: Date.now()
        });
        setPackages(packages.map(p => p.id === editingPkgId ? { 
          ...p, ...pkgForm, price: Number(pkgForm.price), updatedAt: Date.now() 
        } : p));
      } else {
        const newPkgRef = doc(collection(db, 'packages'));
        const newPackage = {
          title: pkgForm.title,
          location: pkgForm.location,
          price: Number(pkgForm.price),
          duration: pkgForm.duration,
          type: pkgForm.type,
          budget: pkgForm.budget,
          imageUrl: pkgForm.imageUrl,
          description: pkgForm.description || '',
          itineraryText: pkgForm.itineraryText || '',
          isActive: pkgForm.isActive,
          createdAt: Date.now(),
          updatedAt: Date.now()
        };
        await setDoc(newPkgRef, newPackage);
        setPackages([{ id: newPkgRef.id, ...newPackage }, ...packages]);
      }
      setIsAddingPackage(false);
      setEditingPkgId(null);
      setPkgForm({ title: '', location: '', price: '', duration: '', type: 'Domestic', budget: 'Medium', imageUrl: '', description: '', itineraryText: '', isActive: true });
    } catch (error) {
      console.error(error);
      alert("Failed to save package.");
    }
  }

  const handleEditClick = (pkg: any) => {
    setPkgForm({
       title: pkg.title,
       location: pkg.location,
       price: pkg.price.toString(),
       duration: pkg.duration,
       type: pkg.type,
       budget: pkg.budget,
       imageUrl: pkg.imageUrl || '',
       description: pkg.description || '',
       itineraryText: pkg.itineraryText || '',
       isActive: Boolean(pkg.isActive)
    });
    setEditingPkgId(pkg.id);
    setIsAddingPackage(true);
    setActiveTab('packages');
  }

  const deletePackage = async (id: string) => {
    if (!confirm("Are you sure you want to delete this package?")) return;
    try {
      await deleteDoc(doc(db, 'packages', id));
      setPackages(packages.filter(p => p.id !== id));
    } catch(e) {
      console.error(e);
    }
  }

  const togglePackageActive = async (id: string, currentStatus: boolean, p: any) => {
    try {
      await updateDoc(doc(db, 'packages', id), { 
        ...p,
        isActive: !currentStatus,
        updatedAt: Date.now() 
      });
      setPackages(packages.map(pkg => pkg.id === id ? { ...pkg, isActive: !currentStatus, updatedAt: Date.now() } : pkg));
    } catch(e) {
      console.error(e);
    }
  }

  const deleteGeneric = async (collectionName: string, id: string, setLocalState: any, localState: any[]) => {
    if (!confirm(`Are you sure you want to delete this item?`)) return;
    try {
      await deleteDoc(doc(db, collectionName, id));
      setLocalState(localState.filter(item => item.id !== id));
    } catch(e) {
      console.error(e);
      alert("Failed to delete.");
    }
  }

  const handleAddDiscount = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const docId = discountForm.code.toUpperCase();
      const newRef = doc(db, 'discounts', docId);
      const newItem = { ...discountForm, code: docId, value: Number(discountForm.value), createdAt: Date.now(), updatedAt: Date.now() };
      await setDoc(newRef, newItem);
      setDiscounts([{ id: newRef.id, ...newItem }, ...discounts]);
      setIsAddingGeneric(false);
      setDiscountForm({ code: '', type: 'percentage', value: '', isActive: true });
    } catch (e) {
      console.error(e); alert("Failed to add discount.");
    }
  }

  const handleAddTestimonial = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const newRef = doc(collection(db, 'testimonials'));
      const newItem = { ...testimonialForm, rating: Number(testimonialForm.rating), createdAt: Date.now(), updatedAt: Date.now() };
      await setDoc(newRef, newItem);
      setTestimonials([{ id: newRef.id, ...newItem }, ...testimonials]);
      setIsAddingGeneric(false);
      setTestimonialForm({ authorName: '', content: '', rating: '5', isActive: true });
    } catch (e) {
      console.error(e); alert("Failed to add testimonial.");
    }
  }

  const handleAddGallery = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const newRef = doc(collection(db, 'gallery'));
      const newItem = { ...galleryForm, createdAt: Date.now(), updatedAt: Date.now() };
      await setDoc(newRef, newItem);
      setGallery([{ id: newRef.id, ...newItem }, ...gallery]);
      setIsAddingGeneric(false);
      setGalleryForm({ title: '', imageUrl: '', isActive: true });
    } catch (e) {
      console.error(e); alert("Failed to add image.");
    }
  }

  const handleAddSeo = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const newRef = doc(collection(db, 'settings'));
      const newItem = { ...seoForm, updatedAt: Date.now() };
      await setDoc(newRef, newItem);
      setSeo([{ id: newRef.id, ...newItem }, ...seo]);
      setIsAddingGeneric(false);
      setSeoForm({ key: '', value: '' });
    } catch (e) {
      console.error(e); alert("Failed to save setting.");
    }
  }

  if (loading || loadingData) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <Loader2 className="w-8 h-8 animate-spin text-teal-600" />
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center pt-20 px-4 text-center">
        <AlertTriangle className="w-16 h-16 text-orange-500 mb-6" />
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Access Denied</h1>
        <p className="text-slate-600">You don't have administrator permissions to view this page.</p>
        <button onClick={() => router.push('/')} className="mt-8 px-6 py-2 bg-teal-600 text-white rounded-full font-bold">Return Home</button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        <div className="flex flex-col md:flex-row gap-8 mt-6">
          
          {/* Sidebar Menu */}
          <div className="w-full md:w-64 flex-shrink-0">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 sticky top-32">
              <div className="mb-6 px-2">
                <h2 className="text-lg font-black text-slate-900 tracking-tight">Admin Console</h2>
                <p className="text-xs text-slate-500">Manage TravelMint</p>
              </div>
              
              <div className="flex flex-col gap-1.5">
                <button 
                  onClick={() => setActiveTab('bookings')} 
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${activeTab === 'bookings' ? 'bg-teal-50 text-teal-700' : 'text-slate-600 hover:bg-slate-50'}`}
                >
                  <CalendarDays className={`w-5 h-5 ${activeTab === 'bookings' ? 'text-teal-600' : 'text-slate-400'}`} />
                  Bookings
                </button>
                <button 
                  onClick={() => setActiveTab('packages')} 
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${activeTab === 'packages' ? 'bg-teal-50 text-teal-700' : 'text-slate-600 hover:bg-slate-50'}`}
                >
                  <Package className={`w-5 h-5 ${activeTab === 'packages' ? 'text-teal-600' : 'text-slate-400'}`} />
                  Packages
                </button>
                <button 
                  onClick={() => setActiveTab('users')} 
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${activeTab === 'users' ? 'bg-teal-50 text-teal-700' : 'text-slate-600 hover:bg-slate-50'}`}
                >
                  <Users className={`w-5 h-5 ${activeTab === 'users' ? 'text-teal-600' : 'text-slate-400'}`} />
                  Users
                </button>
                <button 
                  onClick={() => setActiveTab('discounts')} 
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${activeTab === 'discounts' ? 'bg-teal-50 text-teal-700' : 'text-slate-600 hover:bg-slate-50'}`}
                >
                  <TicketPercent className={`w-5 h-5 ${activeTab === 'discounts' ? 'text-teal-600' : 'text-slate-400'}`} />
                  Discounts
                </button>
                <button 
                  onClick={() => setActiveTab('testimonials')} 
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${activeTab === 'testimonials' ? 'bg-teal-50 text-teal-700' : 'text-slate-600 hover:bg-slate-50'}`}
                >
                  <MessageSquareQuote className={`w-5 h-5 ${activeTab === 'testimonials' ? 'text-teal-600' : 'text-slate-400'}`} />
                  Testimonials
                </button>
                <button 
                  onClick={() => setActiveTab('gallery')} 
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${activeTab === 'gallery' ? 'bg-teal-50 text-teal-700' : 'text-slate-600 hover:bg-slate-50'}`}
                >
                  <ImageIcon className={`w-5 h-5 ${activeTab === 'gallery' ? 'text-teal-600' : 'text-slate-400'}`} />
                  Gallery
                </button>
                <button 
                  onClick={() => setActiveTab('seo')} 
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${activeTab === 'seo' ? 'bg-teal-50 text-teal-700' : 'text-slate-600 hover:bg-slate-50'}`}
                >
                  <Settings className={`w-5 h-5 ${activeTab === 'seo' ? 'text-teal-600' : 'text-slate-400'}`} />
                  SEO & Settings
                </button>
              </div>
            </div>
          </div>
          
          {/* Main Content Area */}
          <div className="flex-1 min-w-0">
            
            {/* BOOKINGS VIEW */}
            {activeTab === 'bookings' && (
              <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900">Manage Bookings</h2>
                    <p className="text-slate-500 text-sm mt-1">Review and update custom tour requests.</p>
                  </div>
                  <span className="bg-slate-100 text-slate-700 font-bold px-4 py-1.5 rounded-full text-sm">{bookings.length} Total</span>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200">
                        <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Destination & Guest</th>
                        <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Dates & Details</th>
                        <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                        <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Date Created</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {bookings.map(book => (
                        <tr key={book.id} className="hover:bg-slate-50/50 transition-colors">
                          <td className="p-4">
                            <p className="font-bold text-slate-900">{book.destination}</p>
                            <p className="text-sm font-medium text-slate-600 mt-1">{book.contactName}</p>
                            <p className="text-xs text-slate-500">{book.contactPhone}</p>
                          </td>
                          <td className="p-4">
                            <p className="font-medium text-slate-800 text-sm">{book.travelDate}</p>
                            <p className="text-xs text-slate-500 mt-1">{book.travelers} Travelers • Budget: {book.budget}</p>
                          </td>
                          <td className="p-4">
                            <select 
                              value={book.status} 
                              onChange={(e) => updateBookingStatus(book.id, e.target.value, book.travelDate, book.travelers, book.destination, book.contactName, book.contactPhone)}
                              className={`text-xs font-bold px-3 py-1.5 rounded-[8px] border-0 uppercase cursor-pointer focus:ring-2 appearance-none outline-none ${
                                book.status === 'confirmed' ? 'bg-green-100 text-green-700 focus:ring-green-500/20' :
                                book.status === 'cancelled' ? 'bg-red-100 text-red-700 focus:ring-red-500/20' :
                                'bg-orange-100 text-orange-700 focus:ring-orange-500/20'
                              }`}
                            >
                              <option value="pending">Pending</option>
                              <option value="confirmed">Confirmed</option>
                              <option value="cancelled">Cancelled</option>
                            </select>
                          </td>
                          <td className="p-4 text-sm text-slate-500">
                            {new Date(book.createdAt).toLocaleDateString()}
                          </td>
                        </tr>
                      ))}
                      {bookings.length === 0 && (
                        <tr>
                          <td colSpan={4} className="p-8 text-center text-slate-500">No custom bookings found.</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
            
            {/* PACKAGES VIEW */}
            {activeTab === 'packages' && (
              <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900">Travel Packages</h2>
                    <p className="text-slate-500 text-sm mt-1">Add or edit destinations in your catalog.</p>
                  </div>
                  <button onClick={() => {
                      if (isAddingPackage) {
                         setIsAddingPackage(false);
                         setEditingPkgId(null);
                         setPkgForm({ title: '', location: '', price: '', duration: '', type: 'Domestic', budget: 'Medium', imageUrl: '', description: '', itineraryText: '', isActive: true });
                      } else {
                         setIsAddingPackage(true);
                      }
                    }} className="flex items-center justify-center gap-2 bg-teal-600 text-white px-5 py-2.5 rounded-full font-bold shadow-md hover:bg-teal-700 transition-colors">
                    {isAddingPackage ? <Trash2 className="w-4 h-4" /> : <Plus className="w-5 h-5" />}
                    {isAddingPackage ? 'Cancel' : 'Add Package'}
                  </button>
                </div>
                
                {isAddingPackage && (
                  <div className="p-6 border-b-4 border-slate-100 bg-slate-50/50">
                    <form onSubmit={handleSavePackage} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="md:col-span-2">
                        <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Package Image</label>
                        <div className="relative w-full h-48 bg-slate-100 border-2 border-dashed border-slate-300 rounded-2xl flex flex-col items-center justify-center overflow-hidden group hover:border-teal-500 transition-colors">
                          {pkgForm.imageUrl ? (
                            <>
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img src={pkgForm.imageUrl} alt="Preview" className="w-full h-full object-cover" />
                              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <p className="text-white font-bold text-sm">Click to change image</p>
                              </div>
                            </>
                          ) : (
                            <div className="flex flex-col items-center justify-center text-slate-500">
                              {isUploadingImage ? <Loader2 className="w-8 h-8 animate-spin text-teal-500 mb-2" /> : <UploadCloud className="w-8 h-8 text-slate-400 mb-2 group-hover:text-teal-500 transition-colors" />}
                              <p className="font-medium text-sm">{isUploadingImage ? 'Uploading...' : 'Click or drop an image'}</p>
                            </div>
                          )}
                          <input 
                            type="file" 
                            accept="image/*" 
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer text-[0px]"
                            disabled={isUploadingImage}
                            onChange={async (e) => {
                              const file = e.target.files?.[0];
                              if (!file) return;
                              setIsUploadingImage(true);
                              try {
                                const url = await uploadToCloudinary(file);
                                setPkgForm({...pkgForm, imageUrl: url});
                              } catch(error: any) {
                                alert(error.message);
                              } finally {
                                setIsUploadingImage(false);
                              }
                            }}
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Title</label>
                        <input required type="text" value={pkgForm.title} onChange={e => setPkgForm({...pkgForm, title: e.target.value})} className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-slate-800 focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 outline-none" placeholder="e.g. Exotic Bali Escape" />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Location</label>
                        <input required type="text" value={pkgForm.location} onChange={e => setPkgForm({...pkgForm, location: e.target.value})} className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-slate-800 focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 outline-none" placeholder="e.g. Bali, Indonesia" />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Price (INR)</label>
                        <input required type="number" min="0" value={pkgForm.price} onChange={e => setPkgForm({...pkgForm, price: e.target.value})} className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-slate-800 focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 outline-none" placeholder="e.g. 45000" />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Duration</label>
                        <input required type="text" value={pkgForm.duration} onChange={e => setPkgForm({...pkgForm, duration: e.target.value})} className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-slate-800 focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 outline-none" placeholder="e.g. 5 Days / 4 Nights" />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Type</label>
                        <select value={pkgForm.type} onChange={e => setPkgForm({...pkgForm, type: e.target.value})} className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-slate-800 focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 outline-none">
                          <option value="Domestic">Domestic</option>
                          <option value="International">International</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Budget Level</label>
                        <select value={pkgForm.budget} onChange={e => setPkgForm({...pkgForm, budget: e.target.value})} className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-slate-800 focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 outline-none">
                          <option value="Low">Low</option>
                          <option value="Medium">Medium</option>
                          <option value="High">High</option>
                        </select>
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Package Description</label>
                        <textarea required value={pkgForm.description} onChange={e => setPkgForm({...pkgForm, description: e.target.value})} rows={3} className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-slate-800 focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 outline-none" placeholder="Provide a rich description of this travel package..."></textarea>
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Day-by-Day Itinerary</label>
                        <textarea value={pkgForm.itineraryText} onChange={e => setPkgForm({...pkgForm, itineraryText: e.target.value})} rows={5} className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-slate-800 focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 outline-none" placeholder="Day 1: Arrival & Check-in...&#10;Day 2: City Tour..."></textarea>
                      </div>
                      <div className="md:col-span-2 pt-4 flex justify-end">
                         <button type="submit" className="px-8 py-3 bg-[#FF6321] text-white font-bold rounded-xl shadow-md hover:bg-[#e05318] transition-colors">{editingPkgId ? 'Update Package' : 'Save Package'}</button>
                      </div>
                    </form>
                  </div>
                )}
                
                <div className="grid grid-cols-1 gap-0">
                  {packages.map(pkg => (
                    <div key={pkg.id} className="p-6 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-slate-50 transition-colors">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                           <h3 className="text-lg font-bold text-slate-900">{pkg.title}</h3>
                           <span className={`px-2 py-0.5 text-[10px] font-bold uppercase rounded-md tracking-wider ${pkg.isActive ? 'bg-green-100 text-green-700' : 'bg-slate-200 text-slate-600'}`}>
                             {pkg.isActive ? 'Active' : 'Inactive'}
                           </span>
                           <span className="px-2 py-0.5 text-[10px] font-bold uppercase rounded-md tracking-wider bg-blue-100 text-blue-700">
                             {pkg.type}
                           </span>
                        </div>
                        <p className="text-sm font-medium text-slate-500 mb-2">{pkg.location} • {pkg.duration}</p>
                        <p className="font-bold text-teal-600">₹{pkg.price.toLocaleString()}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button onClick={() => togglePackageActive(pkg.id, pkg.isActive, pkg)} className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-bold rounded-lg transition-colors">
                          {pkg.isActive ? 'Deactivate' : 'Activate'}
                        </button>
                        <button onClick={() => handleEditClick(pkg)} className="w-10 h-10 flex items-center justify-center bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-lg transition-colors">
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button onClick={() => deletePackage(pkg.id)} className="w-10 h-10 flex items-center justify-center bg-red-50 hover:bg-red-100 text-red-600 rounded-lg transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                  {packages.length === 0 && !isAddingPackage && (
                     <div className="p-12 text-center text-slate-500">No packages exist in the catalog yet.</div>
                  )}
                </div>
              </div>
            )}
            
            {/* USERS VIEW */}
            {activeTab === 'users' && (
              <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900">Manage Users</h2>
                    <p className="text-slate-500 text-sm mt-1">Review accounts and administrative access.</p>
                  </div>
                  <span className="bg-slate-100 text-slate-700 font-bold px-4 py-1.5 rounded-full text-sm">{users.length} Total</span>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200">
                        <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">User Profile</th>
                        <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Contact</th>
                        <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Role</th>
                        <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {users.map((u: any) => (
                        <tr key={u.id} className="hover:bg-slate-50/50 transition-colors">
                          <td className="p-4">
                            <p className="font-bold text-slate-900">{u.displayName || 'Unknown Profile'}</p>
                            <p className="text-xs text-slate-500 mt-1">Joined {new Date(u.createdAt).toLocaleDateString()}</p>
                          </td>
                          <td className="p-4">
                            <p className="font-medium text-slate-700 text-sm">{u.email}</p>
                            <p className="text-xs text-slate-400 font-mono mt-1 pt-1 opacity-50">{u.id}</p>
                          </td>
                          <td className="p-4">
                            {u.role === 'admin' ? (
                               <span className="inline-flex items-center gap-1.5 text-xs font-bold bg-purple-100 text-purple-700 px-3 py-1.5 rounded-lg uppercase">
                                 <KeyRound className="w-3 h-3" /> Admin
                               </span>
                             ) : (
                               <span className="inline-flex items-center gap-1.5 text-xs font-bold bg-slate-100 text-slate-600 px-3 py-1.5 rounded-lg uppercase">
                                 <Users className="w-3 h-3" /> User
                               </span>
                             )}
                          </td>
                          <td className="p-4 text-right">
                            {u.role !== 'admin' && (
                              <button onClick={(e) => {
                                 if(confirm(`Grant Admin Privileges to ${u.email}?`)) {
                                   makeAdmin(u.id, u.displayName, u.email, u.createdAt);
                                 }
                               }} className="text-xs font-bold bg-slate-800 text-white px-4 py-2 rounded-lg uppercase hover:bg-slate-700 transition-colors shadow-sm">
                                 Make Admin
                               </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
            
            {/* DISCOUNTS VIEW */}
            {activeTab === 'discounts' && (
              <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900">Discount Codes</h2>
                    <p className="text-slate-500 text-sm mt-1">Manage promotional offers and deals.</p>
                  </div>
                  <button onClick={() => setIsAddingGeneric(!isAddingGeneric)} className="flex items-center justify-center gap-2 bg-teal-600 text-white px-5 py-2.5 rounded-full font-bold shadow-md hover:bg-teal-700 transition-colors">
                    {isAddingGeneric ? <Trash2 className="w-4 h-4" /> : <Plus className="w-5 h-5" />}
                    {isAddingGeneric ? 'Cancel' : 'Add Discount'}
                  </button>
                </div>
                {isAddingGeneric && (
                  <div className="p-6 border-b-4 border-slate-100 bg-slate-50/50">
                    <form onSubmit={handleAddDiscount} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Code</label>
                        <input required type="text" value={discountForm.code} onChange={e => setDiscountForm({...discountForm, code: e.target.value.toUpperCase()})} className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-slate-800 uppercase focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 outline-none" placeholder="SUMMER50" />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Discount Type</label>
                        <select value={discountForm.type} onChange={e => setDiscountForm({...discountForm, type: e.target.value})} className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-slate-800 focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 outline-none">
                          <option value="percentage">Percentage (%)</option>
                          <option value="fixed">Fixed Amount (₹)</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Value</label>
                        <input required type="number" min="0" value={discountForm.value} onChange={e => setDiscountForm({...discountForm, value: e.target.value})} className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-slate-800 focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 outline-none" placeholder={discountForm.type === 'percentage' ? "e.g. 15" : "e.g. 5000"} />
                      </div>
                      <div className="md:col-span-2 pt-4 flex justify-end">
                         <button type="submit" className="px-8 py-3 bg-[#FF6321] text-white font-bold rounded-xl shadow-md hover:bg-[#e05318] transition-colors">Save Discount</button>
                      </div>
                    </form>
                  </div>
                )}
                <div className="grid grid-cols-1 gap-0">
                  {discounts.map(d => (
                    <div key={d.id} className="p-6 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-slate-50 transition-colors">
                      <div className="flex-1">
                         <h3 className="text-xl font-bold bg-slate-100 inline-block px-3 py-1 rounded-lg text-slate-900 border border-slate-200 uppercase tracking-wide">{d.code}</h3>
                         <p className="font-bold text-teal-600 mt-2">{d.type === 'percentage' ? `${d.value}% Off` : `₹${d.value.toLocaleString()} Off`}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button onClick={() => deleteGeneric('discounts', d.id, setDiscounts, discounts)} className="w-10 h-10 flex items-center justify-center bg-red-50 hover:bg-red-100 text-red-600 rounded-lg transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                  {discounts.length === 0 && !isAddingGeneric && <div className="p-12 text-center text-slate-500">No active discounts configured.</div>}
                </div>
              </div>
            )}

            {/* TESTIMONIALS VIEW */}
            {activeTab === 'testimonials' && (
              <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900">Testimonials</h2>
                    <p className="text-slate-500 text-sm mt-1">Manage public customer reviews.</p>
                  </div>
                  <button onClick={() => setIsAddingGeneric(!isAddingGeneric)} className="flex items-center justify-center gap-2 bg-teal-600 text-white px-5 py-2.5 rounded-full font-bold shadow-md hover:bg-teal-700 transition-colors">
                    {isAddingGeneric ? <Trash2 className="w-4 h-4" /> : <Plus className="w-5 h-5" />}
                    {isAddingGeneric ? 'Cancel' : 'Add Testimonial'}
                  </button>
                </div>
                {isAddingGeneric && (
                  <div className="p-6 border-b-4 border-slate-100 bg-slate-50/50">
                    <form onSubmit={handleAddTestimonial} className="grid grid-cols-1 gap-6">
                      <div>
                        <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Customer Name</label>
                        <input required type="text" value={testimonialForm.authorName} onChange={e => setTestimonialForm({...testimonialForm, authorName: e.target.value})} className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-slate-800 focus:ring-2 focus:ring-teal-500/20 outline-none" />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Review Content</label>
                        <textarea required value={testimonialForm.content} onChange={e => setTestimonialForm({...testimonialForm, content: e.target.value})} rows={3} className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-slate-800 focus:ring-2 focus:ring-teal-500/20 outline-none" />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Rating (1-5)</label>
                        <input required type="number" min="1" max="5" value={testimonialForm.rating} onChange={e => setTestimonialForm({...testimonialForm, rating: e.target.value})} className="w-32 bg-white border border-slate-200 rounded-xl px-4 py-3 text-slate-800 outline-none" />
                      </div>
                      <div className="pt-2 flex justify-end">
                         <button type="submit" className="px-8 py-3 bg-[#FF6321] text-white font-bold rounded-xl shadow-md hover:bg-[#e05318] transition-colors">Publish Testimonial</button>
                      </div>
                    </form>
                  </div>
                )}
                <div className="grid grid-cols-1 gap-0">
                  {testimonials.map(t => (
                    <div key={t.id} className="p-6 border-b border-slate-100 flex flex-col gap-2 hover:bg-slate-50 transition-colors">
                      <div className="flex items-center justify-between">
                         <h3 className="text-lg font-bold text-slate-900">{t.authorName}</h3>
                         <button onClick={() => deleteGeneric('testimonials', t.id, setTestimonials, testimonials)} className="text-red-500 hover:text-red-700"><Trash2 className="w-4 h-4" /></button>
                      </div>
                      <p className="text-amber-500 font-black tracking-widest text-sm">{'★'.repeat(t.rating)}{'☆'.repeat(5-t.rating)}</p>
                      <p className="text-slate-600 italic text-sm line-clamp-3">"{t.content}"</p>
                    </div>
                  ))}
                  {testimonials.length === 0 && !isAddingGeneric && <div className="p-12 text-center text-slate-500">No testimonials published.</div>}
                </div>
              </div>
            )}

            {/* GALLERY VIEW */}
            {activeTab === 'gallery' && (
              <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900">Photo Gallery</h2>
                    <p className="text-slate-500 text-sm mt-1">Manage public site images.</p>
                  </div>
                  <button onClick={() => setIsAddingGeneric(!isAddingGeneric)} className="flex items-center justify-center gap-2 bg-teal-600 text-white px-5 py-2.5 rounded-full font-bold shadow-md hover:bg-teal-700 transition-colors">
                    {isAddingGeneric ? <Trash2 className="w-4 h-4" /> : <Plus className="w-5 h-5" />}
                    {isAddingGeneric ? 'Cancel' : 'Add Image'}
                  </button>
                </div>
                {isAddingGeneric && (
                  <div className="p-6 border-b-4 border-slate-100 bg-slate-50/50">
                    <form onSubmit={handleAddGallery} className="grid grid-cols-1 gap-6">
                      <div>
                        <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Image Title</label>
                        <input required type="text" value={galleryForm.title} onChange={e => setGalleryForm({...galleryForm, title: e.target.value})} className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-slate-800 outline-none" placeholder="e.g. Kyoto Temple Details" />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Upload Photo</label>
                        <div className="relative w-full h-56 bg-slate-100 border-2 border-dashed border-slate-300 rounded-2xl flex flex-col items-center justify-center overflow-hidden group hover:border-teal-500 transition-colors cursor-pointer">
                          {galleryForm.imageUrl ? (
                            <>
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img src={galleryForm.imageUrl} alt="Preview" className="w-full h-full object-cover" />
                              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <p className="text-white font-bold text-sm">Change Image</p>
                              </div>
                            </>
                          ) : (
                            <div className="flex flex-col items-center justify-center text-slate-500">
                              {isUploadingImage ? <Loader2 className="w-8 h-8 animate-spin text-teal-500 mb-2" /> : <UploadCloud className="w-8 h-8 text-slate-400 mb-2 group-hover:text-teal-500 transition-colors" />}
                              <p className="font-medium text-sm">{isUploadingImage ? 'Uploading to Cloudinary...' : 'Click here to upload an image'}</p>
                            </div>
                          )}
                          <input 
                            required={!galleryForm.imageUrl}
                            type="file" 
                            accept="image/*" 
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer text-[0px]"
                            disabled={isUploadingImage}
                            onChange={async (e) => {
                              const file = e.target.files?.[0];
                              if (!file) return;
                              setIsUploadingImage(true);
                              try {
                                const url = await uploadToCloudinary(file);
                                setGalleryForm({...galleryForm, imageUrl: url});
                              } catch(error: any) {
                                alert(error.message);
                              } finally {
                                setIsUploadingImage(false);
                              }
                            }}
                          />
                        </div>
                      </div>
                      <div className="pt-2 flex justify-end">
                         <button type="submit" disabled={isUploadingImage || !galleryForm.imageUrl} className="px-8 py-3 bg-[#FF6321] text-white font-bold rounded-xl shadow-md transition-colors disabled:opacity-50">Add to Gallery</button>
                      </div>
                    </form>
                  </div>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 p-6">
                  {gallery.map(img => (
                    <div key={img.id} className="relative group rounded-2xl overflow-hidden aspect-[4/3] bg-slate-100 border border-slate-200">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={img.imageUrl} alt={img.title} className="w-full h-full object-cover" onError={(e) => (e.currentTarget.src = "https://picsum.photos/seed/fallback/400/300")} />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-opacity flex justify-between items-end">
                        <p className="text-white font-bold text-sm truncate">{img.title}</p>
                        <button onClick={() => deleteGeneric('gallery', img.id, setGallery, gallery)} className="text-red-400 hover:text-red-500 bg-white/10 p-1.5 rounded-lg backdrop-blur-sm"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </div>
                  ))}
                </div>
                {gallery.length === 0 && !isAddingGeneric && <div className="p-12 text-center text-slate-500">No images in gallery.</div>}
              </div>
            )}

            {/* SEO & SETTINGS VIEW */}
            {activeTab === 'seo' && (
              <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900">SEO & Settings</h2>
                    <p className="text-slate-500 text-sm mt-1">Configure global meta tags and system variables.</p>
                  </div>
                  <button onClick={() => setIsAddingGeneric(!isAddingGeneric)} className="flex items-center justify-center gap-2 bg-teal-600 text-white px-5 py-2.5 rounded-full font-bold shadow-md hover:bg-teal-700 transition-colors">
                    {isAddingGeneric ? <Trash2 className="w-4 h-4" /> : <Plus className="w-5 h-5" />}
                    {isAddingGeneric ? 'Cancel' : 'Add Property'}
                  </button>
                </div>
                {isAddingGeneric && (
                  <div className="p-6 border-b-4 border-slate-100 bg-slate-50/50">
                    <form onSubmit={handleAddSeo} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Key (e.g. meta_description)</label>
                        <input required type="text" value={seoForm.key} onChange={e => setSeoForm({...seoForm, key: e.target.value})} className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-slate-800 outline-none font-mono text-sm" />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Value</label>
                        <input required type="text" value={seoForm.value} onChange={e => setSeoForm({...seoForm, value: e.target.value})} className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-slate-800 outline-none" />
                      </div>
                      <div className="md:col-span-2 pt-2 flex justify-end">
                         <button type="submit" className="px-8 py-3 bg-slate-900 text-white font-bold rounded-xl shadow-md transition-colors">Save Property</button>
                      </div>
                    </form>
                  </div>
                )}
                <div className="grid grid-cols-1 divide-y divide-slate-100">
                  {seo.map(setting => (
                    <div key={setting.id} className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-slate-50 transition-colors">
                      <div className="flex-1">
                         <h3 className="text-sm font-mono font-bold text-slate-800 bg-slate-100 inline-block px-2 py-1 rounded">{setting.key}</h3>
                         <p className="text-slate-600 mt-2">{setting.value}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button onClick={() => deleteGeneric('settings', setting.id, setSeo, seo)} className="text-red-500 hover:text-red-700 p-2"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </div>
                  ))}
                  {seo.length === 0 && !isAddingGeneric && <div className="p-12 text-center text-slate-500">No settings defined.</div>}
                </div>
              </div>
            )}
            
          </div>
        </div>
      </div>
    </div>
  );
}
