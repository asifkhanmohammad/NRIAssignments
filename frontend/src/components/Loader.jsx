import React from 'react';
import { Utensils } from 'lucide-react';

const Loader = ({ fullScreen = false, text = 'Loading Gourmet Experience...' }) => {
  const content = (
    <div className="flex flex-col items-center justify-center space-y-4 py-8">
      <div className="relative flex items-center justify-center">
        <div className="w-16 h-16 rounded-full border-4 border-amber-500/20 border-t-amber-400 animate-spin"></div>
        <Utensils className="w-6 h-6 text-amber-400 absolute" />
      </div>
      {text && <p className="text-sm font-medium text-slate-400 tracking-wide">{text}</p>}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        {content}
      </div>
    );
  }

  return content;
};

export default Loader;
