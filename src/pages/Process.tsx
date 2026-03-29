import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle, Shield, Award, Clock, MapPin, Users, Ruler } from 'lucide-react';
import SEO from '../components/SEO';
import { Link } from 'react-router-dom';

const STAGES = [
  {
    title: "Initial Design & Consultation",
    description: "We start with your vision. Every project begins with a detailed site analysis and a 3D design phase to ensure architectural alignment before a single stone is laid.",
    icon: <Ruler className="text-brand-gold" size={24} />,
    details: ["Site measurement & grade analysis", "3D architectural renderings", "Material selection & budget alignment"]
  },
  {
    title: "Engineering & Excavation",
    description: "The most critical phase. We excavate to a 12-16\" depth to ensure your project withstands Ontario's freeze-thaw cycles without shifting.",
    icon: <MapPin className="text-brand-gold" size={24} />,
    details: ["Deep excavation (12-16\")", "Sub-grade preparation", "Geo-textile fabric installation"]
  },
  {
    title: "Structural Base Preparation",
    description: "We use high-density clear stone or Granular A, compacted in 4\" lifts with heavy-duty vibratory equipment for maximum stability.",
    icon: <Shield className="text-brand-gold" size={24} />,
    details: ["Layered compaction", "Clear stone drainage systems", "Laser-leveled grading"]
  },
  {
    title: "Precision Installation",
    description: "Our craftsmen install your choice of pavers or decking with tight tolerances, reinforced edges, and polymeric sand for a weed-free finish.",
    icon: <CheckCircle className="text-brand-gold" size={24} />,
    details: ["Precision stone cutting", "Edge restraint reinforcement", "Polymeric joint stabilization"]
  }
];

export default function Process() {
  return (
    <div className="pt-32 bg-brand-nearblack min-h-screen">
      <SEO 
        title="Our Process | Landscaping Engineering Standards Barrie"
        description="Learn about the Golden Maple Standard. From 3D design to 16-inch deep excavation, discover how we build landscape projects to last a lifetime."
      />

      {/* Hero Section */}
      <section className="py-24 px-6">
        <div className="container-custom text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-sans text-[10px] tracking-[0.4em] uppercase text-brand-gold mb-8"
          >
            The Golden Maple Standard
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-display text-5xl md:text-7xl text-brand-bonewhite mb-12 leading-tight"
          >
            Built to Last <br />
            <span className="italic text-brand-gold">a Lifetime.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-sans font-light text-lg text-brand-muted leading-relaxed"
          >
            Most contractors build for the surface. We build for what's underneath. 
            Our process is engineered to exceed industry standards, ensuring your 
            investment remains as stunning in year ten as it was on day one.
          </motion.p>
        </div>
      </section>

      {/* Process Stages */}
      <section className="py-24 px-6 border-t border-brand-dim/10">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32">
            {STAGES.map((stage, idx) => (
              <motion.div 
                key={stage.title}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex gap-8 group"
              >
                <div className="flex-shrink-0 w-16 h-16 rounded-full border border-brand-gold/20 flex items-center justify-center group-hover:bg-brand-gold/5 transition-colors">
                  {stage.icon}
                </div>
                <div className="space-y-6">
                  <h3 className="font-display text-3xl text-brand-bonewhite group-hover:text-brand-gold transition-colors">
                    {stage.title}
                  </h3>
                  <p className="font-sans font-light text-brand-muted leading-relaxed">
                    {stage.description}
                  </p>
                  <ul className="grid grid-cols-1 gap-3">
                    {stage.details.map(detail => (
                      <li key={detail} className="flex items-center gap-3 font-sans text-[11px] uppercase tracking-widest text-brand-dim">
                        <div className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Banner */}
      <section className="py-32 bg-brand-surface border-y border-brand-dim/10">
        <div className="container-custom text-center">
          <div className="flex flex-wrap justify-center gap-12 md:gap-24">
            <div className="flex flex-col items-center gap-4">
              <Shield size={40} className="text-brand-gold stroke-[1px]" />
              <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-brand-muted">10-Year Warranty</span>
            </div>
            <div className="flex flex-col items-center gap-4">
              <Award size={40} className="text-brand-gold stroke-[1px]" />
              <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-brand-muted">$5M Liability</span>
            </div>
            <div className="flex flex-col items-center gap-4">
              <Users size={40} className="text-brand-gold stroke-[1px]" />
              <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-brand-muted">WSIB Insured</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 text-center">
        <div className="container-custom">
          <h2 className="font-display text-4xl text-brand-bonewhite mb-12">Ready to Start Your Project?</h2>
          <Link to="/contact" className="btn-primary px-12 py-5">Book Your Consultation</Link>
        </div>
      </section>
    </div>
  );
}
