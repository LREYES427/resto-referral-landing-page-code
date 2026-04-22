import React, { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Send, CheckCircle2, Loader2, AlertCircle } from 'lucide-react';

const damageTypes = ['Water Damage', 'Mold', 'Fire', 'Storm', 'Other'];

const ReferralForm: React.FC = () => {
  const [form, setForm] = useState({
    partner_name: '',
    partner_phone: '',
    partner_email: '',
    client_name: '',
    client_phone: '',
    client_address: '',
    damage_type: 'Water Damage',
    notes: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');

    try {
      // 1. Save referral to database
      const { error: dbError } = await supabase.from('referrals').insert([form]);
      if (dbError) throw dbError;

      // 2. Trigger email notification to Laurel (don't block success on email failure)
      try {
        const { error: fnError } = await supabase.functions.invoke('send-referral-email', {
          body: form,
        });
        if (fnError) {
          console.warn('Email notification failed (referral was still saved):', fnError);
        }
      } catch (emailErr) {
        console.warn('Email notification error (referral was still saved):', emailErr);
      }

      setStatus('success');
      setForm({
        partner_name: '',
        partner_phone: '',
        partner_email: '',
        client_name: '',
        client_phone: '',
        client_address: '',
        damage_type: 'Water Damage',
        notes: '',
      });
    } catch (err: any) {
      setStatus('error');
      setErrorMsg(err?.message || 'Something went wrong. Please call Laurel directly at 727-589-2486.');
    }
  };


  if (status === 'success') {
    return (
      <section id="referral" className="bg-[#003366] py-20 lg:py-28">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-2xl p-12 text-center">
            <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-12 h-12" />
            </div>
            <h2 className="text-3xl font-black text-[#003366] mb-3">Referral Sent to Laurel!</h2>
            <p className="text-slate-600 text-lg mb-8">
              Thank you for trusting RestoPros. Laurel will reach out to your client within the hour and keep you in the loop every step of the way.
            </p>
            <button
              onClick={() => setStatus('idle')}
              className="bg-[#003366] hover:bg-[#002244] text-white font-bold px-8 py-3 rounded-lg"
            >
              Submit Another Referral
            </button>
          </div>
        </div>
      </section>
    );
  }

  const inputCls = "w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:border-[#003366] focus:outline-none transition-colors text-black";
  const labelCls = "block text-sm font-bold text-slate-800 mb-2";

  return (
    <section id="referral" className="bg-gradient-to-br from-[#003366] to-blue-900 py-20 lg:py-28">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <div className="inline-block bg-white/10 backdrop-blur-sm border border-white/20 text-white font-bold text-sm uppercase tracking-wider px-4 py-2 rounded-full mb-4">
            Submit a Referral
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">
            Send Your Client to a Team You Can Trust
          </h2>
          <p className="text-lg text-blue-100">
            Fill out the form below and Laurel will personally take it from here.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-2xl p-6 sm:p-10">
          <div className="mb-8">
            <h3 className="text-lg font-black text-[#003366] mb-4 pb-2 border-b-2 border-slate-100">Your Information</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className={labelCls}>Your Name *</label>
                <input required name="partner_name" value={form.partner_name} onChange={handleChange} className={inputCls} placeholder="Jane Smith" />
              </div>
              <div>
                <label className={labelCls}>Your Phone Number *</label>
                <input required type="tel" name="partner_phone" value={form.partner_phone} onChange={handleChange} className={inputCls} placeholder="(727) 555-0100" />
              </div>
              <div>
                <label className={labelCls}>Your Email *</label>
                <input required type="email" name="partner_email" value={form.partner_email} onChange={handleChange} className={inputCls} placeholder="you@company.com" />
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-lg font-black text-[#003366] mb-4 pb-2 border-b-2 border-slate-100">Client Information</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>Client Name *</label>
                <input required name="client_name" value={form.client_name} onChange={handleChange} className={inputCls} placeholder="John Doe" />
              </div>
              <div>
                <label className={labelCls}>Client Phone *</label>
                <input required type="tel" name="client_phone" value={form.client_phone} onChange={handleChange} className={inputCls} placeholder="(727) 555-0199" />
              </div>
              <div className="sm:col-span-2">
                <label className={labelCls}>Client Address *</label>
                <input required name="client_address" value={form.client_address} onChange={handleChange} className={inputCls} placeholder="123 Beach Dr, St. Petersburg, FL 33701" />
              </div>
              <div className="sm:col-span-2">
                <label className={labelCls}>Type of Damage *</label>
                <select required name="damage_type" value={form.damage_type} onChange={handleChange} className={inputCls}>
                  {damageTypes.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className={labelCls}>Notes</label>
                <textarea name="notes" value={form.notes} onChange={handleChange} rows={4} className={inputCls} placeholder="Any details we should know — when it happened, severity, access notes, etc." />
              </div>
            </div>
          </div>

          {status === 'error' && (
            <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-800">{errorMsg}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={status === 'loading'}
            className="w-full bg-[#003366] hover:bg-[#002244] disabled:opacity-60 text-white font-black px-8 py-4 rounded-lg text-lg flex items-center justify-center gap-2 transition-colors shadow-lg"
          >
            {status === 'loading' ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Sending...
              </>
            ) : (
              <>
                <Send className="w-5 h-5" />
                Send Referral to Laurel
              </>
            )}
          </button>

          <p className="text-center text-xs text-slate-500 mt-4">
            By submitting, you authorize RestoPros to contact you and your client about this referral.
          </p>
        </form>
      </div>
    </section>
  );
};

export default ReferralForm;
