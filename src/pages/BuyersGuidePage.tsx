import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

export default function BuyersGuidePage() {
  return (
    <div className="pt-32 bg-brand-nearblack min-h-screen">
      <SEO title="Buyer's Guide | Golden Maple Landscaping" description="Download our free Outdoor Living Buyer's Guide — budgets, timelines, materials, and our 10-year warranty explained." />

      <div className="container-custom max-w-4xl mx-auto px-6 py-24">
        <div className="text-center mb-12">
          <div className="font-sans text-[10px] tracking-[0.35em] uppercase text-brand-gold mb-6">Free Guide</div>
          <h1 className="font-display text-5xl md:text-6xl text-brand-bone mb-6">The Outdoor Living Buyer's Guide — 2026 Edition</h1>
          <p className="font-sans text-lg text-brand-muted max-w-2xl mx-auto">Everything a homeowner in Barrie needs to know before starting a high-quality outdoor living project: budgets, timelines, materials, and our engineering standards.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-12">
          <div className="bg-brand-surface p-8 rounded-[2px] border border-brand-dim/10">
            <h3 className="font-display text-2xl text-brand-bone mb-4">What’s inside</h3>
            <ul className="space-y-3 text-brand-muted">
              <li>• Full walkthrough from first call to final walkthrough</li>
              <li>• Interlock vs natural stone vs porcelain — pros & cons</li>
              <li>• How we engineer 12–16" bases to prevent settling</li>
              <li>• Budget tiers and what to expect at each level</li>
              <li>• Our 10-year warranty explained</li>
            </ul>
          </div>

          <div className="bg-brand-surface p-8 rounded-[2px] border border-brand-dim/10 flex flex-col justify-between">
            <div>
              <h3 className="font-display text-2xl text-brand-bone mb-4">Get your free PDF</h3>
              <p className="text-brand-muted mb-6">Enter your email on the home page to download instantly, or click the button below to download right now.</p>
            </div>

            <div className="text-center">
              <a href="/downloads/golden-maple-buyers-guide.pdf" download className="btn-primary px-8 py-4">Download the Guide (PDF)</a>
              <p className="text-brand-dim text-sm mt-4">No spam — just useful info. Instant download.</p>
            </div>
          </div>
        </div>

        <div className="bg-brand-deeper p-12 rounded-[2px] border border-brand-gold/10">
          <h3 className="font-display text-3xl text-brand-bone mb-4">Prefer a guided walkthrough?</h3>
          <p className="text-brand-muted mb-6">Book a design consultation and get a personalized version of the buyer's guide tailored to your property — $2,000 credited toward your build.</p>
          <Link to="/contact" className="btn-primary px-10 py-4">Book a Consultation</Link>
        </div>
      </div>
    </div>
  );
}
