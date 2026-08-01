import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useReservation } from '../context/ReservationContext';
import { fetchMenu, fetchReviews } from '../services/api';
import MenuItemCard from '../components/MenuItemCard';
import { Utensils, Sparkles, Star, Calendar, ArrowRight, ShieldCheck, Clock, Award } from 'lucide-react';

const Home = () => {
  const { openReservationModal } = useReservation();
  const [featuredMenu, setFeaturedMenu] = useState([]);
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    const getData = async () => {
      try {
        const { data: menuRes } = await fetchMenu();
        if (menuRes.success) {
          setFeaturedMenu(menuRes.menu.slice(0, 3));
        }
        const { data: reviewRes } = await fetchReviews();
        if (reviewRes.success) {
          setReviews(reviewRes.reviews.slice(0, 3));
        }
      } catch (err) {
        console.error('Home data load error:', err);
      }
    };
    getData();
  }, []);

  return (
    <div className="space-y-24 pb-16">
      
      {/* Hero Section */}
      <section className="relative pt-12 lg:pt-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Content */}
            <div className="space-y-8 text-center lg:text-left">
              <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full glass-card border border-amber-500/30 text-amber-400 text-xs font-semibold uppercase tracking-wider">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>Michelin-Inspired Fine Dining</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-serif leading-tight text-slate-100">
                Where French Heritage Meets <span className="gold-gradient-text">Modern Elegance</span>
              </h1>

              <p className="text-slate-400 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Indulge in artisanal gastronomy, exquisite wine pairings, and seamless table reservations at L'Étoile Gourmet Bistro.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
                <button
                  onClick={() => openReservationModal()}
                  className="w-full sm:w-auto px-8 py-4 rounded-2xl gold-gradient-bg text-slate-950 font-bold text-base shadow-xl shadow-amber-500/20 hover:scale-105 transition active:scale-95 flex items-center justify-center space-x-2"
                >
                  <Calendar className="w-5 h-5" />
                  <span>Book Your Table Now</span>
                </button>
                <Link
                  to="/menu"
                  className="w-full sm:w-auto px-8 py-4 rounded-2xl glass-card border border-slate-700 text-slate-200 hover:bg-slate-800 font-semibold text-base transition text-center flex items-center justify-center space-x-2"
                >
                  <span>Explore Menu</span>
                  <ArrowRight className="w-4 h-4 text-amber-400" />
                </Link>
              </div>

              {/* Badges */}
              <div className="pt-6 flex items-center justify-center lg:justify-start space-x-8 border-t border-slate-900 text-slate-400 text-sm">
                <div>
                  <h4 className="text-2xl font-bold text-slate-100 font-serif">4.9 ★</h4>
                  <p className="text-xs">Guest Satisfaction</p>
                </div>
                <div className="w-px h-8 bg-slate-800"></div>
                <div>
                  <h4 className="text-2xl font-bold text-slate-100 font-serif">100%</h4>
                  <p className="text-xs">Instant Confirmation</p>
                </div>
                <div className="w-px h-8 bg-slate-800"></div>
                <div>
                  <h4 className="text-2xl font-bold text-slate-100 font-serif">15+</h4>
                  <p className="text-xs">Culinary Awards</p>
                </div>
              </div>

            </div>

            {/* Right Visual Image */}
            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden glass-card p-3 border border-slate-800 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1200"
                  alt="Restaurant Ambiance"
                  className="rounded-2xl w-full h-[480px] object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute bottom-8 left-8 right-8 glass-panel p-4 rounded-2xl border border-slate-700/60 flex items-center justify-between">
                  <div>
                    <h4 className="font-serif font-bold text-slate-100 text-base">Terrace Balcony & Dining Rooms</h4>
                    <p className="text-xs text-slate-400">Romantic ambiance with city skyline view</p>
                  </div>
                  <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-semibold rounded-full">
                    Open Tonight
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Featured Menu Highlights */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-12">
          <span className="text-xs uppercase font-semibold text-amber-400 tracking-wider">Chef's Signature Dishes</span>
          <h2 className="text-3xl sm:text-4xl font-bold font-serif text-slate-100">Exquisite Creations</h2>
          <p className="text-slate-400 text-sm">Every dish is crafted using premium organic ingredients and world-class techniques.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredMenu.map((item) => (
            <MenuItemCard key={item.menu_id} item={item} />
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            to="/menu"
            className="inline-flex items-center space-x-2 text-amber-400 hover:text-amber-300 font-semibold text-sm transition"
          >
            <span>View Full Menu & Wine List</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Customer Reviews Section */}
      <section className="glass-panel py-16 border-y border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto space-y-3 mb-12">
            <span className="text-xs uppercase font-semibold text-amber-400 tracking-wider">Guest Experiences</span>
            <h2 className="text-3xl font-bold font-serif text-slate-100">What Our Guests Say</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reviews.map((rev) => (
              <div key={rev.review_id} className="glass-card rounded-2xl p-6 border border-slate-800 space-y-4">
                <div className="flex items-center space-x-1 text-amber-400">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <p className="text-slate-300 text-sm italic">"{rev.review}"</p>
                <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                  <span className="font-semibold text-slate-200">{rev.customer_name}</span>
                  <span>Verified Diner</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
