import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { Film, Plus, Trash2, Edit, Star, X, CheckCircle2 } from 'lucide-react';

export default function ManageMovies() {
  const [movies, setMovies] = useState([]);
  const [filtersMeta, setFiltersMeta] = useState({ genres: [], languages: [] });
  const [loading, setLoading] = useState(true);

  // Modal State
  const [modalOpen, setModalOpen] = useState(false);
  const [editingMovie, setEditingMovie] = useState(null);

  // Form Fields
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [duration, setDuration] = useState(120);
  const [languageId, setLanguageId] = useState('1');
  const [genreId, setGenreId] = useState('1');
  const [posterUrl, setPosterUrl] = useState('');
  const [trailerUrl, setTrailerUrl] = useState('');
  const [rating, setRating] = useState('8.5');
  const [status, setStatus] = useState('Now Showing');

  useEffect(() => {
    fetchMovies();
    fetchMeta();
  }, []);

  const fetchMovies = async () => {
    setLoading(true);
    try {
      const res = await api.get('/movies');
      setMovies(res.data || []);
    } catch (err) {
      console.error('Failed to fetch movies');
    } finally {
      setLoading(false);
    }
  };

  const fetchMeta = async () => {
    try {
      const res = await api.get('/movies/meta/filters');
      if (res.data) setFiltersMeta(res.data);
    } catch (err) {
      console.error('Failed to fetch filter meta');
    }
  };

  const handleOpenAddModal = () => {
    setEditingMovie(null);
    setTitle('');
    setDescription('');
    setDuration(120);
    setLanguageId('1');
    setGenreId('1');
    setPosterUrl('https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=800');
    setTrailerUrl('');
    setRating('8.5');
    setStatus('Now Showing');
    setModalOpen(true);
  };

  const handleOpenEditModal = (m) => {
    setEditingMovie(m);
    setTitle(m.Title);
    setDescription(m.Description || '');
    setDuration(m.Duration);
    setLanguageId(m.LanguageID || '1');
    setGenreId(m.GenreID || '1');
    setPosterUrl(m.Poster || '');
    setTrailerUrl(m.Trailer || '');
    setRating(m.Rating || '8.5');
    setStatus(m.Status || 'Now Showing');
    setModalOpen(true);
  };

  const handleDeleteMovie = async (id) => {
    if (!window.confirm('Delete this movie and all associated showtimes?')) return;
    try {
      await api.delete(`/movies/${id}`);
      fetchMovies();
    } catch (err) {
      alert('Failed to delete movie.');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        title,
        description,
        duration: parseInt(duration),
        languageId,
        genreId,
        poster: posterUrl,
        trailer: trailerUrl,
        rating: parseFloat(rating),
        status
      };

      if (editingMovie) {
        await api.put(`/movies/${editingMovie.MovieID}`, payload);
      } else {
        await api.post('/movies', payload);
      }

      setModalOpen(false);
      fetchMovies();
    } catch (err) {
      alert('Failed to save movie.');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 pb-20">
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-11 h-11 rounded-2xl bg-red-600/20 border border-red-500/40 flex items-center justify-center text-red-500">
            <Film className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-3xl font-black text-white">Manage Movies Catalog</h1>
            <p className="text-xs text-gray-400">Add new releases, update movie metadata, ratings, and posters</p>
          </div>
        </div>

        <button
          onClick={handleOpenAddModal}
          className="px-5 py-3 rounded-2xl bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white text-xs font-extrabold flex items-center space-x-2 shadow-xl glow-red"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Movie</span>
        </button>
      </div>

      {/* Movies Data Table */}
      <div className="glass-card rounded-3xl border border-gray-800 overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-gray-800 text-gray-400 text-[10px] uppercase tracking-wider bg-[#0b0f19]">
                <th className="py-4 px-4">Poster</th>
                <th className="py-4 px-4">Movie Details</th>
                <th className="py-4 px-4">Genre / Lang</th>
                <th className="py-4 px-4">Duration</th>
                <th className="py-4 px-4">Rating</th>
                <th className="py-4 px-4">Status</th>
                <th className="py-4 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800/60 text-gray-200">
              {movies.map(m => (
                <tr key={m.MovieID} className="hover:bg-gray-800/40">
                  <td className="py-3 px-4">
                    <img
                      src={m.Poster || 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=800'}
                      alt={m.Title}
                      className="w-12 h-16 object-cover rounded-lg border border-gray-700 shadow-md"
                    />
                  </td>
                  <td className="py-3 px-4">
                    <div className="font-bold text-white text-sm">{m.Title}</div>
                    <div className="text-[10px] text-gray-400 line-clamp-1 max-w-xs">{m.Description}</div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="font-semibold text-gray-300">{m.GenreName || 'Genre'}</div>
                    <div className="text-[10px] text-gray-500">{m.LanguageName || 'Language'}</div>
                  </td>
                  <td className="py-3 px-4 font-mono font-medium">{m.Duration} mins</td>
                  <td className="py-3 px-4 font-bold text-amber-400 flex items-center">
                    <Star className="w-3 h-3 fill-amber-400 mr-1" />
                    {m.Rating}
                  </td>
                  <td className="py-3 px-4">
                    <span className={`px-2.5 py-0.5 rounded-md text-[10px] font-extrabold uppercase ${
                      m.Status === 'Now Showing' ? 'bg-red-950 text-red-400 border border-red-800' : 'bg-amber-950 text-amber-400 border border-amber-800'
                    }`}>
                      {m.Status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right space-x-2">
                    <button
                      onClick={() => handleOpenEditModal(m)}
                      className="p-2 rounded-lg bg-gray-800 hover:bg-gray-700 text-gray-300 hover:text-white"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteMovie(m.MovieID)}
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

      {/* Add / Edit Movie Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="relative w-full max-w-2xl glass-card rounded-3xl border border-gray-800 p-6 md:p-8 space-y-6 shadow-2xl">
            
            <div className="flex items-center justify-between border-b border-gray-800 pb-4">
              <h3 className="text-xl font-black text-white">
                {editingMovie ? 'Edit Movie Details' : 'Add New Movie'}
              </h3>
              <button onClick={() => setModalOpen(false)} className="text-gray-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              
              <div>
                <label className="text-gray-400 font-bold block mb-1">TITLE</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-[#0b0f19] border border-gray-700/80 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-red-500"
                  required
                />
              </div>

              <div>
                <label className="text-gray-400 font-bold block mb-1">DESCRIPTION</label>
                <textarea
                  rows="3"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-[#0b0f19] border border-gray-700/80 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-red-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="text-gray-400 font-bold block mb-1">DURATION (MINS)</label>
                  <input
                    type="number"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    className="w-full bg-[#0b0f19] border border-gray-700/80 rounded-xl px-3 py-2 text-xs text-white"
                    required
                  />
                </div>

                <div>
                  <label className="text-gray-400 font-bold block mb-1">GENRE</label>
                  <select
                    value={genreId}
                    onChange={(e) => setGenreId(e.target.value)}
                    className="w-full bg-[#0b0f19] border border-gray-700/80 rounded-xl px-3 py-2 text-xs text-white"
                  >
                    {filtersMeta.genres.map(g => (
                      <option key={g.GenreID} value={g.GenreID}>{g.GenreName}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-gray-400 font-bold block mb-1">LANGUAGE</label>
                  <select
                    value={languageId}
                    onChange={(e) => setLanguageId(e.target.value)}
                    className="w-full bg-[#0b0f19] border border-gray-700/80 rounded-xl px-3 py-2 text-xs text-white"
                  >
                    {filtersMeta.languages.map(l => (
                      <option key={l.LanguageID} value={l.LanguageID}>{l.LanguageName}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-gray-400 font-bold block mb-1">POSTER IMAGE URL</label>
                  <input
                    type="text"
                    value={posterUrl}
                    onChange={(e) => setPosterUrl(e.target.value)}
                    className="w-full bg-[#0b0f19] border border-gray-700/80 rounded-xl px-3 py-2 text-xs text-white"
                    placeholder="https://..."
                  />
                </div>

                <div>
                  <label className="text-gray-400 font-bold block mb-1">TRAILER YOUTUBE EMBED URL</label>
                  <input
                    type="text"
                    value={trailerUrl}
                    onChange={(e) => setTrailerUrl(e.target.value)}
                    className="w-full bg-[#0b0f19] border border-gray-700/80 rounded-xl px-3 py-2 text-xs text-white"
                    placeholder="https://www.youtube.com/embed/..."
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-gray-400 font-bold block mb-1">IMDb RATING</label>
                  <input
                    type="text"
                    value={rating}
                    onChange={(e) => setRating(e.target.value)}
                    className="w-full bg-[#0b0f19] border border-gray-700/80 rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>

                <div>
                  <label className="text-gray-400 font-bold block mb-1">STATUS</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-full bg-[#0b0f19] border border-gray-700/80 rounded-xl px-3 py-2 text-xs text-white"
                  >
                    <option value="Now Showing">Now Showing</option>
                    <option value="Coming Soon">Coming Soon</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-extrabold text-sm shadow-xl glow-red mt-4"
              >
                {editingMovie ? 'Save Changes' : 'Create Movie'}
              </button>

            </form>

          </div>
        </div>
      )}

    </div>
  );
}
