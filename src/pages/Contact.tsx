import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Shield, Award, CheckCircle } from 'lucide-react';
import SEO from '../components/SEO';
import BuyersGuide from '../components/BuyersGuide';

export default function Contact() {
  return (
    <div className="bg-brand-nearblack min-h-screen">
      <SEO 
        title="Contact Golden Maple Landscaping | Design Consultation Barrie ON | Golden Maple"
        description="Contact Golden Maple Landscaping to book your professional Design Consultation for interlocking stone, retaining walls, and landscape design in Barrie, Simcoe County, and Cottage Country."
      />
      
      <section className="section-padding pt-48">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-32">
            <span className="font-sans text-[11px] uppercase tracking-[0.3em] text-brand-gold mb-10 block">
              Contact Us
            </span>
            <h1 className="font-display text-5xl md:text-8xl font-light text-brand-bonewhite leading-[1.05] mb-12">
              Start Your <br />
              <span className="italic text-brand-gold">Design Journey.</span>
            </h1>
            <p className="font-sans text-lg text-brand-muted leading-relaxed font-light">
              Ready to transform your outdoor living space? Contact Golden Maple Landscaping today to book a professional Design Consultation. We serve Barrie, Simcoe County, and surrounding Cottage Country communities where project scope aligns with our expertise.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 mb-40">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="bg-brand-surface p-12 rounded-[2px] border border-brand-dim/10 shadow-2xl">
                <h2 className="font-display text-3xl font-light text-brand-bonewhite mb-8 leading-tight">Request a Design Consultation</h2>
                
                <div className="mb-12 p-6 bg-brand-nearblack/50 border-l-2 border-brand-gold">
                  <p className="font-sans text-[13px] text-brand-muted leading-relaxed font-light">
                    Our design consultation is a <span className="text-brand-gold font-normal">$200 investment</span> that ensures architectural precision for your property. This consultation is <span className="text-brand-bonewhite font-normal">100% credited toward your project cost</span> if you choose us for the build.
                  </p>
                </div>

                <form className="space-y-10">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="space-y-4">
                      <label className="font-sans text-[10px] uppercase tracking-[0.25em] text-brand-muted font-normal">Full Name</label>
                      <input 
                        type="text" 
                        className="w-full bg-brand-nearblack border-b border-brand-dim/20 p-4 font-sans text-brand-bonewhite focus:border-brand-gold outline-none transition-colors font-light"
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="space-y-4">
                      <label className="font-sans text-[10px] uppercase tracking-[0.25em] text-brand-muted font-normal">Phone Number</label>
                      <input 
                        type="tel" 
                        className="w-full bg-brand-nearblack border-b border-brand-dim/20 p-4 font-sans text-brand-bonewhite focus:border-brand-gold outline-none transition-colors font-light"
                        placeholder="(705) 500-3581"
                      />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <label className="font-sans text-[10px] uppercase tracking-[0.25em] text-brand-muted font-normal">Email Address</label>
                    <input 
                      type="email" 
                      className="w-full bg-brand-nearblack border-b border-brand-dim/20 p-4 font-sans text-brand-bonewhite focus:border-brand-gold outline-none transition-colors font-light"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div className="space-y-4">
                    <label className="font-sans text-[10px] uppercase tracking-[0.25em] text-brand-muted font-normal">Service Interest</label>
                    <select className="w-full bg-brand-nearblack border-b border-brand-dim/20 p-4 font-sans text-brand-bonewhite focus:border-brand-gold outline-none transition-colors appearance-none cursor-pointer font-light">
                      <option>Complete Backyard Renovation</option>
                      <option>Interlocking Stone & Patios</option>
                      <option>Retaining Walls</option>
                      <option>Landscape Design</option>
                      <option>Composite Decking</option>
                      <option>Pool Surround & Features</option>
                      <option>Other Service</option>
                    </select>
                  </div>
                  <div className="space-y-4">
                    <label className="font-sans text-[10px] uppercase tracking-[0.25em] text-brand-gold font-normal">Approximate Project Budget *</label>
                    <select required className="w-full bg-brand-nearblack border-b border-brand-dim/20 p-4 font-sans text-brand-bonewhite focus:border-brand-gold outline-none transition-colors appearance-none cursor-pointer font-light">
                      <option value="" disabled selected>Select your budget range</option>
                      <option value="25k-50k">$25,000 — $50,000</option>
                      <option value="50k-100k">$50,000 — $100,000</option>
                      <option value="100k-250k">$100,000 — $250,000</option>
                      <option value="250k+">$250,000+</option>
                    </select>
                  </div>
                  <div className="space-y-4">
                    <label className="font-sans text-[10px] uppercase tracking-[0.25em] text-brand-muted font-normal">Project Details</label>
                    <textarea 
                      rows={4}
                      className="w-full bg-brand-nearblack border-b border-brand-dim/20 p-4 font-sans text-brand-bonewhite focus:border-brand-gold outline-none transition-colors font-light"
                      placeholder="Tell us about your project goals and timeline..."
                    />
                  </div>
                  <button type="submit" className="btn-primary w-full py-6 mt-8">Request My Design Consultation</button>
                </form>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col gap-20"
            >
              <div className="space-y-16">
                <h2 className="font-display text-3xl font-light text-brand-bonewhite leading-tight">Get in Touch</h2>
                <div className="space-y-12">
                  <div className="flex items-start gap-10">
                    <div className="bg-brand-gold/5 p-6 rounded-[2px] border border-brand-gold/10">
                      <MapPin size={24} className="text-brand-gold" strokeWidth={1.5} />
                    </div>
                    <div>
                      <h3 className="font-display text-2xl font-light text-brand-bonewhite mb-3">Our Location</h3>
                      <p className="font-sans text-brand-muted font-light">Barrie, Ontario, Canada</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-10">
                    <div className="bg-brand-gold/5 p-6 rounded-[2px] border border-brand-gold/10">
                      <Phone size={24} className="text-brand-gold" strokeWidth={1.5} />
                    </div>
                    <div>
                      <h3 className="font-display text-2xl font-light text-brand-bonewhite mb-3">Phone</h3>
                      <a href="tel:7055003581" className="font-sans text-brand-muted hover:text-brand-gold transition-colors font-normal">(705) 500-3581</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-10">
                    <div className="bg-brand-gold/5 p-6 rounded-[2px] border border-brand-gold/10">
                      <Mail size={24} className="text-brand-gold" strokeWidth={1.5} />
                    </div>
                    <div>
                      <h3 className="font-display text-2xl font-light text-brand-bonewhite mb-3">Email</h3>
                      <a href="mailto:yorkis@goldenmaplelandscaping.ca" className="font-sans text-brand-muted hover:text-brand-gold transition-colors font-normal">yorkis@goldenmaplelandscaping.ca</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-10">
                    <div className="bg-brand-gold/5 p-6 rounded-[2px] border border-brand-gold/10">
                      <Clock size={24} className="text-brand-gold" strokeWidth={1.5} />
                    </div>
                    <div>
                      <h3 className="font-display text-2xl font-light text-brand-bonewhite mb-3">Hours</h3>
                      <p className="font-sans text-brand-muted font-light">Mon - Fri: 8:00 AM - 6:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-brand-surface p-12 rounded-[2px] border border-brand-dim/10">
                <h3 className="font-sans text-[11px] uppercase tracking-[0.3em] text-brand-gold mb-10 block">Our Credentials</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                  <div className="flex items-center gap-4 font-sans text-[10px] uppercase tracking-[0.25em] text-brand-bonewhite font-normal">
                    <Shield size={18} className="text-brand-gold" strokeWidth={1.5} /> WSIB Certified
                  </div>
                  <div className="flex items-center gap-4 font-sans text-[10px] uppercase tracking-[0.25em] text-brand-bonewhite font-normal">
                    <Award size={18} className="text-brand-gold" strokeWidth={1.5} /> $5M Liability
                  </div>
                  <div className="flex items-center gap-4 font-sans text-[10px] uppercase tracking-[0.25em] text-brand-bonewhite font-normal">
                    <CheckCircle size={18} className="text-brand-gold" strokeWidth={1.5} /> 10-Year Warranty
                  </div>
                  <div className="flex items-center gap-4 font-sans text-[10px] uppercase tracking-[0.25em] text-brand-bonewhite font-normal">
                    <CheckCircle size={18} className="text-brand-gold" strokeWidth={1.5} /> Engineering Standard
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="h-[600px] w-full rounded-[2px] overflow-hidden shadow-2xl border border-brand-dim/10 grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-1000">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d91063.15933010724!2d-79.761214!3d44.389355!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x882aa346f368739d%3A0x279169666518a38!2sBarrie%2C%20ON!5e0!3m2!1sen!2sca!4v1710950000000!5m2!1sen!2sca" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Golden Maple Landscaping Location in Barrie ON"
            ></iframe>
          </div>
        </div>
      </section>
      <BuyersGuide />
    </div>
  );
}
