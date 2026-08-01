import React, { useEffect, useState } from 'react';
import { fetchMenu } from '../services/api';
import MenuItemCard from '../components/MenuItemCard';
import Loader from '../components/Loader';
import { Search, Filter, Utensils } from 'lucide-react';

const categories = ['All', 'Starters', 'Main Course', 'Desserts', 'Beverages'];

const Menu = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadMenu();
  }, [activeCategory]);

  const loadMenu = async () => {
    setLoading(true);
    try {
      const { data } = await fetchMenu({ category: activeCategory, search: searchTerm });
      if (data.success) {
        setMenuItems(data.menu);
      }
    } catch (error) {
      console.error('Failed to load menu:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    loadMenu();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs uppercase font-semibold text-amber-400 tracking-wider">
          Gourmet Catalog
        </span>
        <h1 className="text-4xl font-bold font-serif text-slate-100">
          Our Culinary <span className="gold-gradient-text">Menu</span>
        </h1>
        <p className="text-slate-400 text-sm">
          Browse our curated selection of artisanal appetizers, prime cuts, decadent desserts, and handcrafted cocktails.
        </p>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Category Tabs */}
        <div className="flex items-center space-x-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                activeCategory === cat
                  ? 'gold-gradient-bg text-slate-950 shadow-md shadow-amber-500/10'
                  : 'glass-card border border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearchSubmit} className="w-full md:w-80 relative">
          <input
            type="text"
            placeholder="Search dish or ingredient..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-400"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
        </form>

      </div>

      {/* Menu Grid */}
      {loading ? (
        <Loader text="Fetching Menu Items..." />
      ) : menuItems.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {menuItems.map((item) => (
            <MenuItemCard key={item.menu_id} item={item} />
          ))}
        </div>
      ) : (
        <div className="glass-panel rounded-3xl p-12 text-center max-w-md mx-auto space-y-4">
          <Utensils className="w-12 h-12 text-amber-400/50 mx-auto" />
          <h3 className="text-xl font-bold font-serif text-slate-200">No Menu Items Found</h3>
          <p className="text-slate-400 text-xs">Try selecting another category or clearing your search query.</p>
        </div>
      )}

    </div>
  );
};

export default Menu;
