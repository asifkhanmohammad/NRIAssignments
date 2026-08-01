import React, { useState, useContext } from 'react';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { User, Mail, Phone, Camera, Save, CheckCircle2 } from 'lucide-react';

export default function Profile() {
  const { user, updateUserProfile } = useContext(AuthContext);

  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [profileImageFile, setProfileImageFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(user?.profileImage || '');
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfileImageFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSuccessMsg('');

    try {
      const formData = new FormData();
      formData.append('name', name);
      formData.append('phone', phone);
      if (profileImageFile) {
        formData.append('profileImage', profileImageFile);
      }

      const res = await api.put('/auth/profile', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      updateUserProfile(res.data.user);
      setSuccessMsg('Account profile updated successfully!');
    } catch (err) {
      alert('Failed to update profile.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-12 space-y-8">
      
      <div className="flex items-center space-x-3">
        <div className="w-11 h-11 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-500">
          <User className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-3xl font-black text-white">Account Settings</h1>
          <p className="text-xs text-gray-400">Manage your personal profile details and preferences</p>
        </div>
      </div>

      {successMsg && (
        <div className="p-4 bg-emerald-950/80 border border-emerald-800 text-emerald-300 text-xs rounded-2xl flex items-center space-x-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{successMsg}</span>
        </div>
      )}

      <form onSubmit={handleSaveProfile} className="glass-card p-8 rounded-3xl border border-gray-800 space-y-6 shadow-2xl">
        
        {/* Avatar Upload */}
        <div className="flex flex-col items-center space-y-3">
          <div className="relative w-24 h-24 rounded-full overflow-hidden border-2 border-red-600/60 shadow-xl bg-gray-900 flex items-center justify-center group">
            {previewUrl ? (
              <img src={previewUrl} alt="Avatar" className="w-full h-full object-cover" />
            ) : (
              <div className="text-3xl font-bold text-gray-400 uppercase">
                {name ? name[0] : 'U'}
              </div>
            )}
            
            <label className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center cursor-pointer transition-opacity">
              <Camera className="w-6 h-6 text-white" />
              <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
            </label>
          </div>
          <span className="text-[11px] text-gray-400">Click photo to update profile avatar</span>
        </div>

        <div className="space-y-4 text-xs">
          <div>
            <label className="text-gray-400 font-bold block mb-1 uppercase tracking-wider">FULL NAME</label>
            <div className="relative">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-[#0b0f19] border border-gray-700/80 rounded-xl pl-10 pr-4 py-3 text-sm text-white focus:outline-none focus:border-red-500"
                required
              />
              <User className="w-4 h-4 text-gray-400 absolute left-3 top-3.5" />
            </div>
          </div>

          <div>
            <label className="text-gray-400 font-bold block mb-1 uppercase tracking-wider">EMAIL ADDRESS</label>
            <div className="relative opacity-60">
              <input
                type="email"
                value={user?.email || ''}
                disabled
                className="w-full bg-[#0b0f19] border border-gray-800 rounded-xl pl-10 pr-4 py-3 text-sm text-gray-400 cursor-not-allowed"
              />
              <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-3.5" />
            </div>
          </div>

          <div>
            <label className="text-gray-400 font-bold block mb-1 uppercase tracking-wider">PHONE NUMBER</label>
            <div className="relative">
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-[#0b0f19] border border-gray-700/80 rounded-xl pl-10 pr-4 py-3 text-sm text-white focus:outline-none focus:border-red-500"
                placeholder="+1 555-0192"
              />
              <Phone className="w-4 h-4 text-gray-400 absolute left-3 top-3.5" />
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-extrabold text-sm flex items-center justify-center space-x-2 shadow-xl glow-red transition-all"
        >
          <Save className="w-4 h-4" />
          <span>{saving ? 'Saving...' : 'Save Profile Changes'}</span>
        </button>

      </form>

    </div>
  );
}
