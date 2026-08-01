import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { Calendar, Plus, Trash2, Clock, Film, MapPin, DollarSign, X } from 'lucide-react';

export default function ManageShows() {
  const [shows, setShows] = useState([]);
  const [movies, setMovies] = useState([]);
  const [theatres, setTheatres] = useState([]);
  const [screens, setScreens] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal State
  const [modalOpen, setModalOpen] = useState(false);

  // Form State
  const [movieId, setMovieId] = useState('');
  const [theatreId, setTheatreId] = useState('');
  const [screenId, setScreenId] = useState('');
  const [showDate, setShowDate] = useState(new Date().toISOString().split('T')[0]);
  const [startTime, setStartTime] = useState('10:30 AM');
  const [price, setPrice] = useState('15.00');

  useEffect(() => {
    fetchShows();
    fetchMoviesAndTheatres();
  }, []);

  useEffect(() => {
    if (theatreId) {
      fetchScreensForTheatre(theatreId);
    }
  }, [theatreId]);

  const fetchShows = async () => {
    setLoading(true);
    try {
      const res = await api.get('/shows');
      setShows(res.data || []);
    } catch (err) {
      console.error('Failed to fetch shows');
    } finally {
      setLoading(false);
    }
  };

  const fetchMoviesAndTheatres = async () => {
    try {
      const moviesRes = await api.get('/movies');
      const theatresRes = await api.get('/theatres');
      setMovies(moviesRes.data || []);
      setTheatres(theatresRes.data || []);
      if (moviesRes.data.length > 0) setMovieId(moviesRes.data[0].MovieID);
      if (theatresRes.data.length > 0) setTheatreId(theatresRes.data[0].TheatreID);
    } catch (err) {
      console.error('Failed to fetch metadata');
    }
  };

  const fetchScreensForTheatre = async (tId) => {
    try {
      const res = await api.get(`/theatres/${tId}/screens`);
      setScreens(res.data || []);
      if (res.data.length > 0) setScreenId(res.data[0].ScreenID);
    } catch (err) {
      console.error('Failed to fetch screens');
    }
  };

  const handleAddShowSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/shows', {
        movieId,
        screenId,
        showDate,
        startTime,
        price: parseFloat(price)
      });
      setModalOpen(false);
      fetchShows();
    } catch (err) {
      alert('Failed to schedule show.');
    }
  };

  const handleDeleteShow = async (id) => {
    if (!window.confirm('Delete this showtime?')) return;
    try {
      await api.delete(`/shows/${id}`);
      fetchShows();
    } catch (err) {
      alert('Failed to delete show.');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 pb-20">
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-11 h-11 rounded-2xl bg-red-600/20 border border-red-500/40 flex items-center justify-center text-red-500">
            <Calendar className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-3xl font-black text-white">Manage Show Schedules</h1>
            <p className="text-xs text-gray-400">Schedule movie screenings, select screens, dates, time slots and ticket pricing</p>
          </div>
        </div>

        <button
          onClick={() => setModalOpen(true)}
          className="px-5 py-3 rounded-2xl bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white text-xs font-extrabold flex items-center space-x-2 shadow-xl glow-red"
        >
          <Plus className="w-4 h-4" />
          <span>Schedule New Show</span>
        </button>
      </div>

      {/* Shows Data Table */}
      <div className="glass-card rounded-3xl border border-gray-800 overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-gray-800 text-gray-400 text-[10px] uppercase tracking-wider bg-[#0b0f19]">
                <th className="py-4 px-4">Movie</th>
                <th className="py-4 px-4">Theatre & City</th>
                <th className="py-4 px-4">Screen Format</th>
                <th className="py-4 px-4">Date</th>
                <th className="py-4 px-4">Time Slot</th>
                <th className="py-4 px-4">Base Ticket Price</th>
                <th className="py-4 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800/60 text-gray-200">
              {shows.map(s => (
                <tr key={s.ShowID} className="hover:bg-gray-800/40">
                  <td className="py-3 px-4 font-bold text-white text-sm">{s.MovieTitle}</td>
                  <td className="py-3 px-4">
                    <div className="font-semibold text-gray-300">{s.TheatreName}</div>
                    <div className="text-[10px] text-gray-500">{s.CityName}</div>
                  </td>
                  <td className="py-3 px-4">
                    <span className="px-2.5 py-0.5 rounded-md bg-gray-800 border border-gray-700 text-gray-300 text-[10px] font-semibold">
                      {s.ScreenName}
                    </span>
                  </td>
                  <td className="py-3 px-4 font-mono">{s.ShowDate}</td>
                  <td className="py-3 px-4 font-bold text-amber-400">{s.StartTime}</td>
                  <td className="py-3 px-4 font-black text-emerald-400">${parseFloat(s.Price).toFixed(2)}</td>
                  <td className="py-3 px-4 text-right">
                    <button
                      onClick={() => handleDeleteShow(s.ShowID)}
                      className="p-2 rounded-lg bg-gray-800 hover:bg-red-950 text-gray-400 hover:text-red-400"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Schedule Show Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative w-full max-w-lg glass-card rounded-3xl border border-gray-800 p-6 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-gray-800 pb-3">
              <h3 className="text-lg font-bold text-white">Schedule Movie Showtime</h3>
              <button onClick={() => setModalOpen(false)} className="text-gray-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddShowSubmit} className="space-y-4 text-xs">
              
              <div>
                <label className="text-gray-400 font-bold block mb-1">SELECT MOVIE</label>
                <select
                  value={movieId}
                  onChange={(e) => setMovieId(e.target.value)}
                  className="w-full bg-[#0b0f19] border border-gray-700/80 rounded-xl px-3 py-2.5 text-xs text-white"
                >
                  {movies.map(m => (
                    <option key={m.MovieID} value={m.MovieID}>{m.Title}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-gray-400 font-bold block mb-1">THEATRE</label>
                  <select
                    value={theatreId}
                    onChange={(e) => setTheatreId(e.target.value)}
                    className="w-full bg-[#0b0f19] border border-gray-700/80 rounded-xl px-3 py-2 text-xs text-white"
                  >
                    {theatres.map(t => (
                      <option key={t.TheatreID} value={t.TheatreID}>{t.TheatreName}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-gray-400 font-bold block mb-1">SCREEN</label>
                  <select
                    value={screenId}
                    onChange={(e) => setScreenId(e.target.value)}
                    className="w-full bg-[#0b0f19] border border-gray-700/80 rounded-xl px-3 py-2 text-xs text-white"
                  >
                    {screens.map(sc => (
                      <option key={sc.ScreenID} value={sc.ScreenID}>{sc.ScreenName}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="text-gray-400 font-bold block mb-1">DATE</label>
                  <input
                    type="date"
                    value={showDate}
                    onChange={(e) => setShowDate(e.target.value)}
                    className="w-full bg-[#0b0f19] border border-gray-700/80 rounded-xl px-3 py-2 text-xs text-white"
                    required
                  />
                </div>

                <div>
                  <label className="text-gray-400 font-bold block mb-1">START TIME</label>
                  <input
                    type="text"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    className="w-full bg-[#0b0f19] border border-gray-700/80 rounded-xl px-3 py-2 text-xs text-white"
                    placeholder="10:30 AM"
                    required
                  />
                </div>

                <div>
                  <label className="text-gray-400 font-bold block mb-1">PRICE ($)</label>
                  <input
                    type="text"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full bg-[#0b0f19] border border-gray-700/80 rounded-xl px-3 py-2 text-xs text-white"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-extrabold text-sm shadow-xl glow-red mt-2"
              >
                Confirm Show Schedule
              </button>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}
