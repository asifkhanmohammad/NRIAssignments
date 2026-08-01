import React from 'react';
import { Tag } from 'lucide-react';

const MenuItemCard = ({ item }) => {
  const getImageSource = (img) => {
    if (!img) return 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800';
    if (img.startsWith('http')) return img;
    return `/uploads/${img}`;
  };

  return (
    <div className="glass-card rounded-2xl overflow-hidden border border-slate-800 hover:border-slate-700 transition-all duration-300 group flex flex-col justify-between">
      <div className="relative h-48 overflow-hidden bg-slate-900">
        <img
          src={getImageSource(item.image)}
          alt={item.item_name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800';
          }}
        />
        <div className="absolute top-3 right-3 bg-slate-950/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold text-amber-400 border border-amber-500/20">
          ${parseFloat(item.price).toFixed(2)}
        </div>
        <div className="absolute bottom-3 left-3 bg-slate-950/80 backdrop-blur-md px-2.5 py-0.5 rounded-md text-[11px] font-medium text-slate-300 flex items-center space-x-1">
          <Tag className="w-3 h-3 text-amber-400" />
          <span>{item.category}</span>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-serif text-lg font-bold text-slate-100 group-hover:text-amber-400 transition">
            {item.item_name}
          </h3>
          <p className="text-slate-400 text-xs mt-2 line-clamp-2 leading-relaxed">
            {item.description}
          </p>
        </div>

        <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
          <span className={`font-semibold ${item.availability ? 'text-emerald-400' : 'text-rose-400'}`}>
            {item.availability ? '● In Stock' : '● Currently Unavailable'}
          </span>
          <span className="text-slate-500">Chef's Selection</span>
        </div>
      </div>
    </div>
  );
};

export default MenuItemCard;
