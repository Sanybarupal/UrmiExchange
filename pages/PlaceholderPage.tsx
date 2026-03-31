
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Construction } from 'lucide-react';

interface PlaceholderPageProps {
  title: string;
}

const PlaceholderPage: React.FC<PlaceholderPageProps> = ({ title }) => {
  const navigate = useNavigate();
  
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center p-4 text-center">
      <div className="w-12 h-12 bg-brand/10 rounded-xl flex items-center justify-center text-brand mb-3 shadow-lg shadow-brand/10">
        <Construction size={24} />
      </div>
      <h1 className="text-lg font-black text-white mb-0.5 tracking-tight uppercase">{title}</h1>
      <p className="text-[10px] text-slate-500 max-w-xs mb-4 font-bold uppercase tracking-widest leading-relaxed">
        This page is currently under development.
      </p>
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-1.5 px-4 py-2 bg-brand text-black font-black rounded-lg hover:bg-brand-light transition-all shadow-lg shadow-brand/20 text-[9px] uppercase tracking-widest"
      >
        <ChevronLeft size={14} />
        Go Back
      </button>
    </div>
  );
};

export default PlaceholderPage;
