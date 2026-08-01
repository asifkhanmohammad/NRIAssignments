import React from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Phone, ShieldCheck, Calendar } from 'lucide-react';

const Profile = () => {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <div className="max-w-3xl mx-auto px-4 py-12 space-y-8">
      
      <div>
        <span className="text-xs uppercase font-semibold text-amber-400 tracking-wider">
          Membership Portal
        </span>
        <h1 className="text-3xl font-bold font-serif text-slate-100 mt-1">User Account Profile</h1>
      </div>

      <div className="glass-panel rounded-3xl p-8 border border-slate-800 space-y-6">
        
        <div className="flex items-center space-x-4 pb-6 border-b border-slate-800">
          <div className="w-16 h-16 rounded-full gold-gradient-bg flex items-center justify-center font-bold text-2xl text-slate-950 font-serif shadow-lg">
            {user.name.charAt(0)}
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-100">{user.name}</h2>
            <span className="inline-block mt-1 px-3 py-0.5 rounded-full text-xs font-semibold uppercase bg-amber-500/10 text-amber-400 border border-amber-500/30">
              Role: {user.role}
            </span>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center space-x-3 text-slate-300 text-sm">
            <Mail className="w-5 h-5 text-amber-400" />
            <div>
              <span className="block text-xs text-slate-400 uppercase font-semibold">Email Address</span>
              <span>{user.email}</span>
            </div>
          </div>

          <div className="flex items-center space-x-3 text-slate-300 text-sm">
            <Phone className="w-5 h-5 text-amber-400" />
            <div>
              <span className="block text-xs text-slate-400 uppercase font-semibold">Phone Number</span>
              <span>{user.phone || 'Not provided'}</span>
            </div>
          </div>

          <div className="flex items-center space-x-3 text-slate-300 text-sm">
            <ShieldCheck className="w-5 h-5 text-amber-400" />
            <div>
              <span className="block text-xs text-slate-400 uppercase font-semibold">Security Access Level</span>
              <span>{user.role === 'admin' ? 'Full Administrator Privileges' : user.role === 'manager' ? 'Restaurant Manager Privileges' : 'Standard Guest Membership'}</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};

export default Profile;
