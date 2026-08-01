import React from 'react';
import { Link } from 'react-router-dom';
import { Utensils, ArrowLeft } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="min-h-[calc(100vh-160px)] flex items-center justify-center px-4 py-12">
      <div className="glass-panel text-center max-w-md p-8 rounded-3xl border border-slate-800 space-y-6">
        <Utensils className="w-16 h-16 text-amber-400/40 mx-auto" />
        <div className="space-y-2">
          <h1 className="text-5xl font-extrabold font-serif text-amber-400">404</h1>
          <h2 className="text-xl font-bold text-slate-100 font-serif">Page Not Found</h2>
          <p className="text-slate-400 text-xs">
            The page you are searching for does not exist or has been moved.
          </p>
        </div>
        <Link
          to="/"
          className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl gold-gradient-bg text-slate-950 font-bold text-sm shadow-md"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return Home</span>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
