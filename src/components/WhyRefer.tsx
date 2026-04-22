import React from 'react';
import { Clock, ShieldCheck, FileText, Star, HeartHandshake, Award } from 'lucide-react';

const reasons = [
  {
    icon: Clock,
    title: '24/7 Emergency Response',
    desc: 'Our crews are on-call around the clock — every hour matters when water damage strikes.',
  },
  {
    icon: ShieldCheck,
    title: 'Licensed & Insured in Florida',
    desc: 'Fully certified by the IICRC and insured to protect your client and your reputation.',
  },
  {
    icon: FileText,
    title: 'Direct Insurance Billing',
    desc: 'We bill insurance directly so your clients never feel the financial burden upfront.',
  },
  {
    icon: Star,
    title: '5-Star Rated Service',
    desc: 'Hundreds of glowing reviews across Google, Facebook, and the BBB.',
  },
  {
    icon: HeartHandshake,
    title: 'Your Clients Are in Good Hands',
    desc: 'Compassionate, professional technicians treat every home like their own.',
  },
  {
    icon: Award,
    title: 'You Get Credit for Every Referral',
    desc: 'Laurel personally tracks every referral so your relationship and reputation grow.',
  },
];

const WhyRefer: React.FC = () => {
  return (
    <section id="why" className="bg-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block bg-blue-50 text-[#003366] font-bold text-sm uppercase tracking-wider px-4 py-2 rounded-full mb-4">
            Why Refer To Us
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-black mb-4">
            Why Tampa Bay Pros Trust <span className="text-[#003366]">RestoPros</span>
          </h2>
          <p className="text-lg text-slate-600">
            When you send a referral our way, you're handing your client to a team that protects your reputation as fiercely as you do.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((r, i) => {
            const Icon = r.icon;
            return (
              <div
                key={i}
                className="group bg-white border-2 border-slate-100 hover:border-[#003366] rounded-2xl p-8 transition-all hover:shadow-2xl hover:-translate-y-1"
              >
                <div className="w-14 h-14 bg-[#003366] group-hover:bg-blue-600 text-white rounded-xl flex items-center justify-center mb-5 transition-colors">
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-black text-black mb-2">{r.title}</h3>
                <p className="text-slate-600 leading-relaxed">{r.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyRefer;
