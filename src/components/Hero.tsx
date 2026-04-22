import React from 'react';
import { ShieldCheck, Clock, Star, ArrowRight, Phone } from 'lucide-react';

const Hero: React.FC = () => {
  const scrollToForm = () => {
    document.getElementById('referral')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative bg-[#003366] text-white overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 25% 25%, white 1px, transparent 1px), radial-gradient(circle at 75% 75%, white 1px, transparent 1px)',
          backgroundSize: '60px 60px'
        }} />
      </div>

      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-br from-blue-900/40 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-6">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-sm font-semibold">24/7 Emergency Response Available Now</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight mb-6">
              Tampa Bay's Most Trusted{' '}
              <span className="text-blue-300">Water Restoration</span>{' '}
              Referral Partner
            </h1>

            <p className="text-xl text-blue-100 mb-8 leading-relaxed">
              Refer your clients to RestoPros — <span className="font-bold text-white">We Handle the Rest, You Get the Credit.</span>
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <button
                onClick={scrollToForm}
                className="group bg-white text-[#003366] hover:bg-blue-50 font-black px-8 py-4 rounded-lg text-lg shadow-2xl transition-all hover:scale-105 flex items-center justify-center gap-2"
              >
                Submit a Referral Now
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <a
                href="tel:7275892486"
                className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#003366] font-bold px-8 py-4 rounded-lg text-lg text-center transition-all"
              >
                Call 727-589-2486
              </a>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-white/20">
              <div className="flex items-center gap-2">
                <Clock className="w-6 h-6 text-blue-300 flex-shrink-0" />
                <div>
                  <div className="font-bold text-sm">24/7</div>
                  <div className="text-xs text-blue-200">Response</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-6 h-6 text-blue-300 flex-shrink-0" />
                <div>
                  <div className="font-bold text-sm">Licensed</div>
                  <div className="text-xs text-blue-200">& Insured</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Star className="w-6 h-6 text-blue-300 flex-shrink-0 fill-blue-300" />
                <div>
                  <div className="font-bold text-sm">5-Star</div>
                  <div className="text-xs text-blue-200">Rated</div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="absolute -top-4 -right-4 w-72 h-72 bg-blue-500/30 rounded-full blur-3xl" />
            <div className="relative bg-white text-black rounded-2xl shadow-2xl p-8 transform rotate-1 hover:rotate-0 transition-transform">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-[#003366] to-blue-600 rounded-full flex items-center justify-center text-white font-black text-2xl">
                  LR
                </div>
                <div>
                  <div className="font-black text-xl text-[#003366]">Laurel Reyes</div>
                  <div className="text-sm text-slate-600 font-semibold">Business Development Manager</div>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                <a href="tel:7275892486" className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
                  <Phone className="w-5 h-5 text-[#003366]" />
                  <span className="font-bold text-[#003366]">727-589-2486</span>
                </a>
                <div className="p-3 bg-slate-50 rounded-lg">
                  <div className="text-xs text-slate-500 font-semibold uppercase mb-1">Direct Email</div>
                  <div className="text-sm font-semibold text-slate-800 break-all">laurelreyes@restoprosofpinellasfl.com</div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-[#003366] to-blue-700 text-white p-4 rounded-lg">
                <div className="text-xs uppercase tracking-wider font-bold text-blue-200 mb-1">Now Serving</div>
                <div className="font-black text-lg">Tampa Bay & St. Pete</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative">
        <svg viewBox="0 0 1440 80" className="w-full h-12 fill-white" preserveAspectRatio="none">
          <path d="M0,40 C320,80 720,0 1440,40 L1440,80 L0,80 Z" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
