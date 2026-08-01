import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { BookingContext } from '../context/BookingContext';
import { Star, Clock, Calendar, Play, MapPin, Ticket, ArrowLeft, X } from 'lucide-react';

export default function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { selectedCity, setSelectedMovie, setSelectedShow } = useContext(BookingContext);

  const [movie, setMovie] = useState(null);
  const [shows, setShows] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [loading, setLoading] = useState(true);
  const [trailerModalOpen, setTrailerModalOpen] = useState(false);

  useEffect(() => {
    fetchMovieDetails();
    fetchShows();
  }, [id, selectedCity, selectedDate]);

  const fetchMovieDetails = async () => {
    try {
      const res = await api.get(`/movies/${id}`);
      setMovie(res.data);
      setSelectedMovie(res.data);
    } catch (err) {
      console.error('Failed to load movie details');
    }
  };

  const fetchShows = async () => {
    setLoading(true);
    try {
      const res = await api.get('/shows', {
        params: {
          movieId: id,
          cityId: selectedCity,
          showDate: selectedDate
        }
      });
      setShows(res.data || []);
    } catch (err) {
      console.error('Failed to load showtimes');
    } finally {
      setLoading(false);
    }
  };

  // Group shows by Theatre
  const showsByTheatre = {};
  shows.forEach(show => {
    if (!showsByTheatre[show.TheatreID]) {
      showsByTheatre[show.TheatreID] = {
        name: show.TheatreName,
        address: show.Address,
        cityName: show.CityName,
        shows: []
      };
    }
    showsByTheatre[show.TheatreID].shows.push(show);
  });

  const handleSelectShowtime = (show) => {
    setSelectedShow(show);
    navigate(`/seats/${show.ShowID}`);
  };

  if (!movie) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center text-gray-400">
        Loading movie details...
      </div>
    );
  }

  // Next 5 dates for date selector
  const dates = [];
  const today = new Date();
  for (let i = 0; i < 5; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    dates.push(d.toISOString().split('T')[0]);
  }

  return (
    <div className="space-y-10 pb-16">
      
      {/* Back button */}
      <div className="max-w-7xl mx-auto px-4 pt-4">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center space-x-2 text-sm font-semibold text-gray-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Movies</span>
        </button>
      </div>

      {/* Hero Banner Header */}
      <div className="relative w-full glass-card border-y border-gray-800 py-12 md:py-16">
        <div className="absolute inset-0 overflow-hidden opacity-20">
          <img
            src={movie.Poster}
            alt={movie.Title}
            className="w-full h-full object-cover blur-md"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
            
            {/* Poster */}
            <div className="w-56 md:w-64 rounded-2xl overflow-hidden shadow-2xl border border-gray-700/60 flex-shrink-0 glow-red">
              <img src={movie.Poster} alt={movie.Title} className="w-full h-full object-cover" />
            </div>

            {/* Info */}
            <div className="space-y-4 flex-1 text-center md:text-left">
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
                <span className="px-3 py-1 rounded-xl bg-red-950/80 text-red-400 border border-red-700/60 text-xs font-bold uppercase">
                  {movie.Status}
                </span>
                <span className="px-3 py-1 rounded-xl bg-gray-800 text-gray-200 text-xs font-semibold">
                  {movie.GenreName || 'Drama'}
                </span>
                <span className="px-3 py-1 rounded-xl bg-gray-800 text-gray-200 text-xs font-semibold">
                  {movie.LanguageName || 'English'}
                </span>
                <div className="flex items-center space-x-1 px-3 py-1 rounded-xl bg-amber-950/40 border border-amber-500/40 text-amber-400 text-xs font-extrabold">
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  <span>{movie.Rating} IMDb</span>
                </div>
              </div>

              <h1 className="text-3xl md:text-5xl font-black text-white">{movie.Title}</h1>

              <div className="flex items-center justify-center md:justify-start space-x-4 text-sm text-gray-300">
                <span className="flex items-center"><Clock className="w-4 h-4 mr-1 text-red-500" /> {movie.Duration} minutes</span>
                <span>•</span>
                <span className="flex items-center"><Calendar className="w-4 h-4 mr-1 text-amber-500" /> Release: {movie.ReleaseDate}</span>
              </div>

              <p className="text-gray-300 text-sm md:text-base leading-relaxed max-w-3xl">
                {movie.Description}
              </p>

              {movie.Trailer && (
                <div className="pt-2 flex justify-center md:justify-start">
                  <button
                    onClick={() => setTrailerModalOpen(true)}
                    className="px-5 py-2.5 rounded-xl bg-gray-800 hover:bg-gray-700 text-white text-xs font-bold flex items-center space-x-2 border border-gray-700 transition-all"
                  >
                    <Play className="w-4 h-4 text-red-500 fill-red-500" />
                    <span>Watch Official Trailer</span>
                  </button>
                </div>
              )}
            </div>

          </div>
        </div>
      </div>

      {/* Showtimes & Dates Schedule Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Date Selector Header */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 glass-card p-4 rounded-2xl border border-gray-800">
          <div className="flex items-center space-x-2">
            <Ticket className="w-5 h-5 text-red-500" />
            <h3 className="text-lg font-bold text-white">Select Showtimes & Theatre</h3>
          </div>

          {/* Date Buttons */}
          <div className="flex items-center space-x-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
            {dates.map((dStr, idx) => {
              const dObj = new Date(dStr);
              const dayName = idx === 0 ? 'Today' : dObj.toLocaleDateString('en-US', { weekday: 'short' });
              const monthDay = dObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
              const isSelected = selectedDate === dStr;

              return (
                <button
                  key={dStr}
                  onClick={() => setSelectedDate(dStr)}
                  className={`px-4 py-2 rounded-xl text-center flex-shrink-0 transition-all border ${
                    isSelected
                      ? 'bg-gradient-to-r from-red-600 to-red-700 border-red-500 text-white font-extrabold shadow-md glow-red'
                      : 'bg-[#131b2e] border-gray-800 text-gray-400 hover:text-white hover:border-gray-700'
                  }`}
                >
                  <div className="text-[10px] uppercase font-bold tracking-wider">{dayName}</div>
                  <div className="text-xs font-black">{monthDay}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Theatres and Show Slots */}
        {loading ? (
          <div className="space-y-4">
            {[1, 2].map(n => (
              <div key={n} className="h-32 bg-[#131b2e] rounded-2xl animate-pulse border border-gray-800" />
            ))}
          </div>
        ) : Object.keys(showsByTheatre).length > 0 ? (
          <div className="space-y-6">
            {Object.values(showsByTheatre).map(t => (
              <div key={t.name} className="glass-card p-6 rounded-2xl border border-gray-800 space-y-4">
                
                <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-gray-800 pb-3 gap-2">
                  <div>
                    <h4 className="text-lg font-bold text-white flex items-center">
                      <MapPin className="w-4 h-4 text-red-500 mr-2" />
                      {t.name}
                    </h4>
                    <p className="text-xs text-gray-400">{t.address}, {t.cityName}</p>
                  </div>
                </div>

                {/* Show Time Slots */}
                <div className="flex flex-wrap gap-3 pt-1">
                  {t.shows.map(s => (
                    <button
                      key={s.ShowID}
                      onClick={() => handleSelectShowtime(s)}
                      className="group p-3 rounded-xl bg-[#0b0f19] hover:bg-red-600 border border-gray-700 hover:border-red-500 text-left transition-all duration-200 transform hover:-translate-y-1 shadow-md"
                    >
                      <div className="text-sm font-black text-white group-hover:text-white flex items-center justify-between">
                        <span>{s.StartTime}</span>
                        <span className="text-[10px] text-amber-400 font-extrabold group-hover:text-white ml-3">
                          ${parseFloat(s.Price).toFixed(2)}
                        </span>
                      </div>
                      <div className="text-[10px] text-gray-400 group-hover:text-red-100 mt-0.5">
                        {s.ScreenName}
                      </div>
                    </button>
                  ))}
                </div>

              </div>
            ))}
          </div>
        ) : (
          <div className="glass-card p-12 rounded-3xl text-center space-y-3 border border-gray-800">
            <Ticket className="w-12 h-12 text-gray-600 mx-auto" />
            <h4 className="text-lg font-bold text-white">No Shows Scheduled</h4>
            <p className="text-gray-400 text-xs">
              There are no available showtimes for this movie on {selectedDate} in the current city. Try picking another date!
            </p>
          </div>
        )}

      </div>

      {/* Trailer Video Player Modal */}
      {trailerModalOpen && movie.Trailer && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative w-full max-w-4xl bg-black rounded-3xl overflow-hidden border border-gray-800 shadow-2xl">
            <button
              onClick={() => setTrailerModalOpen(false)}
              className="absolute top-3 right-3 z-10 p-2 rounded-xl bg-gray-900/80 text-white hover:bg-red-600"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="aspect-video w-full">
              <iframe
                src={movie.Trailer}
                title={`${movie.Title} Trailer`}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
