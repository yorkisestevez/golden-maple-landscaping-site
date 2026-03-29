import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import SEO from '../components/SEO';
import { Phone, Clock, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function DiscoveryCall() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="bg-brand-nearblack min-h-screen pt-32 pb-24">
      <SEO 
        title="Book a Discovery Call | Golden Maple Landscaping"
        description="Book a free 15-minute discovery call with Golden Maple Landscaping to discuss your outdoor living project in Barrie and Simcoe County."
      />

      <div className="container-custom max-w-5xl mx-auto px-6">
        <Link to="/" className="inline-flex items-center gap-2 text-brand-gold font-sans text-[10px] uppercase tracking-widest hover:gap-4 transition-all mb-12">
          <ArrowLeft size={14} /> Back to Home
        </Link>

        <div className="text-center mb-16">
          <span className="font-sans text-[11px] uppercase tracking-[0.3em] text-brand-gold mb-6 block">
            Let's Talk
          </span>
          <h1 className="font-display text-4xl md:text-6xl font-light text-brand-bonewhite mb-6 leading-tight">
            Book your <span className="italic text-brand-gold">Discovery Call.</span>
          </h1>
          <p className="font-sans text-brand-muted text-lg max-w-2xl mx-auto font-light leading-relaxed">
            Pick a time that works for you. We'll give you a call to discuss your vision, answer any initial questions, and see if we're the right fit for your project.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Info Sidebar */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-brand-surface p-8 rounded-[2px] border border-brand-dim/10 shadow-xl">
              <h3 className="font-display text-2xl text-brand-bonewhite mb-6 font-light">What to expect:</h3>
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <Clock className="text-brand-gold shrink-0 mt-1" size={18} strokeWidth={1.5} />
                  <div>
                    <h4 className="font-sans text-brand-bonewhite text-sm mb-1">15 Minutes</h4>
                    <p className="font-sans text-brand-muted text-xs font-light leading-relaxed">A quick, no-pressure phone call to understand your goals.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <Phone className="text-brand-gold shrink-0 mt-1" size={18} strokeWidth={1.5} />
                  <div>
                    <h4 className="font-sans text-brand-bonewhite text-sm mb-1">We Call You</h4>
                    <p className="font-sans text-brand-muted text-xs font-light leading-relaxed">At your chosen time, Yorkis or a senior team member will call the number provided.</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-brand-burgundy p-8 rounded-[2px] border border-white/5">
              <h3 className="font-display text-xl text-brand-bonewhite mb-3 font-light">Not ready for a call?</h3>
              <p className="font-sans text-brand-bonewhite/80 text-xs font-light leading-relaxed mb-6">
                You can still request a budget range and timeline estimate via email.
              </p>
              <Link to="/cost-estimator" className="font-sans text-[10px] uppercase tracking-widest text-brand-gold hover:text-white transition-colors border-b border-brand-gold pb-1 inline-block">
                Project Cost Estimator
              </Link>
            </div>
          </div>

          {/* Calendar Embed */}
          <div className="lg:col-span-2 relative min-h-[700px] flex flex-col">
            <div className="bg-brand-surface rounded-[2px] border border-brand-gold/20 shadow-2xl overflow-hidden relative flex-grow flex flex-col">
              
              {/* Premium Header Wrapper */}
              <div className="bg-brand-nearblack border-b border-brand-gold/10 px-8 py-6 flex justify-between items-center relative z-10">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-brand-gold/10 flex items-center justify-center border border-brand-gold/30">
                    <span className="font-display text-xl text-brand-gold">GM</span>
                  </div>
                  <div>
                    <h3 className="font-display text-xl text-brand-bonewhite leading-none mb-1">Select a Time</h3>
                    <p className="font-sans text-[10px] uppercase tracking-widest text-brand-muted">Golden Maple Discovery Call</p>
                  </div>
                </div>
              </div>

              {!isLoaded && (
                <div className="absolute inset-0 flex items-center justify-center bg-brand-surface z-0">
                  <div className="w-8 h-8 border-2 border-brand-gold border-t-transparent rounded-full animate-spin" />
                </div>
              )}

              {/* The Google Iframe Container */}
              <div className={`flex-grow transition-opacity duration-500 bg-white ${isLoaded ? 'opacity-100' : 'opacity-0'} relative -mt-[8px]`}>
                <iframe 
                  src="https://calendar.google.com/calendar/appointments/schedules/AcZssZ1dhz-v5s8PJVLtV465LkRreMA_A9YkqwDC4spehvCq1gnoPjX3J-Arq-TfAPQ1fG6LLdJIyJFV?gv=true" 
                  style={{ border: 0, width: '100%', height: '720px' }} 
                  frameBorder="0"
                  title="Google Calendar Appointment Scheduling"
                ></iframe>
              </div>

              {/* Premium Footer Wrapper */}
              <div className="bg-brand-nearblack border-t border-brand-gold/10 px-8 py-4 flex justify-between items-center relative z-10">
                <div className="flex items-center gap-6 font-sans text-[10px] uppercase tracking-widest text-brand-muted">
                  <span className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-gold" /> Free Consultation
                  </span>
                  <span className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-gold" /> No Obligation
                  </span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}