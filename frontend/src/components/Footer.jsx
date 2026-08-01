import React from 'react';
import { Link } from 'react-router-dom';
import { Utensils, MapPin, Phone, Mail, Clock, ShieldCheck, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-900 text-slate-400 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-slate-900">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl gold-gradient-bg p-0.5 shadow-md">
                <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                  <Utensils className="w-5 h-5 text-amber-400" />
                </div>
              </div>
              <span className="font-serif text-xl font-bold gold-gradient-text">
                L'Étoile
              </span>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              Immerse yourself in an unforgettable culinary journey. Crafting extraordinary dining moments with passion, perfection, and French elegance.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-slate-200 uppercase tracking-wider">Quick Navigation</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-amber-400 transition">Home Experience</Link>
              </li>
              <li>
                <Link to="/menu" className="hover:text-amber-400 transition">Gourmet Menu</Link>
              </li>
              <li>
                <Link to="/reservation" className="hover:text-amber-400 transition">Reserve a Table</Link>
              </li>
              <li>
                <Link to="/reviews" className="hover:text-amber-400 transition">Guest Reviews</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-amber-400 transition">Our Culinary Story</Link>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-slate-200 uppercase tracking-wider">Opening Hours</h4>
            <div className="space-y-2 text-sm">
              <div className="flex items-start space-x-2">
                <Clock className="w-4 h-4 text-amber-400 mt-0.5" />
                <div>
                  <p className="text-slate-200 font-medium">Monday &ndash; Thursday</p>
                  <p className="text-slate-400">11:00 AM &ndash; 10:30 PM</p>
                </div>
              </div>
              <div className="flex items-start space-x-2 pt-2">
                <Clock className="w-4 h-4 text-amber-400 mt-0.5" />
                <div>
                  <p className="text-slate-200 font-medium">Friday &ndash; Sunday</p>
                  <p className="text-slate-400">11:00 AM &ndash; 11:30 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Location & Contact */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-slate-200 uppercase tracking-wider">Contact & Location</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-amber-400 mt-1 shrink-0" />
                <span>742 Evergreen Terrace, Downtown Food District, NY 10001</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <span>+1 (555) 839-2000</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <span>reservations@gourmetbistro.com</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} L'Étoile Gourmet Bistro & Lounge. All rights reserved.</p>
          <div className="flex items-center space-x-1 mt-4 sm:mt-0">
            <span>Designed with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline" />
            <span>for Full-Stack Excellence.</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
