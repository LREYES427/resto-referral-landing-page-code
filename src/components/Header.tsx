import React, { useState } from 'react';
import { Phone, Menu, X } from 'lucide-react';

const Header: React.FC = () => {
  const [open, setOpen] = useState(false);

  const scrollTo = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <button onClick={() => scrollTo('hero')} className="flex items-center gap-3">
            <img
              src="https://d64gsuwffb70l.cloudfront.net/69d3a2d732323027028c4f9e_1776247070011_562e769e.webp"
              alt="RestoPros Tampa-St Pete"
              className="h-12 sm:h-14 w-auto"
            />
          </button>

          <nav className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollTo('why')} className="text-slate-700 hover:text-[#003366] font-semibold text-sm">Why Refer</button>
            <button onClick={() => scrollTo('partners')} className="text-slate-700 hover:text-[#003366] font-semibold text-sm">Partners</button>
            <button onClick={() => scrollTo('referral')} className="text-slate-700 hover:text-[#003366] font-semibold text-sm">Submit Referral</button>
            <button onClick={() => scrollTo('contact')} className="text-slate-700 hover:text-[#003366] font-semibold text-sm">Contact</button>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <a href="tel:7275892486" className="flex items-center gap-2 text-[#003366] font-bold">
              <Phone className="w-4 h-4" />
              727-589-2486
            </a>
            <button
              onClick={() => scrollTo('referral')}
              className="bg-[#003366] hover:bg-[#002244] text-white font-bold px-5 py-2.5 rounded-lg text-sm transition-colors"
            >
              Submit Referral
            </button>
          </div>

          <button className="md:hidden text-[#003366]" onClick={() => setOpen(!open)}>
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {open && (
          <div className="md:hidden pb-4 space-y-2 border-t border-slate-100 pt-4">
            <button onClick={() => scrollTo('why')} className="block w-full text-left px-3 py-2 text-slate-700 font-semibold">Why Refer</button>
            <button onClick={() => scrollTo('partners')} className="block w-full text-left px-3 py-2 text-slate-700 font-semibold">Partners</button>
            <button onClick={() => scrollTo('referral')} className="block w-full text-left px-3 py-2 text-slate-700 font-semibold">Submit Referral</button>
            <button onClick={() => scrollTo('contact')} className="block w-full text-left px-3 py-2 text-slate-700 font-semibold">Contact</button>
            <a href="tel:7275892486" className="block px-3 py-2 text-[#003366] font-bold">Call: 727-589-2486</a>
            <button
              onClick={() => scrollTo('referral')}
              className="w-full bg-[#003366] text-white font-bold px-5 py-3 rounded-lg"
            >
              Submit Referral
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
