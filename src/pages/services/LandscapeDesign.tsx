import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Map, Check, ArrowRight, Shield, Award, CheckCircle } from 'lucide-react';
import SEO from '../../components/SEO';

const FAQ = [
  {
    q: "What is included in a landscape design package?",
    a: "Our Design Package includes a 3D conceptual model, detailed planting plans, material selections, and lighting design. We provide a comprehensive plan that ensures your vision is executed flawlessly before construction begins."
  },
  {
    q: "How long does the landscape design process take?",
    a: "The design process typically takes 2-4 weeks, depending on the complexity of the project. This includes the initial consultation, conceptual design, and final revisions."
  },
  {
    q: "Do you charge for landscape designs?",
    a: "Yes, our professional design consultation is a $200 investment. This ensures we can dedicate the necessary time to create a high-end, architectural plan for your property. To provide maximum value, 100% of this consultation is credited toward your overall project cost when you choose Golden Maple for the construction."
  },
  {
    q: "What if I only want the design and not the construction?",
    a: "If you require a design-only service without construction, our packages typically start at $5,000. This includes a full architectural 3D rendering of the project, two design revisions, and one final render revision to ensure every detail is perfect."
  }
];

export default function LandscapeDesign() {
  const designSteps = [
    { title: "Consultation", desc: "We meet on-site to understand your vision, lifestyle needs, and the unique characteristics of your property." },
    { title: "Conceptual Design", desc: "Our designers create a 3D model that allows you to walk through your new backyard before a single stone is laid." },
    { title: "Material Selection", desc: "We guide you through choosing the perfect pavers, natural stone, and plantings to match your aesthetic." },
    { title: "Final Presentation", desc: "A comprehensive plan including 3D renders, technical drawings, and a detailed construction quote." }
  ];

  return (
    <div className="bg-brand-nearblack min-h-screen">
      <SEO 
        title="Landscape Design Barrie Ontario | 3D Backyard Design | Golden Maple"
        description="Professional landscape design in Barrie, ON. 3D conceptual design and architectural planning for your complete backyard renovation in Simcoe County and Cottage Country."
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
                Architectural Planning
              </span>
              <h1 className="font-display text-5xl md:text-8xl font-light text-brand-bonewhite leading-[1.05] mb-12">
                Landscape Design <br />
                <span className="italic text-brand-gold">in Barrie, Ontario.</span>
              </h1>
              <p className="font-sans text-lg text-brand-muted leading-relaxed mb-16 font-light">
                Golden Maple Landscaping provides professional landscape design in Barrie and Simcoe County. We specialize in 3D conceptual design and architectural planning for your complete backyard renovation.
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-10">
                <div className="flex flex-col gap-4 w-full sm:w-auto">
                  <Link to="/contact" className="btn-primary">Book Your Design Consultation</Link>
                  <span className="font-sans text-[11px] text-brand-muted italic font-light text-center sm:text-left">
                    $200 design consultation · credited 100% to your build.
                  </span>
                </div>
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
                src="/images/projects_optimized/rendering1.webp"
                alt="Landscape Design Rendering Barrie"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>

          <div className="mb-40">
            <div className="text-center max-w-3xl mx-auto mb-24">
              <span className="font-sans text-[11px] uppercase tracking-[0.3em] text-brand-gold mb-10 block">
                The Design Process
              </span>
              <h2 className="font-display text-4xl md:text-7xl font-light text-brand-bonewhite leading-tight">
                From vision to reality.
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
              {designSteps.map((step, idx) => (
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
                  "3D Conceptual Modeling (1 Render Revision)",
                  "2 Design Concept Revisions",
                  "Detailed Planting Plans",
                  "Material Selection & Sourcing",
                  "Integrated Lighting Design",
                  "Laser-Guided Site Surveys"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-6 font-sans text-sm uppercase tracking-[0.2em] text-brand-bonewhite font-light">
                    <Check size={18} className="text-brand-gold shrink-0" strokeWidth={1.5} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-brand-surface p-16 rounded-[2px] border border-brand-dim/10 shadow-2xl">
              <h2 className="font-sans text-[11px] uppercase tracking-[0.3em] text-brand-gold mb-12 block">Available Add-Ons — Quoted Separately</h2>
              <ul className="space-y-8">
                {[
                  "Master Planning Services",
                  "Phased Construction Planning",
                  "Custom Structure Design",
                  "Water Feature Integration",
                  "Outdoor Kitchen Layouts",
                  "Permit Application Handling"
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
            <span className="text-brand-gold italic">landscape design?</span>
          </h2>
          <p className="font-sans text-lg text-brand-bonewhite/80 max-w-2xl mx-auto mb-16 font-light">
            Contact Golden Maple Landscaping today to start your journey with a professional Design Package. We serve Barrie, Simcoe County, and surrounding Cottage Country communities where project scope aligns with our expertise.
          </p>
          <Link to="/contact" className="btn-primary px-20">Book a Design Package</Link>
        </div>
      </section>
    </div>
  );
}
