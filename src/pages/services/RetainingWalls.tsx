import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { AlignJustify, Check, ArrowRight, Shield, Award, CheckCircle } from 'lucide-react';
import SEO from '../../components/SEO';

const FAQ = [
  {
    q: "Do I need a permit for a retaining wall in Barrie, ON?",
    a: "In Barrie and Simcoe County, a permit is typically required for retaining walls over 1 meter (3.3 feet) in height. We handle all necessary engineering and permit applications for our clients."
  },
  {
    q: "How long do retaining walls last?",
    a: "When properly engineered with our 12-16\" base standard and geogrid reinforcement, a retaining wall can last 30-40+ years. We provide a 10-Year structural warranty on all wall installations."
  },
  {
    q: "What materials do you use for retaining walls?",
    a: "We use a variety of premium materials, including natural stone, pre-cast concrete blocks, and engineered wall systems. We select materials based on your project's structural needs and aesthetic preferences."
  }
];

export default function RetainingWalls() {
  const engineeringSteps = [
    { title: "Drainage Systems", desc: "We install perforated drainage pipes and clear stone backfill to prevent hydrostatic pressure buildup." },
    { title: "Base Engineering", desc: "A minimum 12-inch compacted aggregate base ensures the wall remains level for decades." },
    { title: "Geogrid Reinforcement", desc: "For taller walls, we use high-strength geogrid to tie the wall into the soil for maximum stability." },
    { title: "Precision Leveling", desc: "Every block is laser-leveled to ensure architectural perfection and structural balance." }
  ];

  return (
    <div className="bg-brand-nearblack min-h-screen">
      <SEO 
        title="Retaining Wall Contractor Barrie | Structural Walls | Golden Maple"
        description="Expert retaining wall contractors in Barrie, ON. Structural and decorative walls for slopes, gardens, and patios. Engineered for durability in Simcoe County and Cottage Country."
      />
      
      <section className="section-padding pt-48">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center mb-40">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="font-sans text-[11px] uppercase tracking-[0.3em] text-brand-gold mb-10 block">
                Structural Engineering
              </span>
              <h1 className="font-display text-5xl md:text-8xl font-light text-brand-bonewhite leading-[1.05] mb-12">
                Retaining Wall <br />
                <span className="italic text-brand-gold">Contractors in Barrie.</span>
              </h1>
              <p className="font-sans text-lg text-brand-muted leading-relaxed mb-16 font-light">
                Golden Maple Landscaping provides engineered retaining wall solutions in Barrie and Simcoe County. We specialize in structural integrity and aesthetic appeal using premium stone from <span className="text-brand-gold font-normal">Unilock, Techo-Bloc, and Permacon</span> for slopes, gardens, and multi-level patios.
              </p>
              <div className="flex flex-col sm:flex-row gap-10">
                <Link to="/contact" className="btn-primary">Book Your Design Consultation</Link>
                <Link to="/portfolio" className="flex items-center gap-4 text-brand-bonewhite font-sans text-[11px] uppercase tracking-[0.25em] hover:text-brand-gold transition-colors">
                  View Portfolio <ArrowRight size={16} strokeWidth={1.5} />
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
              className="relative aspect-[4/5] rounded-[2px] overflow-hidden shadow-2xl border border-brand-dim/10"
            >
              <img
                src="/images/projects_optimized/garden-wall.webp"
                alt="Retaining Wall Construction in Barrie ON"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>

          <div className="mb-40">
            <div className="text-center max-w-3xl mx-auto mb-24">
              <span className="font-sans text-[11px] uppercase tracking-[0.3em] text-brand-gold mb-10 block">
                Engineering Standards
              </span>
              <h2 className="font-display text-4xl md:text-7xl font-light text-brand-bonewhite leading-tight">
                Built to hold back time.
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
              {engineeringSteps.map((step, idx) => (
                <div key={idx} className="bg-brand-surface p-12 rounded-[2px] border border-brand-dim/10 shadow-2xl">
                  <span className="font-display text-6xl font-light text-brand-gold/10 block mb-10">0{idx + 1}</span>
                  <h3 className="font-display text-2xl font-light text-brand-bonewhite mb-6">{step.title}</h3>
                  <p className="font-sans text-sm text-brand-muted leading-relaxed font-light">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-40">
            <div className="bg-brand-surface p-16 rounded-[2px] border border-brand-dim/10 shadow-2xl">
              <h2 className="font-sans text-[11px] uppercase tracking-[0.3em] text-brand-gold mb-12 block">What's Included</h2>
              <ul className="space-y-8">
                {[
                  "12-16\" Compacted Aggregate Base",
                  "Geogrid Soil Reinforcement",
                  "Integrated Drainage Systems",
                  "Laser-Guided Leveling & Grading",
                  "Premium Coping & Cap Stones",
                  "10-Year Structural Warranty",
                  "Site Cleanup & Restoration"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-6 font-sans text-sm uppercase tracking-[0.2em] text-brand-bonewhite font-light">
                    <Check size={18} className="text-brand-gold shrink-0" strokeWidth={1.5} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-brand-surface p-16 rounded-[2px] border border-brand-dim/10 shadow-2xl">
              <h2 className="font-sans text-[11px] uppercase tracking-[0.3em] text-brand-gold mb-12 block">Premium Options</h2>
              <ul className="space-y-8">
                {[
                  "Natural Stone Veneer",
                  "Pre-Cast Concrete Systems",
                  "Multi-Level Terraced Walls",
                  "Integrated In-Lite Lighting",
                  "Custom Staircase Integration",
                  "Garden Bed Foundations"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-6 font-sans text-sm uppercase tracking-[0.2em] text-brand-bonewhite font-light">
                    <Check size={18} className="text-brand-gold shrink-0" strokeWidth={1.5} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mb-40">
            <h2 className="font-display text-4xl md:text-7xl font-light text-brand-bonewhite mb-24 text-center leading-tight">Frequently Asked Questions</h2>
            <div className="max-w-4xl mx-auto space-y-12">
              {FAQ.map((item, idx) => (
                <div key={idx} className="bg-brand-surface p-12 rounded-[2px] border border-brand-dim/10 shadow-2xl">
                  <h3 className="font-display text-3xl font-light text-brand-bonewhite mb-6">{item.q}</h3>
                  <p className="font-sans text-brand-muted leading-relaxed font-light">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-brand-burgundy text-brand-bonewhite">
        <div className="container-custom text-center">
          <h2 className="font-display text-4xl md:text-8xl font-light mb-12 leading-tight">
            Ready to start your <br />
            <span className="text-brand-gold italic">retaining wall project?</span>
          </h2>
          <p className="font-sans text-lg text-brand-bonewhite/80 max-w-2xl mx-auto mb-16 font-light">
            Contact Golden Maple Landscaping today to start your journey with a professional Design Package. We serve Barrie, Simcoe County, and surrounding Cottage Country communities where project scope aligns with our expertise.
          </p>
          <Link to="/contact" className="btn-primary px-20">Book Your Design Consultation</Link>
        </div>
      </section>
    </div>
  );
}

