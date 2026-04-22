import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="bg-white inline-block rounded-lg p-3 mb-4">
              <img
                src="https://d64gsuwffb70l.cloudfront.net/69d3a2d732323027028c4f9e_1776247070011_562e769e.webp"
                alt="RestoPros Tampa-St Pete"
                className="h-14 w-auto"
              />
            </div>
            <p className="text-slate-300 mb-4 max-w-md leading-relaxed">
              Tampa Bay's most trusted water, mold, fire and storm restoration team. Licensed, insured, and ready 24/7 to take care of your clients.
            </p>
            <div className="flex flex-wrap gap-3">
              <span className="text-xs bg-white/10 px-3 py-1 rounded-full">Licensed in FL</span>
              <span className="text-xs bg-white/10 px-3 py-1 rounded-full">IICRC Certified</span>
              <span className="text-xs bg-white/10 px-3 py-1 rounded-full">Fully Insured</span>
              <span className="text-xs bg-white/10 px-3 py-1 rounded-full">5-Star Rated</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-black text-white mb-4 uppercase text-sm tracking-wider">Quick Links</h4>
            <ul className="space-y-2">
              <li><button onClick={() => document.getElementById('why')?.scrollIntoView({ behavior: 'smooth' })} className="text-slate-300 hover:text-blue-300">Why Refer</button></li>
              <li><button onClick={() => document.getElementById('partners')?.scrollIntoView({ behavior: 'smooth' })} className="text-slate-300 hover:text-blue-300">Our Partners</button></li>
              <li><button onClick={() => document.getElementById('referral')?.scrollIntoView({ behavior: 'smooth' })} className="text-slate-300 hover:text-blue-300">Submit Referral</button></li>
              <li><button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })} className="text-slate-300 hover:text-blue-300">Contact Laurel</button></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-black text-white mb-4 uppercase text-sm tracking-wider">Get In Touch</h4>
            <ul className="space-y-3">
              <li>
                <a href="tel:7275892486" className="flex items-center gap-2 text-slate-300 hover:text-blue-300">
                  <Phone className="w-4 h-4" />
                  727-589-2486
                </a>
              </li>
              <li>
                <a href="mailto:laurelreyes@restoprosofpinellasfl.com" className="flex items-start gap-2 text-slate-300 hover:text-blue-300 break-all">
                  <Mail className="w-4 h-4 mt-1 flex-shrink-0" />
                  <span className="text-sm">laurelreyes@restoprosofpinellasfl.com</span>
                </a>
              </li>
              <li className="flex items-center gap-2 text-slate-300">
                <MapPin className="w-4 h-4" />
                Tampa Bay & St. Pete
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-slate-400 text-sm">
            © {new Date().getFullYear()} RestoPros of Pinellas FL. All rights reserved.
          </p>
          <p className="text-slate-500 text-xs">
            Landing page for Laurel Reyes, Business Development Manager
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
