import { motion } from 'motion/react';
import { Compass, Shield, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Process() {
  return (
    <section id="process" className="py-24 md:py-64 bg-brand-nearblack text-brand-bonewhite relative overflow-hidden">
      {/* Subtle background pattern/texture */}
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#D4AF63 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
      
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="font-sans text-[11px] tracking-[0.35em] uppercase text-brand-gold mb-8 md:mb-10 flex items-center gap-6">
              <span>The Signature Process</span>
              <div className="h-px bg-brand-gold/20 flex-1" />
            </div>
            <h2 className="font-display text-4xl md:text-7xl font-light leading-[1.1] mb-8 md:mb-10">
              A partnership, <br />
              <span className="italic text-brand-gold">not just a project.</span>
            </h2>
            <p className="font-sans font-light text-base md:text-lg text-brand-muted leading-relaxed mb-10 md:mb-14">
              Premium spaces require meticulous planning. Our design consultation is the crucial first step to ensuring your vision is executed flawlessly. This comprehensive process filters out guesswork and establishes a foundation of trust and precision.
            </p>

            <div className="mb-12 p-8 bg-brand-surface border border-brand-gold/20 rounded-[2px]">
              <h4 className="font-display text-xl text-brand-gold mb-4">The Investment</h4>
              <p className="font-sans text-sm text-brand-muted leading-relaxed font-light">
                Our design consultation requires a <span className="text-brand-bonewhite font-normal">$200 investment</span>. This ensures we can dedicate the architectural expertise your property deserves. To show our commitment to your project, <span className="text-brand-bonewhite font-normal">100% of this consultation is credited toward your overall project cost</span> when you choose us for the build.
              </p>
            </div>
            
            <div className="space-y-8 md:space-y-12">
              {[
                { icon: Compass, title: "On-Site Architectural Assessment", desc: "We walk your property, listen to your lifestyle needs, and evaluate the architectural possibilities." },
                { icon: Shield, title: "Curated Material Selection", desc: "Selection of premium, enduring materials that complement your home's existing aesthetic." },
                { icon: Heart, title: "3D Concept Visualization", desc: "Visualize your future space with stunning accuracy before a single stone is moved." }
              ].map((step, idx) => (
                <div key={idx} className="flex gap-6 md:gap-8">
                  <div className="mt-1">
                    <step.icon size={20} className="text-brand-gold md:size-[22px]" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h4 className="font-display text-xl md:text-2xl text-brand-bonewhite mb-2 md:mb-3 font-light">{step.title}</h4>
                    <p className="font-sans font-light text-[13px] md:text-[14px] text-brand-muted leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-16 md:mt-20">
              <Link to="/contact" className="btn-primary w-full md:w-auto py-5 md:py-4 text-center inline-block">
                Secure Your Design Consultation
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative h-[450px] md:h-[750px] rounded-[2px] overflow-hidden border border-brand-dim/10"
          >
            <img
              src="/images/projects_optimized/Golden Maple deck and walkway.webp"
              alt="Architectural Planning in Barrie ON"
              className="w-full h-full object-cover grayscale opacity-80"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-brand-nearblack/20" />
            <div className="absolute inset-0 border border-brand-gold/10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
