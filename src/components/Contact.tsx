import React from 'react';
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="bg-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Laurel info */}
          <div>
            <div className="inline-block bg-blue-50 text-[#003366] font-bold text-sm uppercase tracking-wider px-4 py-2 rounded-full mb-4">
              Your Direct Contact
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-black mb-4">
              Talk Directly with <span className="text-[#003366]">Laurel Reyes</span>
            </h2>
            <p className="text-lg text-slate-600 mb-8">
              Have a question, need a hand on a complex job, or want to set up a long-term referral partnership? Laurel is here to help — every call answered personally.
            </p>

            <div className="space-y-4">
              <a href="tel:7275892486" className="flex items-center gap-4 p-5 bg-slate-50 hover:bg-blue-50 border-2 border-transparent hover:border-[#003366] rounded-xl transition-all group">
                <div className="w-14 h-14 bg-[#003366] text-white rounded-xl flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 font-bold uppercase">Call or Text</div>
                  <div className="text-xl font-black text-[#003366]">727-589-2486</div>
                </div>
              </a>

              <a href="mailto:laurelreyes@restoprosofpinellasfl.com" className="flex items-center gap-4 p-5 bg-slate-50 hover:bg-blue-50 border-2 border-transparent hover:border-[#003366] rounded-xl transition-all group">
                <div className="w-14 h-14 bg-[#003366] text-white rounded-xl flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs text-slate-500 font-bold uppercase">Email</div>
                  <div className="text-base sm:text-lg font-black text-[#003366] break-all">laurelreyes@restoprosofpinellasfl.com</div>
                </div>
              </a>

              <div className="flex items-center gap-4 p-5 bg-slate-50 rounded-xl">
                <div className="w-14 h-14 bg-[#003366] text-white rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 font-bold uppercase">Service Area</div>
                  <div className="text-xl font-black text-[#003366]">Tampa Bay & St. Pete</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Visual card */}
          <div className="relative">
            <div className="bg-gradient-to-br from-[#003366] to-blue-800 rounded-3xl p-10 text-white shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-400/20 rounded-full blur-3xl" />
              <div className="relative">
                <div className="w-32 h-32 bg-white text-[#003366] rounded-full flex items-center justify-center font-black text-5xl mb-6 mx-auto shadow-xl">
                  LR
                </div>
                <div className="text-center mb-8">
                  <h3 className="text-3xl font-black mb-2">Laurel Reyes</h3>
                  <p className="text-blue-200 font-semibold">Business Development Manager</p>
                  <p className="text-blue-300 text-sm mt-1">RestoPros of Pinellas FL</p>
                </div>

                <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-5 mb-4">
                  <div className="flex items-start gap-3">
                    <MessageCircle className="w-6 h-6 text-blue-300 flex-shrink-0 mt-1" />
                    <p className="italic text-blue-100 leading-relaxed">
                      "Send me your client and I'll treat them like family. You'll always know where things stand — guaranteed."
                    </p>
                  </div>
                </div>

                <a
                  href="tel:7275892486"
                  className="block w-full bg-white text-[#003366] font-black text-center py-4 rounded-xl hover:bg-blue-50 transition-colors text-lg"
                >
                  Call Laurel Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
