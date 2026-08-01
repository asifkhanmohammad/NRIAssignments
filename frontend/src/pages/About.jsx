import React, { useEffect, useState } from 'react';
import { fetchRestaurantInfo } from '../services/api';
import { MapPin, Phone, Mail, Clock, Award, ShieldCheck, Heart } from 'lucide-react';

const About = () => {
  const [restaurant, setRestaurant] = useState(null);

  useEffect(() => {
    fetchRestaurantInfo().then(({ data }) => {
      if (data.success) setRestaurant(data.restaurant);
    });
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs uppercase font-semibold text-amber-400 tracking-wider">
          Our Heritage & Passion
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold font-serif text-slate-100">
          About <span className="gold-gradient-text">L'Étoile Gourmet Bistro</span>
        </h1>
        <p className="text-slate-400 text-base leading-relaxed">
          Founded on the principle of culinary mastery, L'Étoile brings world-class gastronomy, vibrant ambiance, and warm hospitality to every guest table.
        </p>
      </div>

      {/* Grid Story */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6 text-slate-300 text-sm leading-relaxed">
          <h2 className="text-2xl font-bold font-serif text-slate-100">The Culinary Philosophy</h2>
          <p>
            At L'Étoile, culinary excellence begins with sourcing the finest ingredients from sustainable local farms and international purveyors. Our executive culinary team combines classical French cooking techniques with modern gastronomy to create unforgettable flavor harmonies.
          </p>
          <p>
            Whether you are celebrating an intimate milestone on our outdoor terrace or hosting an executive banquet, our attentive staff ensures every moment is tailored to perfection.
          </p>

          <div className="grid grid-cols-2 gap-4 pt-4">
            <div className="glass-card p-4 rounded-xl border border-slate-800">
              <Award className="w-6 h-6 text-amber-400 mb-2" />
              <h4 className="font-semibold text-slate-100 text-sm">Michelin Recommended</h4>
              <p className="text-xs text-slate-400 mt-1">Recognized for culinary precision and flavor harmony.</p>
            </div>
            <div className="glass-card p-4 rounded-xl border border-slate-800">
              <ShieldCheck className="w-6 h-6 text-amber-400 mb-2" />
              <h4 className="font-semibold text-slate-100 text-sm">Sommelier Cellar</h4>
              <p className="text-xs text-slate-400 mt-1">Over 300 curated vintage wines from top global estates.</p>
            </div>
          </div>
        </div>

        <div className="glass-card rounded-3xl p-3 border border-slate-800 shadow-2xl">
          <img
            src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&q=80&w=1000"
            alt="Chef Preparing Food"
            className="rounded-2xl w-full h-[400px] object-cover"
          />
        </div>
      </div>

      {/* Restaurant Contact Info */}
      {restaurant && (
        <div className="glass-panel rounded-3xl p-8 border border-slate-800 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex items-start space-x-4">
            <MapPin className="w-6 h-6 text-amber-400 mt-1 shrink-0" />
            <div>
              <h4 className="font-semibold text-slate-100 text-base">Address</h4>
              <p className="text-slate-400 text-xs mt-1">{restaurant.address}</p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <Phone className="w-6 h-6 text-amber-400 mt-1 shrink-0" />
            <div>
              <h4 className="font-semibold text-slate-100 text-base">Phone & Email</h4>
              <p className="text-slate-400 text-xs mt-1">{restaurant.phone}</p>
              <p className="text-slate-400 text-xs">{restaurant.email}</p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <Clock className="w-6 h-6 text-amber-400 mt-1 shrink-0" />
            <div>
              <h4 className="font-semibold text-slate-100 text-base">Daily Hours</h4>
              <p className="text-slate-400 text-xs mt-1">Opening: {restaurant.opening_time}</p>
              <p className="text-slate-400 text-xs">Closing: {restaurant.closing_time}</p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default About;
