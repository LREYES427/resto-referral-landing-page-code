import React from 'react';
import { Wrench, Wind, Search, Home, FileCheck, Building2 } from 'lucide-react';

const partners = [
  { icon: Wrench, label: 'Plumbers', desc: 'Burst pipes, slab leaks, and water main breaks.' },
  { icon: Wind, label: 'HVAC Technicians', desc: 'AC overflow, condensate leaks, and duct moisture.' },
  { icon: Search, label: 'Home Inspectors', desc: 'Hidden moisture, mold, or storm damage discoveries.' },
  { icon: Home, label: 'Real Estate Agents', desc: 'Pre-sale water issues and post-closing emergencies.' },
  { icon: FileCheck, label: 'Insurance Adjusters', desc: 'Fast, accurate mitigation and clean documentation.' },
  { icon: Building2, label: 'Property Managers', desc: 'Tenant water damage, rentals, and HOA properties.' },
];

const Partners: React.FC = () => {
  return (
    <section id="partners" className="bg-slate-50 py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block bg-[#003366] text-white font-bold text-sm uppercase tracking-wider px-4 py-2 rounded-full mb-4">
            Who We Work With
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-black mb-4">
            Built for Tampa Bay's <span className="text-[#003366]">Trusted Professionals</span>
          </h2>
          <p className="text-lg text-slate-600">
            We partner with the pros who encounter water damage every day. If you're on this list, you're already part of our network.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {partners.map((p, i) => {
            const Icon = p.icon;
            return (
              <div
                key={i}
                className="bg-white border border-slate-200 rounded-2xl p-6 flex items-start gap-4 hover:shadow-xl hover:border-[#003366] transition-all"
              >
                <div className="w-14 h-14 bg-blue-50 text-[#003366] rounded-xl flex items-center justify-center flex-shrink-0">
                  <Icon className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-lg font-black text-black mb-1">{p.label}</h3>
                  <p className="text-sm text-slate-600">{p.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <p className="text-slate-700 mb-4 font-semibold">Don't see your industry? We'd still love to partner with you.</p>
          <button
            onClick={() => document.getElementById('referral')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-[#003366] hover:bg-[#002244] text-white font-bold px-8 py-3 rounded-lg transition-colors"
          >
            Become a Referral Partner
          </button>
        </div>
      </div>
    </section>
  );
};

export default Partners;
