'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, Plane, Phone, User as UserIcon, LogOut, LayoutDashboard } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/components/AuthProvider';
import { loginWithGoogle, logout } from '@/lib/firebase';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { user, isAdmin, loading } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsMobileMenuOpen(false);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsProfileMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Destinations', href: '/destinations' },
    { name: 'Group Tours', href: '/group-tours' },
    { name: 'Custom Tour', href: '/custom-tour' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          isScrolled || isMobileMenuOpen || pathname !== '/'
            ? 'bg-white/70 backdrop-blur-[12px] border-b border-white/30 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] py-4'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between transition-all">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-teal-600 flex items-center justify-center text-white shadow-sm transition-all">
              <Plane className="w-5 h-5 -rotate-45" />
            </div>
            <span
              className={`font-bold text-2xl tracking-tight transition-colors text-slate-800`}
            >
              Travel<span className="text-teal-600">Mint</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <ul className="flex items-center gap-6">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className={`text-sm font-medium transition-colors hover:text-teal-600 ${
                        isActive
                          ? 'text-teal-600'
                          : 'text-slate-500'
                      }`}
                    >
                      {link.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="flex items-center gap-4 border-l pl-4 border-slate-300/30">
              <Link
                href="tel:+919876543210"
                className={`flex items-center gap-2 text-sm font-medium transition-colors text-slate-700 hover:text-teal-600 mr-2`}
              >
                <Phone className="w-4 h-4" />
                <span className="hidden lg:inline">+91 98765 43210</span>
              </Link>
              
              {!loading && (
                <>
                  {user ? (
                    <div className="relative">
                      <button
                        onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                        className={`flex items-center justify-center w-10 h-10 rounded-full transition-all bg-teal-100 text-teal-700 hover:bg-teal-200 border-2 border-white shadow-sm`}
                      >
                        {user.photoURL ? (
                           <img src={user.photoURL} alt="profile" className="w-full h-full rounded-full object-cover" />
                        ) : (
                           <span className="font-bold">{user.displayName?.charAt(0) || 'U'}</span>
                        )}
                      </button>
                      
                      <AnimatePresence>
                        {isProfileMenuOpen && (
                          <motion.div 
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 10 }}
                            className="absolute right-0 mt-2 w-48 bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden"
                          >
                            <div className="px-4 py-3 border-b border-slate-50 bg-slate-50">
                              <p className="text-sm font-semibold text-slate-800 truncate">{user.displayName || 'Traveler'}</p>
                              <p className="text-xs text-slate-500 truncate">{user.email}</p>
                            </div>
                            <div className="p-2 flex flex-col gap-1">
                              {isAdmin ? (
                                <Link href="/admin" className="px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 rounded-lg flex items-center gap-2 font-medium">
                                  <LayoutDashboard className="w-4 h-4" /> Admin Panel
                                </Link>
                              ) : (
                                <Link href="/profile" className="px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 rounded-lg flex items-center gap-2 font-medium">
                                  <UserIcon className="w-4 h-4" /> My Profile
                                </Link>
                              )}
                              <button onClick={logout} className="px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg flex items-center gap-2 font-medium text-left">
                                <LogOut className="w-4 h-4" /> Logout
                              </button>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <button
                      onClick={loginWithGoogle}
                      className="px-6 py-2.5 rounded-full bg-[#FF6321] text-white font-bold text-sm shadow-md shadow-orange-200 hover:-translate-y-0.5 transition-transform"
                    >
                      Login
                    </button>
                  )}
                </>
              )}
            </div>
          </nav>

          <button
            className={`md:hidden p-2 rounded-lg transition-colors text-slate-800 hover:bg-slate-100`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-white pt-24 pb-6 px-4 flex flex-col md:hidden overflow-y-auto"
          >
            <nav className="flex flex-col gap-6 h-full">
              <ul className="flex flex-col gap-4">
                {navLinks.map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        className={`block text-xl font-bold tracking-tight ${
                          isActive ? 'text-teal-600' : 'text-slate-800'
                        }`}
                      >
                        {link.name}
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-auto pt-6 border-t border-slate-100 flex flex-col gap-4">
                <a
                  href="tel:+919876543210"
                  className="flex items-center gap-3 text-slate-800 font-medium py-3"
                >
                  <div className="w-10 h-10 rounded-full bg-teal-50 flex items-center justify-center text-teal-600">
                    <Phone className="w-5 h-5" />
                  </div>
                  +91 98765 43210
                </a>
                
                {!loading && (
                  user ? (
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl">
                         {user.photoURL ? (
                           <img src={user.photoURL} alt="profile" className="w-12 h-12 rounded-full object-cover shadow-sm bg-white" />
                        ) : (
                           <div className="w-12 h-12 rounded-full bg-teal-600 text-white flex items-center justify-center text-lg font-bold shadow-sm">
                             {user.displayName?.charAt(0) || 'U'}
                           </div>
                        )}
                        <div>
                          <p className="font-bold text-slate-800 leading-tight">{user.displayName || 'Traveler'}</p>
                          <p className="text-xs text-slate-500">{user.email}</p>
                        </div>
                      </div>
                      
                      {isAdmin ? (
                        <Link href="/admin" className="flex items-center gap-3 px-4 py-3 text-slate-700 bg-slate-50 hover:bg-teal-50 rounded-xl font-medium transition-colors">
                          <LayoutDashboard className="w-5 h-5 text-teal-600" /> Admin Panel
                        </Link>
                      ) : (
                        <Link href="/profile" className="flex items-center gap-3 px-4 py-3 text-slate-700 bg-slate-50 hover:bg-teal-50 rounded-xl font-medium transition-colors">
                          <UserIcon className="w-5 h-5 text-teal-600" /> My Profile
                        </Link>
                      )}
                      <button onClick={logout} className="flex items-center justify-center gap-2 bg-red-50 text-red-600 rounded-xl py-3.5 font-bold hover:bg-red-100 transition-colors">
                        <LogOut className="w-5 h-5" /> Logout
                      </button>
                    </div>
                  ) : (
                    <button onClick={loginWithGoogle} className="flex items-center justify-center gap-2 bg-[#FF6321] text-white rounded-full py-4 font-bold shadow-lg shadow-orange-200">
                      <UserIcon className="w-5 h-5" />
                      Login with Google
                    </button>
                  )
                )}
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
