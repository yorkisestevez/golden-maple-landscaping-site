import { motion } from 'motion/react';
import { Shield, Award, CheckCircle, Compass, ArrowRight } from 'lucide-react';
import SEO from '../components/SEO';
import { Link } from 'react-router-dom';

export default function About() {
  return (
    <div className="bg-brand-nearblack min-h-screen">
      <SEO 
        title="About Golden Maple Landscaping | Who We Are | Golden Maple"
        description="Golden Maple Landscaping was built on one belief: outdoor living should be done right, or not at all. Meet Yorkis Estevez and learn why we don't cut corners in Barrie, ON."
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
                Our Credentials
              </span>
              <h1 className="font-display text-5xl md:text-8xl font-light text-brand-bonewhite leading-[1.05] mb-12">
                About Golden Maple — <br />
                <span className="italic text-brand-gold">Who We Are.</span>
              </h1>
              <p className="font-sans text-lg text-brand-muted leading-relaxed mb-16 font-light">
                Golden Maple Landscaping was built on one belief: <span className="text-brand-bonewhite font-normal italic">outdoor living should be done right, or not at all.</span>
              </p>
              <div className="space-y-8 font-sans text-lg text-brand-muted leading-relaxed mb-16 font-light">
                <p>
                  I'm Yorkis Estevez, owner and operator of Golden Maple. I've spent years in the field building the kind of hardscapes and outdoor spaces that people actually live in — not just look at once and forget.
                </p>
                <p>
                  Every project I take on gets the same level of care, the same attention to detail, and the same standard of craftsmanship I'd demand for my own home.
                </p>
              </div>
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
                src="/images/projects_optimized/Selfie-website.webp"
                alt="Yorkis Estevez - Founder of Golden Maple Landscaping"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-brand-nearblack/20 mix-blend-overlay" />
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-40">
            {[
              { icon: Shield, title: "WSIB Certified", desc: "Fully insured and compliant for your absolute peace of mind." },
              { icon: Award, title: "$5M Liability", desc: "Comprehensive coverage for every project size and complexity." },
              { icon: CheckCircle, title: "10-Year Warranty", desc: "A 10-Year sink and settlement warranty on all structural craftsmanship." },
              { icon: Compass, title: "12-16\" Base Depth", desc: "Engineering standards that exceed the industry standard." }
            ].map((item, idx) => (
              <div key={idx} className="bg-brand-surface p-12 rounded-[2px] border border-brand-dim/10 text-center">
                <item.icon className="text-brand-gold mx-auto mb-8" size={32} strokeWidth={1.5} />
                <h3 className="font-display text-2xl font-light text-brand-bonewhite mb-4">{item.title}</h3>
                <p className="font-sans text-sm text-brand-muted leading-relaxed font-light">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="mb-40 bg-brand-surface p-16 md:p-24 rounded-[2px] border border-brand-dim/10">
            <div className="max-w-5xl mx-auto">
              <span className="font-sans text-[11px] uppercase tracking-[0.3em] text-brand-gold mb-10 block">
                The Golden Maple Difference
              </span>
              <h2 className="font-display text-4xl md:text-7xl font-light text-brand-bonewhite leading-tight mb-16">
                Tired of the <br />
                <span className="text-brand-gold italic">"Contractor Runaround?"</span>
              </h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
                <div className="space-y-12">
                  <h3 className="font-sans text-sm uppercase tracking-[0.25em] text-brand-burgundy/80 font-normal">The Industry Standard</h3>
                  <ul className="space-y-10 font-sans text-lg text-brand-bonewhite/60 font-light">
                    <li className="flex gap-6">
                      <span className="text-brand-burgundy font-normal shrink-0">✕</span>
                      Shallow 6" bases that sink after one winter.
                    </li>
                    <li className="flex gap-6">
                      <span className="text-brand-burgundy font-normal shrink-0">✕</span>
                      Communication that stops after the deposit.
                    </li>
                    <li className="flex gap-6">
                      <span className="text-brand-burgundy font-normal shrink-0">✕</span>
                      Hidden fees and "surprise" mid-project costs.
                    </li>
                    <li className="flex gap-6">
                      <span className="text-brand-burgundy font-normal shrink-0">✕</span>
                      Messy job sites and zero property protection.
                    </li>
                  </ul>
                </div>
                <div className="space-y-12">
                  <h3 className="font-sans text-sm uppercase tracking-[0.25em] text-brand-gold font-normal">The Golden Maple Way</h3>
                  <ul className="space-y-10 font-sans text-lg text-brand-bonewhite font-light">
                    <li className="flex gap-6">
                      <span className="text-brand-gold font-normal shrink-0">✓</span>
                      Deep 12-16" structural bases for zero shifting.
                    </li>
                    <li className="flex gap-6">
                      <span className="text-brand-gold font-normal shrink-0">✓</span>
                      Daily updates and a dedicated project manager.
                    </li>
                    <li className="flex gap-6">
                      <span className="text-brand-gold font-normal shrink-0">✓</span>
                      Fixed-price, transparent quotes. No surprises.
                    </li>
                    <li className="flex gap-6">
                      <span className="text-brand-gold font-normal shrink-0">✓</span>
                      10-Year craftsmanship warranty on all installations.
                    </li>
                    <li className="flex gap-6">
                      <span className="text-brand-gold font-normal shrink-0">✓</span>
                      Professional site management and daily cleanup.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="mb-40">
            <div className="text-center mb-16">
              <span className="font-sans text-[11px] uppercase tracking-[0.3em] text-brand-gold mb-10 block">
                Manufacturing Partners
              </span>
              <h2 className="font-display text-4xl md:text-7xl font-light text-brand-bonewhite leading-tight">
                Elite Materials for <br />
                <span className="text-brand-gold italic">Elite Construction.</span>
              </h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {[
                { 
                  name: "Unilock", 
                  strength: "Highest Quality Pavers", 
                  desc: "Reserved for our higher-end architectural projects, Unilock represents the absolute peak of hardscape durability and aesthetic luxury." 
                },
                { 
                  name: "Techo-Bloc", 
                  strength: "Techo-Pro Certified", 
                  desc: "As a Techo-Pro partner, we leverage the incredible versatility and unique, modern aesthetics of Techo-Bloc for custom-designed outdoor havens." 
                },
                { 
                  name: "Permacon", 
                  strength: "Preferred Innovation", 
                  desc: "Permacon is our preferred partner for business due to their consistent innovation and exceptional customer appreciation. They set the standard for service and reliability." 
                }
              ].map((partner, idx) => (
                <div key={idx} className="bg-brand-surface p-12 rounded-[2px] border border-brand-dim/10 hover:border-brand-gold/30 transition-all group">
                  <h3 className="font-display text-2xl text-brand-gold mb-4 uppercase tracking-widest">{partner.name}</h3>
                  <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-brand-bonewhite mb-6 font-normal underline decoration-brand-gold/30 underline-offset-8">
                    {partner.strength}
                  </p>
                  <p className="font-sans text-sm text-brand-muted leading-relaxed font-light group-hover:text-brand-bonewhite transition-colors">
                    {partner.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-40">
            <div className="max-w-4xl mx-auto">
              <span className="font-sans text-[11px] uppercase tracking-[0.3em] text-brand-gold mb-12 block text-center">
                The Owner's Commitment
              </span>
              <div className="space-y-12 font-sans text-xl md:text-2xl text-brand-muted leading-relaxed font-light">
                <p>
                  We work with premium materials. We use proper base systems. <span className="text-brand-bonewhite font-normal">We don't cut corners on what's hidden under the surface</span>, because that's exactly what separates work that lasts from work that settles, cracks, and disappoints five years later.
                </p>
                <p>
                  Golden Maple isn't the cheapest option in Barrie — and that's intentional. We take on fewer projects so we can do each one properly.
                </p>
                <p className="text-brand-bonewhite font-normal italic">
                  "If you're looking for a contractor who genuinely cares about the outcome, takes pride in the finished product, and will still be around if you ever have a question — that's us."
                </p>
                <div className="bg-brand-burgundy/10 border-l-2 border-brand-gold p-10 md:p-16 rounded-[2px]">
                  <p className="text-brand-bonewhite text-2xl md:text-3xl font-display font-light leading-tight">
                    We back our work with a <span className="text-brand-gold">10-Year warranty</span> against sinking or settling. Not because we're required to. Because we're confident in what we build.
                  </p>
                </div>
              </div>
              <div className="mt-20 text-center">
                <p className="font-display text-4xl text-brand-gold italic font-light">Yorkis Estevez</p>
                <p className="font-sans text-[10px] font-normal tracking-[0.4em] uppercase text-brand-muted mt-3">Owner & Lead Builder</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-brand-burgundy text-brand-bonewhite">
        <div className="container-custom text-center">
          <h2 className="font-display text-4xl md:text-8xl font-light mb-12 leading-tight">
            Work with a team <br />
            <span className="text-brand-gold italic">you can trust.</span>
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

