import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Clock, Ticket } from 'lucide-react';

export default function MovieCard({ movie }) {
  const posterUrl = movie.Poster || 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=800';

  return (
    <div className="group relative bg-[#131b2e] rounded-2xl overflow-hidden border border-gray-800 hover:border-red-600/50 transition-all duration-300 transform hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-red-950/40 flex flex-col h-full">
      
      {/* Poster image container with hover zoom */}
      <div className="relative aspect-[2/3] overflow-hidden bg-gray-900">
        <img
          src={posterUrl}
          alt={movie.Title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=800';
          }}
        />

        {/* Gradient backdrop overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#131b2e] via-transparent to-transparent opacity-80" />

        {/* Rating Badge */}
        <div className="absolute top-3 right-3 bg-black/70 backdrop-blur-md px-2.5 py-1 rounded-xl border border-amber-500/40 flex items-center space-x-1">
          <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
          <span className="text-xs font-extrabold text-white">{movie.Rating || '8.5'}</span>
        </div>

        {/* Status Badge */}
        <div className="absolute top-3 left-3">
          <span className={`px-2.5 py-1 rounded-xl text-[10px] font-extrabold uppercase tracking-wider backdrop-blur-md border ${
            movie.Status === 'Now Showing'
              ? 'bg-red-950/80 text-red-400 border-red-700/60'
              : 'bg-amber-950/80 text-amber-400 border-amber-700/60'
          }`}>
            {movie.Status}
          </span>
        </div>
      </div>

      {/* Movie Meta Content */}
      <div className="p-4 flex flex-col flex-1 justify-between space-y-3">
        <div>
          <h3 className="font-bold text-lg text-white group-hover:text-red-500 transition-colors line-clamp-1">
            {movie.Title}
          </h3>
          
          <div className="flex items-center space-x-2 text-xs text-gray-400 mt-1">
            {movie.GenreName && (
              <span className="bg-gray-800/80 px-2 py-0.5 rounded-md border border-gray-700 text-gray-300 font-medium">
                {movie.GenreName}
              </span>
            )}
            {movie.LanguageName && (
              <span className="text-gray-400">{movie.LanguageName}</span>
            )}
            <span className="text-gray-600">•</span>
            <span className="flex items-center text-gray-400">
              <Clock className="w-3 h-3 mr-1" /> {movie.Duration} mins
            </span>
          </div>
        </div>

        <Link
          to={`/movie/${movie.MovieID}`}
          className="w-full py-2.5 px-4 rounded-xl bg-red-600/90 hover:bg-red-600 text-white text-sm font-bold flex items-center justify-center space-x-2 transition-all shadow-md group-hover:shadow-red-600/30"
        >
          <Ticket className="w-4 h-4" />
          <span>Book Tickets</span>
        </Link>
      </div>
    </div>
  );
}
