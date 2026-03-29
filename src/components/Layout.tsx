import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useRef, useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X, Phone, MapPin, Mail, Shield, CheckCircle, Award, ChevronDown } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMobileMenuOpen]);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks: { href?: string; label: string; children?: { href: string; label: string }[] }[] = [
    { href: "/", label: "Home" },
    { href: "/services", label: "Services" },
    { href: "/portfolio", label: "Portfolio" },
    { href: "/about", label: "About" },
    {
      label: "Resources",
      children: [
        { href: "/blog", label: "Blog" },
        { href: "/process", label: "Our Process" },
        { href: "/buyers-guide", label: "Free Guide" },
        { href: "/cost-estimator", label: "Cost Estimator" },
      ]
    },
    { href: "/contact", label: "Contact" },
  ];

  const services = [
    { href: "/services/interlocking-barrie", label: "Interlocking Stone" },
    { href: "/services/composite-decking-barrie", label: "Composite Decking" },
    { href: "/services/retaining-walls-barrie", label: "Retaining Walls" },
    { href: "/services/landscape-design-barrie", label: "Landscape Design" },
  ];

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          isScrolled || isMobileMenuOpen ? 'bg-brand-nearblack/95 backdrop-blur-md border-b border-brand-dim/20 py-4' : 'bg-transparent py-8'
        )}
      >
        <div className="container-custom flex justify-between items-center">
          <Link 
            to="/" 
            onClick={() => setIsMobileMenuOpen(false)}
            className="flex flex-col group relative z-50"
          >
            <span className="font-display text-2xl md:text-3xl leading-none tracking-tight text-brand-bonewhite group-hover:text-brand-gold transition-colors duration-500">
              GOLDEN MAPLE
            </span>
            <span className="font-sans text-[9px] md:text-[10px] uppercase tracking-[0.4em] font-light text-brand-muted mt-1">
              Landscaping
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <div key={link.label} className="relative group/nav h-full flex items-center">
                {link.href ? (
                  <Link 
                    to={link.href} 
                    className={cn(
                      "font-sans text-[11px] uppercase tracking-[0.2em] transition-colors hover:text-brand-gold py-8",
                      location.pathname === link.href ? "text-brand-gold" : "text-brand-bonewhite"
                    )}
                  >
                    {link.label}
                  </Link>
                ) : (
                  <button 
                    className={cn(
                      "font-sans text-[11px] uppercase tracking-[0.2em] transition-colors hover:text-brand-gold py-8 flex items-center gap-1.5",
                      link.children?.some(child => child.href === location.pathname) ? "text-brand-gold" : "text-brand-bonewhite"
                    )}
                  >
                    {link.label}
                    <ChevronDown size={12} className="opacity-50 group-hover/nav:rotate-180 transition-transform duration-500" />
                  </button>
                )}

                {link.children && (
                  <div className="absolute top-[calc(100%-1.5rem)] left-1/2 -translate-x-1/2 pt-4 opacity-0 translate-y-2 pointer-events-none group-hover/nav:opacity-100 group-hover/nav:translate-y-0 group-hover/nav:pointer-events-auto transition-all duration-500">
                    <div className="bg-brand-surface border border-brand-dim/20 p-6 min-w-[200px] shadow-2xl rounded-[2px] backdrop-blur-xl">
                      <div className="flex flex-col gap-4">
                        {link.children.map((child) => (
                          <Link
                            key={child.href}
                            to={child.href}
                            className={cn(
                              "font-sans text-[10px] uppercase tracking-[0.15em] transition-colors hover:text-brand-gold whitespace-nowrap",
                              location.pathname === child.href ? "text-brand-gold" : "text-brand-muted"
                            )}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-8">
            <a href="tel:7055003581" className="btn-ghost flex items-center gap-2">
              <Phone size={14} strokeWidth={1.5} /> Call Now
            </a>
            <Link to="/contact" className="btn-primary">
              Book Your Design Consultation
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden relative z-50 w-10 h-10 flex items-center justify-center text-brand-gold"
          >
            <div className="relative w-6 h-5">
              <motion.span 
                animate={isMobileMenuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
                className="absolute top-0 left-0 w-full h-0.5 bg-brand-gold block rounded-full"
              />
              <motion.span 
                animate={isMobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                className="absolute top-2.5 left-0 w-full h-0.5 bg-brand-gold block rounded-full"
              />
              <motion.span 
                animate={isMobileMenuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
                className="absolute bottom-0 left-0 w-full h-0.5 bg-brand-gold block rounded-full"
              />
            </div>
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-brand-nearblack/98 backdrop-blur-xl pt-40 px-8 pb-32 overflow-y-auto flex flex-col items-center text-center lg:hidden"
          >
            <nav className="w-full max-w-sm flex flex-col gap-14">
              <div className="flex flex-col gap-8">
                {navLinks.map((link, idx) => (
                  <motion.div
                    key={link.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + idx * 0.05 }}
                    className="flex flex-col gap-6"
                  >
                    {link.href ? (
                      <Link 
                        to={link.href} 
                        className={cn(
                          "font-display text-4xl font-light tracking-tight transition-colors",
                          location.pathname === link.href ? "text-brand-gold" : "text-brand-bonewhite"
                        )}
                      >
                        {link.label}
                      </Link>
                    ) : (
                      <button 
                        onClick={() => {
                          const el = document.getElementById(`mobile-nav-${link.label}`);
                          if (el) el.classList.toggle('hidden');
                        }}
                        className="font-display text-4xl font-light tracking-tight text-brand-bonewhite flex items-center justify-center gap-2"
                      >
                        {link.label}
                        <ChevronDown size={24} />
                      </button>
                    )}
                    
                    {!link.href && (
                      <div id={`mobile-nav-${link.label}`} className="hidden grid grid-cols-1 gap-6 pl-4 border-l border-brand-dim/20">
                        {link.children?.map((child) => (
                          <Link
                            key={child.href}
                            to={child.href}
                            className={cn(
                              "font-display text-2xl font-light tracking-tight transition-colors",
                              location.pathname === child.href ? "text-brand-gold" : "text-brand-muted"
                            )}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>

              <div className="w-12 h-px bg-brand-dim/30 mx-auto" />

              <div className="flex flex-col gap-6">
                <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-brand-dim">Flagship Services</span>
                <div className="grid grid-cols-1 gap-4">
                  {services.map((service, idx) => (
                    <motion.div
                      key={service.href}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 + idx * 0.05 }}
                    >
                      <Link 
                        to={service.href} 
                        className="font-sans text-sm text-brand-muted hover:text-brand-gold transition-colors py-2 block"
                      >
                        {service.label}
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="flex justify-center gap-10 pt-10 border-t border-brand-dim/10">
                {[
                  { name: 'Facebook', icon: 'FB', url: 'https://www.facebook.com/share/1DQNr8XFSK/?mibextid=wwXIfr' },
                  { name: 'Instagram', icon: 'IG', url: 'https://www.instagram.com/goldenmaplelandscaping.ca?igsh=MWZwdWY4ZnFjNnh5bA%3D%3D&utm_source=qr' },
                  { name: 'Google', icon: 'G', url: 'https://google.com/search?q=golden+maple+landscaping' }
                ].map((social, idx) => (
                  <motion.a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.7 + idx * 0.1 }}
                    className="w-12 h-12 rounded-full border border-brand-dim/30 flex items-center justify-center text-brand-gold hover:border-brand-gold hover:bg-brand-gold/5 transition-all"
                  >
                    <span className="font-sans text-xs font-bold">{social.icon}</span>
                  </motion.a>
                ))}
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const Footer = () => {
  return (
    <footer className="bg-brand-surface text-brand-bonewhite pt-32 pb-24 md:pb-12">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-20 mb-32">
          <div className="space-y-10">
            <Link to="/" className="flex flex-col">
              <span className="font-display text-2xl leading-none tracking-tight text-brand-gold">
                GOLDEN MAPLE
              </span>
              <span className="font-sans text-[9px] uppercase tracking-[0.4em] font-light text-brand-muted mt-1">
                Landscaping
              </span>
            </Link>
            <p className="font-sans font-light text-sm text-brand-muted leading-relaxed max-w-xs">
              Architectural outdoor construction serving Barrie, Simcoe County, and Cottage Country. Crafted for Canadian seasons. Designed to last a lifetime.
            </p>
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-brand-gold font-normal">
                <Shield size={14} strokeWidth={1.5} /> 10-Year Sink & Settlement Warranty
              </div>
              <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-brand-gold font-normal">
                <Award size={14} strokeWidth={1.5} /> $5M Liability Coverage
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="font-sans text-[11px] uppercase tracking-[0.25em] text-brand-gold mb-10">Navigation</h4>
            <ul className="space-y-5 font-sans text-[13px] text-brand-muted font-light">
              <li><Link to="/services" className="hover:text-brand-gold transition-colors">Services</Link></li>
              <li><Link to="/portfolio" className="hover:text-brand-gold transition-colors">Portfolio</Link></li>
              <li><Link to="/about" className="hover:text-brand-gold transition-colors">Our Story</Link></li>
              <li><Link to="/contact" className="hover:text-brand-gold transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-sans text-[11px] uppercase tracking-[0.25em] text-brand-gold mb-10">Expertise</h4>
            <ul className="space-y-5 font-sans text-[13px] text-brand-muted font-light">
              <li>Interlocking & Hardscape</li>
              <li>Composite Decking</li>
              <li>Natural Stone & Flagstone</li>
              <li>Porcelain Installation</li>
              <li>Retaining Walls</li>
            </ul>
          </div>

          <div>
            <h4 className="font-sans text-[11px] uppercase tracking-[0.25em] text-brand-gold mb-10">Connect</h4>
            <ul className="space-y-6 font-sans text-[13px] text-brand-muted font-light">
              <li className="flex items-start gap-4">
                <MapPin size={18} strokeWidth={1.5} className="text-brand-gold shrink-0" />
                <span>Barrie, Simcoe County & Cottage Country</span>
              </li>
              <li className="flex items-center gap-4">
                <Phone size={18} strokeWidth={1.5} className="text-brand-gold shrink-0" />
                <a href="tel:7055003581" className="hover:text-brand-gold transition-colors">705.500.3581</a>
              </li>
              <li className="flex items-center gap-4">
                <Mail size={18} strokeWidth={1.5} className="text-brand-gold shrink-0" />
                <a href="mailto:yorkis@goldenmaplelandscaping.ca" className="hover:text-brand-gold transition-colors">yorkis@goldenmaplelandscaping.ca</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-brand-dim/20 flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] uppercase tracking-[0.2em] text-brand-dim font-light">
          <p>© {new Date().getFullYear()} Golden Maple Landscaping. Architectural Precision.</p>
          <div className="flex gap-10">
            <Link to="/privacy" className="hover:text-brand-gold transition-colors">Privacy</Link>
            <Link to="/terms" className="hover:text-brand-gold transition-colors">Terms</Link>
          </div>
        </div>
      </div>

      {/* Mobile Split Action Dock */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 flex border-t border-brand-dim/20">
        <a 
          href="tel:7055003581" 
          className="flex-1 bg-brand-surface text-brand-gold font-sans text-[10px] uppercase tracking-[0.25em] py-5 flex items-center justify-center gap-3 border-r border-brand-dim/20"
        >
          <Phone size={16} strokeWidth={1.5} /> Call
        </a>
        <Link 
          to="/contact" 
          className="flex-[1.5] bg-brand-gold text-brand-nearblack font-sans text-[10px] uppercase tracking-[0.25em] py-5 flex items-center justify-center gap-3"
        >
          Design Consultation
        </Link>
      </div>
    </footer>
  );
};

import SalesChatbot from './SalesChatbot';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-brand-nearblack min-h-screen selection:bg-brand-gold/20 selection:text-brand-gold">
      <Navbar />
      <main className="flex-grow overflow-x-hidden">{children}</main>
      <Footer />
      <SalesChatbot />
    </div>
  );
}

