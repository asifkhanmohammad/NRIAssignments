import React from 'react';
import { Film, Heart, Shield, Award, Clock } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#080b12] border-t border-gray-800/80 text-gray-400 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          
          {/* Brand Info */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-red-600 to-amber-500 flex items-center justify-center text-white">
                <Film className="w-5 h-5" />
              </div>
              <span className="text-xl font-black text-white tracking-wider">
                CINE<span className="text-red-600">PASS</span>
              </span>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed">
              The premier next-generation movie ticket booking platform. Browse showtimes, pick your favorite seats, pay securely with instant PDF tickets.
            </p>
            <div className="flex items-center space-x-3 text-xs text-gray-500">
              <span className="flex items-center"><Shield className="w-3.5 h-3.5 mr-1 text-emerald-500" /> 256-Bit SSL Encrypted</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Navigation</h4>
            <ul className="space-y-2.5 text-xs">
              <li><a href="/" className="hover:text-red-500 transition-colors">Now Showing Movies</a></li>
              <li><a href="/" className="hover:text-red-500 transition-colors">Coming Soon Releases</a></li>
              <li><a href="/my-bookings" className="hover:text-red-500 transition-colors">My Booking History</a></li>
              <li><a href="/profile" className="hover:text-red-500 transition-colors">Account Settings</a></li>
            </ul>
          </div>

          {/* Experience Features */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Features</h4>
            <ul className="space-y-2.5 text-xs">
              <li className="flex items-center"><Award className="w-3.5 h-3.5 mr-2 text-amber-500" /> Interactive 2D Seat Selection</li>
              <li className="flex items-center"><Clock className="w-3.5 h-3.5 mr-2 text-blue-500" /> Instant Real-time Confirmation</li>
              <li className="flex items-center"><Shield className="w-3.5 h-3.5 mr-2 text-emerald-500" /> Razorpay & Stripe Gateway</li>
              <li className="flex items-center"><Heart className="w-3.5 h-3.5 mr-2 text-red-500" /> Downloadable PDF Tickets & QR</li>
            </ul>
          </div>

          {/* Customer Care / Support */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Customer Support</h4>
            <p className="text-xs text-gray-400 mb-3">
              Need assistance with your booking or seat allocation?
            </p>
            <div className="p-3 rounded-xl bg-[#131b2e] border border-gray-800 space-y-1 text-xs">
              <p className="font-semibold text-white">Email: support@cinepass.com</p>
              <p className="text-gray-400">Helpline: +1 (800) 555-CINE</p>
              <p className="text-[10px] text-gray-500 pt-1">24/7 Priority Support Available</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800/80 mt-12 pt-6 flex flex-col md:flex-row items-center justify-between text-xs text-gray-500">
          <p>© {new Date().getFullYear()} CinePass Movie Ticket Booking System. All Rights Reserved.</p>
          <div className="flex items-center space-x-6 mt-4 md:mt-0">
            <span className="hover:text-gray-400 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-gray-400 cursor-pointer">Terms of Service</span>
            <span className="hover:text-gray-400 cursor-pointer">Refund Policy</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
