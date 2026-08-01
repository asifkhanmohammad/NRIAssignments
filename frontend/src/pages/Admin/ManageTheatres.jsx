import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { Building, Plus, Trash2, Edit, Monitor, X } from 'lucide-react';

export default function ManageTheatres() {
  const [theatres, setTheatres] = useState([]);
  const [cities, setCities] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modals
  const [addTheatreOpen, setAddTheatreOpen] = useState(false);
  const [addScreenOpen, setAddScreenOpen] = useState(false);
  const [selectedTheatreId, setSelectedTheatreId] = useState(null);

  // Theatre Form
  const [theatreName, setTheatreName] = useState('');
  const [address, setAddress] = useState('');
  const [cityId, setCityId] = useState('1');

  // Screen Form
  const [screenName, setScreenName] = useState('');
  const [totalSeats, setTotalSeats] = useState('30');

  useEffect(() => {
    fetchTheatres();
    fetchCities();
  }, []);

  const fetchTheatres = async () => {
    setLoading(true);
    try {
      const res = await api.get('/theatres');
      setTheatres(res.data || []);
    } catch (err) {
      console.error('Failed to fetch theatres');
    } finally {
      setLoading(false);
    }
  };

  const fetchCities = async () => {
    try {
      const res = await api.get('/movies/meta/filters');
      if (res.data && res.data.cities) setCities(res.data.cities);
    } catch (err) {
      console.error('Failed to fetch cities');
    }
  };

  const handleAddTheatreSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/theatres', { theatreName, address, cityId });
      setAddTheatreOpen(false);
      setTheatreName('');
      setAddress('');
      fetchTheatres();
    } catch (err) {
      alert('Failed to add theatre.');
    }
  };

  const handleAddScreenSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/theatres/screens', {
        theatreId: selectedTheatreId,
        screenName,
        totalSeats: parseInt(totalSeats)
      });
      setAddScreenOpen(false);
      setScreenName('');
      alert('Screen and 2D seat matrix generated!');
    } catch (err) {
      alert('Failed to add screen.');
    }
  };

  const handleDeleteTheatre = async (id) => {
    if (!window.confirm('Delete this theatre and associated screens?')) return;
    try {
      await api.delete(`/theatres/${id}`);
      fetchTheatres();
    } catch (err) {
      alert('Failed to delete theatre.');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 pb-20">
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-11 h-11 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-500">
            <Building className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-3xl font-black text-white">Manage Cinema Theatres</h1>
            <p className="text-xs text-gray-400">Configure theatre multiplex venues, add cinema screens and seating capacity</p>
          </div>
        </div>

        <button
          onClick={() => setAddTheatreOpen(true)}
          className="px-5 py-3 rounded-2xl bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-white text-xs font-extrabold flex items-center space-x-2 shadow-xl"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Theatre</span>
        </button>
      </div>

      {/* Theatres List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {theatres.map(t => (
          <div key={t.TheatreID} className="glass-card p-6 rounded-3xl border border-gray-800 space-y-4 shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between">
                <div>
                  <span className="px-2.5 py-0.5 rounded-md bg-amber-950 text-amber-400 border border-amber-800 text-[10px] font-bold">
                    {t.CityName}
                  </span>
                  <h3 className="text-xl font-bold text-white mt-1">{t.TheatreName}</h3>
                </div>

                <button
                  onClick={() => handleDeleteTheatre(t.TheatreID)}
                  className="p-1.5 rounded-lg bg-gray-800 hover:bg-red-950 text-gray-400 hover:text-red-400"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <p className="text-xs text-gray-400 mt-2 leading-relaxed">{t.Address}</p>
            </div>

            <div className="pt-4 border-t border-gray-800">
              <button
                onClick={() => {
                  setSelectedTheatreId(t.TheatreID);
                  setAddScreenOpen(true);
                }}
                className="w-full py-2.5 px-4 rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-200 text-xs font-bold flex items-center justify-center space-x-2 border border-gray-700"
              >
                <Monitor className="w-4 h-4 text-amber-400" />
                <span>Add Cinema Screen</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add Theatre Modal */}
      {addTheatreOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative w-full max-w-md glass-card rounded-3xl border border-gray-800 p-6 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-gray-800 pb-3">
              <h3 className="text-lg font-bold text-white">Add Theatre Venue</h3>
              <button onClick={() => setAddTheatreOpen(false)} className="text-gray-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddTheatreSubmit} className="space-y-4 text-xs">
              <div>
                <label className="text-gray-400 font-bold block mb-1">THEATRE NAME</label>
                <input
                  type="text"
                  value={theatreName}
                  onChange={(e) => setTheatreName(e.target.value)}
                  className="w-full bg-[#0b0f19] border border-gray-700/80 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
                  required
                />
              </div>

              <div>
                <label className="text-gray-400 font-bold block mb-1">ADDRESS</label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full bg-[#0b0f19] border border-gray-700/80 rounded-xl px-3 py-2.5 text-sm text-white"
                  required
                />
              </div>

              <div>
                <label className="text-gray-400 font-bold block mb-1">CITY</label>
                <select
                  value={cityId}
                  onChange={(e) => setCityId(e.target.value)}
                  className="w-full bg-[#0b0f19] border border-gray-700/80 rounded-xl px-3 py-2.5 text-xs text-white"
                >
                  {cities.map(c => (
                    <option key={c.CityID} value={c.CityID}>{c.CityName}</option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-extrabold text-sm"
              >
                Create Theatre
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Add Screen Modal */}
      {addScreenOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative w-full max-w-md glass-card rounded-3xl border border-gray-800 p-6 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-gray-800 pb-3">
              <h3 className="text-lg font-bold text-white">Add Cinema Screen</h3>
              <button onClick={() => setAddScreenOpen(false)} className="text-gray-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddScreenSubmit} className="space-y-4 text-xs">
              <div>
                <label className="text-gray-400 font-bold block mb-1">SCREEN NAME / FORMAT</label>
                <input
                  type="text"
                  value={screenName}
                  onChange={(e) => setScreenName(e.target.value)}
                  className="w-full bg-[#0b0f19] border border-gray-700/80 rounded-xl px-3 py-2.5 text-sm text-white"
                  placeholder="e.g. IMAX Screen 3D"
                  required
                />
              </div>

              <div>
                <label className="text-gray-400 font-bold block mb-1">SEAT CAPACITY (AUTO MATRIX)</label>
                <input
                  type="number"
                  value={totalSeats}
                  onChange={(e) => setTotalSeats(e.target.value)}
                  className="w-full bg-[#0b0f19] border border-gray-700/80 rounded-xl px-3 py-2.5 text-xs text-white"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-red-600 to-red-700 text-white font-extrabold text-sm glow-red"
              >
                Generate Screen & Seat Grid
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
