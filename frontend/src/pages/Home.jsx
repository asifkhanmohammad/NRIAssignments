import React, { useState, useEffect, useContext } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import api from '../services/api';
import { BookingContext } from '../context/BookingContext';
import MovieCard from '../components/MovieCard';
import { Search, Filter, Sparkles, Film, Calendar, Clapperboard } from 'lucide-react';

export default function Home() {
  const [searchParams] = useSearchParams();
  const { selectedCity } = useContext(BookingContext);

  const [movies, setMovies] = useState([]);
  const [filters, setFilters] = useState({ genres: [], languages: [] });
  const [selectedGenre, setSelectedGenre] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('');
  const [activeTab, setActiveTab] = useState('Now Showing');
  const [loading, setLoading] = useState(true);

  const searchQuery = searchParams.get('search') || '';

  useEffect(() => {
    fetchFiltersMeta();
  }, []);

  useEffect(() => {
    fetchMovies();
  }, [selectedCity, selectedGenre, selectedLanguage, activeTab, searchQuery]);

  const fetchFiltersMeta = async () => {
    try {
      const res = await api.get('/movies/meta/filters');
      if (res.data) {
        setFilters({
          genres: res.data.genres || [],
          languages: res.data.languages || []
        });
      }
    } catch (err) {
      console.error('Failed to load filters');
    }
  };

  const fetchMovies = async () => {
    setLoading(true);
    try {
      const params = {
        city: selectedCity,
        status: activeTab
      };
      if (selectedGenre) params.genre = selectedGenre;
      if (selectedLanguage) params.language = selectedLanguage;
      if (searchQuery) params.search = searchQuery;

      const res = await api.get('/movies', { params });
      setMovies(res.data || []);
    } catch (err) {
      console.error('Failed to fetch movies', err);
    } finally {
      setLoading(false);
    }
  };

  const featuredMovie = movies.length > 0 ? movies[0] : null;

  return (
    <div className="space-y-12 pb-16">
      
      {/* Featured Hero Banner */}
      {featuredMovie && !searchQuery && (
        <div className="relative w-full h-[450px] md:h-[550px] rounded-3xl overflow-hidden glass-card border border-gray-800 shadow-2xl">
          <img
            src={featuredMovie.Poster || 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=1200'}
            alt={featuredMovie.Title}
            className="w-full h-full object-cover opacity-35 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f19] via-[#0b0f19]/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0b0f19] via-transparent to-transparent" />

          <div className="absolute bottom-10 left-6 md:left-12 max-w-2xl space-y-4">
            <div className="flex items-center space-x-3">
              <span className="px-3 py-1 rounded-xl bg-red-600/90 text-white text-xs font-black uppercase tracking-wider glow-red flex items-center">
                <Sparkles className="w-3.5 h-3.5 mr-1" /> Featured Release
              </span>
              <span className="px-3 py-1 rounded-xl bg-black/60 backdrop-blur-md border border-amber-500/40 text-amber-400 text-xs font-bold">
                ★ {featuredMovie.Rating || '8.9'} IMDb
              </span>
            </div>

            <h1 className="text-3xl md:text-5xl font-black text-white leading-tight tracking-tight">
              {featuredMovie.Title}
            </h1>

            <p className="text-gray-300 text-sm md:text-base line-clamp-2 leading-relaxed">
              {featuredMovie.Description}
            </p>

            <div className="pt-2 flex items-center space-x-4">
              <Link
                to={`/movie/${featuredMovie.MovieID}`}
                className="px-6 py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-sm flex items-center space-x-2 glow-red transition-all transform hover:-translate-y-0.5"
              >
                <Clapperboard className="w-4 h-4" />
                <span>Book Showtimes</span>
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Navigation & Filter Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-4 glass-card rounded-2xl border border-gray-800">
          
          {/* Tabs: Now Showing vs Coming Soon */}
          <div className="flex items-center space-x-2 bg-[#0b0f19] p-1.5 rounded-xl border border-gray-800">
            <button
              onClick={() => setActiveTab('Now Showing')}
              className={`px-5 py-2 rounded-lg text-xs font-extrabold transition-all flex items-center space-x-2 ${
                activeTab === 'Now Showing'
                  ? 'bg-red-600 text-white shadow-md glow-red'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <Film className="w-4 h-4" />
              <span>Now Showing</span>
            </button>

            <button
              onClick={() => setActiveTab('Coming Soon')}
              className={`px-5 py-2 rounded-lg text-xs font-extrabold transition-all flex items-center space-x-2 ${
                activeTab === 'Coming Soon'
                  ? 'bg-amber-600 text-white shadow-md'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <Calendar className="w-4 h-4" />
              <span>Coming Soon</span>
            </button>
          </div>

          {/* Genre & Language Selectors */}
          <div className="flex items-center space-x-3 w-full md:w-auto">
            <div className="flex items-center space-x-1.5 bg-[#0b0f19] border border-gray-800 rounded-xl px-3 py-2 text-xs">
              <Filter className="w-3.5 h-3.5 text-gray-400" />
              <select
                value={selectedGenre}
                onChange={(e) => setSelectedGenre(e.target.value)}
                className="bg-transparent text-gray-200 focus:outline-none cursor-pointer"
              >
                <option value="" className="bg-[#131b2e]">All Genres</option>
                {filters.genres.map(g => (
                  <option key={g.GenreID} value={g.GenreID} className="bg-[#131b2e]">{g.GenreName}</option>
                ))}
              </select>
            </div>

            <div className="flex items-center space-x-1.5 bg-[#0b0f19] border border-gray-800 rounded-xl px-3 py-2 text-xs">
              <select
                value={selectedLanguage}
                onChange={(e) => setSelectedLanguage(e.target.value)}
                className="bg-transparent text-gray-200 focus:outline-none cursor-pointer"
              >
                <option value="" className="bg-[#131b2e]">All Languages</option>
                {filters.languages.map(l => (
                  <option key={l.LanguageID} value={l.LanguageID} className="bg-[#131b2e]">{l.LanguageName}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Search Results Header indicator */}
        {searchQuery && (
          <div className="flex items-center justify-between bg-red-950/30 border border-red-800/60 p-4 rounded-xl">
            <p className="text-sm text-gray-200">
              Showing search results for <span className="font-bold text-white">"{searchQuery}"</span>
            </p>
            <Link to="/" className="text-xs text-red-400 font-bold hover:underline">Clear Search</Link>
          </div>
        )}

        {/* Movies Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map(n => (
              <div key={n} className="h-96 bg-[#131b2e] rounded-2xl animate-pulse border border-gray-800" />
            ))}
          </div>
        ) : movies.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {movies.map(movie => (
              <MovieCard key={movie.MovieID} movie={movie} />
            ))}
          </div>
        ) : (
          <div className="glass-card rounded-3xl p-16 text-center space-y-4 border border-gray-800">
            <Film className="w-16 h-16 text-gray-600 mx-auto" />
            <h3 className="text-xl font-bold text-white">No Movies Found</h3>
            <p className="text-gray-400 text-sm max-w-md mx-auto">
              There are no movies matching your selected filters in this city. Try clearing filters or picking a different city!
            </p>
          </div>
        )}

      </div>
    </div>
  );
}
