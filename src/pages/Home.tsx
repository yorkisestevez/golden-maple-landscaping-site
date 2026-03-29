import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Shield, Award, CheckCircle, Star, Quote, ChevronRight, Compass, Clock } from 'lucide-react';
import SEO from '../components/SEO';
import BuyersGuide from '../components/BuyersGuide';
import { Link } from 'react-router-dom';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const HERO_IMAGES = [
  "/images/projects/best.JPEG",
  "/images/projects/luxury decking.jpg"
];

const Hero = () => {
  const [currentIdx, setCurrentIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-[85vh] flex items-center overflow-hidden bg-brand-nearblack">
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIdx}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <img
              src={HERO_IMAGES[currentIdx]}
              alt="Premium Landscaping in Barrie ON"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-r from-brand-nearblack/95 via-brand-nearblack/60 to-transparent" />
      </div>

      <div className="container-custom relative z-10 py-32">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-4 mb-6"
          >
            <div className="h-px w-12 bg-brand-gold" />
            <span className="font-sans text-[10px] md:text-[11px] font-normal tracking-[0.4em] uppercase text-brand-gold">
              Barrie · Simcoe County · Cottage Country
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="font-display text-4xl md:text-7xl lg:text-8xl font-light text-brand-bonewhite leading-tight mb-8 drop-shadow-[0_4px_8px_rgba(0,0,0,0.9)]"
          >
            Architectural Outdoor Living Built for Ontario’s Climate. <br className="hidden md:block" />
            <span className="text-brand-gold italic font-normal">12-16" Engineered Bases & A 10-Year Warranty.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="font-sans text-base md:text-lg text-brand-bonewhite max-w-xl mb-12 leading-relaxed font-medium drop-shadow-lg"
          >
            We design and build outdoor living spaces engineered to look stunning on day one — and still look stunning in year ten.
          </motion.p>

          <div className="flex flex-col sm:flex-row items-center gap-10">
            <div className="flex flex-col gap-4 w-full sm:w-auto">
              <Link to="/contact" className="btn-primary w-full">
                Start Your Project →
              </Link>
              <span className="font-sans text-[11px] text-brand-muted italic font-light text-center sm:text-left">
                $2,000 design fee — credited in full when you build with us.
              </span>
            </div>
            <Link to="/book-call" className="group flex items-center gap-4 text-brand-bonewhite font-sans text-[11px] uppercase tracking-[0.25em] hover:text-brand-gold transition-colors">
              Request a Discovery Call
              <ArrowRight size={16} strokeWidth={1.5} className="transition-transform group-hover:translate-x-2" />
            </Link>
          </div>
        </div>

        {/* Slideshow Progress Dots */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-4">
          {HERO_IMAGES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIdx(idx)}
              className={cn(
                "w-2 h-2 rounded-full transition-all duration-500",
                currentIdx === idx ? "bg-brand-gold w-8" : "bg-brand-muted/30"
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const TrustBar = () => {
  const items = [
    { icon: Shield, text: "WSIB COMPLIANT" },
    { icon: Award, text: "$5M LIABILITY INSURANCE" },
    { icon: CheckCircle, text: "10-YEAR STRUCTURAL WARRANTY" },
    { icon: Star, text: "5.0 ★ GOOGLE RATING" },
  ];

  return (
    <div className="bg-brand-surface border-b border-brand-dim/10 py-6 md:py-10">
      <div className="container-custom">
        <div className="flex flex-wrap justify-center md:justify-between items-center gap-6 md:gap-8 lg:gap-10">
          {items.map((item, idx) => (
            <div key={idx} className="flex items-center gap-4">
              <item.icon className="text-brand-gold" size={18} strokeWidth={1.5} />
              <span className="font-sans text-[10px] md:text-[11px] font-normal uppercase tracking-[0.25em] text-brand-muted">
                {item.text}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const ServicesGrid = () => {
  const services = [
    {
      title: "Interlocking Stone & Patios",
      desc: "Patios, driveways, and walkways built on a base so deep they don't move. Period.",
      img: "/images/projects/paver-driveway.JPG",
      link: "/services/interlocking-barrie"
    },
    {
      title: "Retaining Walls",
      desc: "Walls that hold back the earth and hold up over time. Engineered for Simcoe County soil.",
      img: "/images/projects/patio-retaining-wall-steps.jpg",
      link: "/services/retaining-walls-barrie"
    },
    {
      title: "Landscape Design",
      desc: "See your finished backyard before a single stone is laid. Full 3D design included.",
      img: "/images/projects/rendering1.jpg",
      link: "/services/landscape-design-barrie"
    },
    {
      title: "Composite Decking",
      desc: "TimberTech AZEK decking — no staining, no rotting, no splinters. Just step outside and enjoy it.",
      img: "/images/projects/luxury decking.jpg",
      link: "/services/composite-decking-barrie"
    },
    {
      title: "Outdoor Kitchens",
      desc: "Cook, host, and live outside from May through October. Custom-built to your exact specs.",
      img: "/images/projects/luxury outdoor kitchen.jpeg",
      link: "/contact"
    },
    {
      title: "Fire Features",
      desc: "The part of your backyard everyone gathers around. Custom fire pits and fireplaces.",
      img: "/images/projects/cousy fire feature.jpeg",
      link: "/contact"
    },
    {
      title: "Landscape Lighting",
      desc: "Your property looks incredible at 9pm — not just 2pm. Professional LED lighting systems.",
      img: "/images/projects/Outdoor living life.jpeg",
      link: "/contact"
    }
  ];

  return (
    <section className="section-padding bg-brand-nearblack">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row justify-between items-end gap-12 mb-20">
          <div className="max-w-2xl">
            <span className="font-sans text-[11px] uppercase tracking-[0.3em] text-brand-gold mb-6 block">
              What We Build
            </span>
            <h2 className="font-display text-4xl md:text-7xl font-light text-brand-bonewhite leading-tight">
              From first sketch to final stone — every phase, handled.
            </h2>
          </div>
          <Link to="/services" className="group flex items-center gap-3 text-brand-bonewhite font-sans text-[11px] uppercase tracking-[0.2em] hover:text-brand-gold transition-colors">
            View All Services
            <ChevronRight size={18} strokeWidth={1.5} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-10">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={cn(
                "group bg-brand-surface rounded-[2px] overflow-hidden border border-brand-dim/10 hover:border-brand-gold/30 transition-all duration-500 flex flex-col",
                idx >= 4 ? "lg:col-span-1" : ""
              )}
            >
              <div className="h-80 overflow-hidden relative">
                <img 
                  src={service.img} 
                  alt={service.title} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-brand-nearblack/20 group-hover:bg-transparent transition-colors" />
              </div>
              <div className="p-10 md:p-12 flex flex-col flex-1">
                <h3 className="font-display text-2xl font-light text-brand-bonewhite mb-5 group-hover:text-brand-gold transition-colors min-h-[4rem] flex items-center">
                  {service.title}
                </h3>
                <p className="font-sans text-sm text-brand-muted leading-relaxed mb-10 font-light flex-1">
                  {service.desc}
                </p>
                <Link to={service.link} className="flex items-center gap-4 text-brand-gold font-sans text-[10px] uppercase tracking-[0.25em] font-normal mt-auto">
                  Explore Service
                  <ArrowRight size={14} strokeWidth={1.5} className="transition-transform group-hover:translate-x-2" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const WhyGoldenMaple = () => {
  return (
    <section className="section-padding bg-brand-surface text-brand-bonewhite overflow-hidden relative">
      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div>
            <span className="font-sans text-[11px] uppercase tracking-[0.3em] text-brand-gold mb-10 block">
              The Golden Maple Standard
            </span>
            <h2 className="font-display text-4xl md:text-7xl font-light leading-tight mb-12">
              What "Built Right" <br />
              <span className="text-brand-gold italic">Actually Looks Like.</span>
            </h2>
            <div className="space-y-12">
              <div className="flex gap-8">
                <div className="w-14 h-14 bg-brand-midsurface flex items-center justify-center rounded-[2px] shrink-0 border border-brand-dim/10">
                  <Compass className="text-brand-gold" size={24} strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="font-display text-2xl font-light text-brand-bonewhite mb-3">12-16" Base Depth</h4>
                  <p className="font-sans text-sm text-brand-muted leading-relaxed font-light">
                    Most landscapers dig a 6-inch base to save time. We dig 12–16 inches because a shallow base fails within three winters in Simcoe County. Yours won't.
                  </p>
                </div>
              </div>
              <div className="flex gap-8">
                <div className="w-14 h-14 bg-brand-midsurface flex items-center justify-center rounded-[2px] shrink-0 border border-brand-dim/10">
                  <Shield className="text-brand-gold" size={24} strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="font-display text-2xl font-light text-brand-bonewhite mb-3">WSIB & $5M Liability</h4>
                  <p className="font-sans text-sm text-brand-muted leading-relaxed font-light">
                    Full WSIB coverage for every worker on your property. $5 million in liability protection. If anything goes wrong — and it won't — you're covered completely.
                  </p>
                </div>
              </div>
              <div className="flex gap-8">
                <div className="w-14 h-14 bg-brand-midsurface flex items-center justify-center rounded-[2px] shrink-0 border border-brand-dim/10">
                  <Award className="text-brand-gold" size={24} strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="font-display text-2xl font-light text-brand-bonewhite mb-3">10-Year Structural Warranty</h4>
                  <p className="font-sans text-sm text-brand-muted leading-relaxed font-light">
                    If your stones shift or settle — for any reason — we come back and fix it at our cost. No fine print. No expiry tricks.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/5] rounded-[2px] overflow-hidden shadow-2xl border border-brand-dim/10">
              <img 
                src="/images/projects/Luxury Outdoor.jpeg" 
                alt="Engineering Standards" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 bg-brand-gold p-12 hidden md:block rounded-[2px]">
              <span className="font-display text-7xl font-light text-brand-nearblack block mb-2">10+</span>
              <span className="font-sans text-[10px] font-normal uppercase tracking-[0.25em] text-brand-nearblack">Years of Excellence</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const BeforeAfterSection = () => {
  return (
    <section className="section-padding bg-brand-nearblack">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-24">
          <span className="font-sans text-[11px] uppercase tracking-[0.3em] text-brand-gold mb-6 block">
            Transformations
          </span>
          <h2 className="font-display text-4xl md:text-7xl font-light text-brand-bonewhite">
            Same Property. Completely Different Life.
          </h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <BeforeAfterSlider 
            beforeImage="/images/projects/WhatsApp Image 2026-03-20 at 8.12.26 PM.jpeg"
            afterImage="/images/projects/IMG_4826.jpg"
          />
          <div className="flex flex-col justify-center space-y-10">
            <h3 className="font-display text-3xl md:text-4xl font-light text-brand-bonewhite leading-tight">Same Property. Completely Different Life.</h3>
            <p className="font-sans text-brand-muted leading-relaxed font-light">
              A complete transformation in south Barrie — from overgrown slope to multi-level entertaining space. 14-inch engineered base. Premium pavers. Built to outlast the mortgage.
            </p>
            <ul className="space-y-5">
              {['Custom Retaining Walls', 'Permeable Paver Installation', 'Integrated Landscape Lighting', 'Natural Stone Accents'].map((item, i) => (
                <li key={i} className="flex items-center gap-4 font-sans font-normal text-[11px] uppercase tracking-[0.2em] text-brand-bonewhite">
                  <CheckCircle size={16} strokeWidth={1.5} className="text-brand-gold" />
                  {item}
                </li>
              ))}
            </ul>
            <Link to="/portfolio" className="btn-ghost w-fit">View More Projects</Link>
          </div>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    {
      name: "Michael R.",
      location: "Barrie",
      text: "The engineering standards Golden Maple follows are unlike any other contractor we've used. Our patio hasn't shifted an inch in 3 years. Truly premium work.",
    },
    {
      name: "Sarah L.",
      location: "Innisfil",
      text: "Professional, clean, and incredibly detailed. They transformed our backyard into a luxury retreat. The 3D design process made it so easy to visualize.",
    },
    {
      name: "David K.",
      location: "Midhurst",
      text: "Best landscaping team in Simcoe County. Their attention to detail on our retaining wall and interlocking driveway was exceptional.",
    }
  ];

  return (
    <section className="section-padding bg-brand-surface">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-24">
          <span className="font-sans text-[11px] uppercase tracking-[0.3em] text-brand-gold mb-6 block">
            Don't Take Our Word for It.
          </span>
          <h2 className="font-display text-4xl md:text-7xl font-light text-brand-bonewhite">
            Here's What Homeowners in Barrie Are Saying.
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {reviews.map((review, idx) => (
            <div key={idx} className="bg-brand-midsurface p-12 rounded-[2px] border border-brand-dim/10 relative">
              <Quote size={40} strokeWidth={1} className="text-brand-gold/10 absolute top-10 left-10" />
              <div className="relative z-10">
                <div className="flex gap-1 mb-8">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className="fill-brand-gold text-brand-gold" />
                  ))}
                </div>
                <p className="font-sans text-brand-bonewhite italic leading-relaxed mb-10 font-light">
                  "{review.text}"
                </p>
                <div>
                  <p className="font-display text-xl font-light text-brand-bonewhite">{review.name}</p>
                  <p className="font-sans text-[10px] uppercase tracking-[0.25em] text-brand-gold mt-1">{review.location}, ON</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FinalCTA = () => {
  return (
    <section className="section-padding bg-brand-nearblack relative overflow-hidden">
      <div className="absolute inset-0 opacity-40">
          <img 
            src="/images/projects/best.JPEG"
            alt="Golden Maple Landscaping Hero"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
      </div>
      <div className="container-custom relative z-10 text-center">
        <h2 className="font-display text-4xl md:text-8xl font-light text-brand-bonewhite mb-12 leading-tight">
          Your neighbors <br />
          <span className="text-brand-gold italic">already built theirs.</span>
        </h2>
        <p className="font-sans text-lg text-brand-bonewhite/80 max-w-2xl mx-auto mb-10 font-light leading-relaxed">
          Hundreds of homeowners across Barrie and Simcoe County trusted Golden Maple to transform their outdoor spaces — and not one stone has moved. Projects start at $25,000. Our 10-year warranty starts the day we finish.
        </p>
        <div className="flex flex-col items-center gap-12 mb-16">
          <div className="h-px w-20 bg-brand-gold/30" />
          <span className="font-sans text-[13px] md:text-[15px] text-brand-gold font-normal tracking-[0.1em] uppercase">
            $2,000 design fee · Credited in full toward your project
          </span>
          <div className="h-px w-20 bg-brand-gold/30" />
        </div>
        <Link to="/contact" className="btn-primary px-20">
          Start Your Project →
        </Link>
      </div>
    </section>
  );
};

const ContractorPainPoints = () => {
  const points = [
    {
      pain: "Sinking & Shifting Stones",
      cause: "Most contractors dig a shallow 6\" base to save time and money.",
      solution: "We dig 12–16 inches deep with structural-grade aggregate. Your stones stay flat through every freeze-thaw cycle Barrie throws at them.",
      icon: Compass
    },
    {
      pain: "The 'Ghosting' Effect",
      cause: "Communication stops the moment the deposit is paid.",
      solution: "Dedicated project manager. Daily photo updates. You'll never wonder what's happening on your property.",
      icon: Clock
    },
    {
      pain: "Hidden 'Surprise' Costs",
      cause: "Vague quotes lead to expensive 'extras' once the project starts.",
      solution: "Fixed-price quote. Locked before we start. The number we say is the number you pay.",
      icon: Shield
    },
    {
      pain: "A Messy, Dangerous Site",
      cause: "Debris and equipment left scattered across your property for weeks.",
      solution: "Your kids and pets can walk through the yard safely every evening. Daily cleanup is non-negotiable.",
      icon: CheckCircle
    }
  ];

  return (
    <section className="section-padding bg-brand-nearblack">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto text-center mb-24">
          <span className="font-sans text-[11px] uppercase tracking-[0.3em] text-brand-gold mb-6 block">
            The Contractor Problem
          </span>
          <h2 className="font-display text-4xl md:text-7xl font-light text-brand-bonewhite leading-tight mb-10">
            You Shouldn't Have to <br />
            <span className="text-brand-gold italic">Babysit a $50,000 Project.</span>
          </h2>
          <p className="font-sans text-lg text-brand-muted leading-relaxed font-light">
            Every horror story starts the same way: a vague quote, a disappearing contractor, and stones that sink within two winters. We built Golden Maple to be the opposite of that — and we put it in writing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {points.map((point, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-brand-surface p-12 rounded-[2px] border border-brand-dim/10"
            >
              <div className="flex items-start gap-8">
                <div className="w-14 h-14 bg-brand-midsurface flex items-center justify-center rounded-[2px] shrink-0 shadow-sm border border-brand-dim/10">
                  <point.icon className="text-brand-gold" size={24} strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-light text-brand-bonewhite mb-6">{point.pain}</h3>
                  <div className="space-y-6">
                    <div className="flex gap-4">
                      <span className="font-sans text-[10px] font-normal uppercase tracking-widest text-brand-burgundy shrink-0 mt-1">Typical:</span>
                      <p className="font-sans text-sm text-brand-muted italic font-light">{point.cause}</p>
                    </div>
                    <div className="flex gap-4">
                      <span className="font-sans text-[10px] font-normal uppercase tracking-widest text-brand-gold shrink-0 mt-1">Our Way:</span>
                      <p className="font-sans text-sm text-brand-bonewhite font-normal">{point.solution}</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default function Home() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Golden Maple Landscaping",
    "image": "https://ais-dev-nbspxodpsmicgderdsv3ck-152684830137.us-east1.run.app/logo.png",
    "@id": "https://ais-dev-nbspxodpsmicgderdsv3ck-152684830137.us-east1.run.app",
    "url": "https://ais-dev-nbspxodpsmicgderdsv3ck-152684830137.us-east1.run.app",
    "telephone": "+1-705-500-3581",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Barrie, Ontario",
      "addressLocality": "Barrie",
      "addressRegion": "ON",
      "postalCode": "L4M",
      "addressCountry": "CA"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 44.3894,
      "longitude": -79.6903
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday"
      ],
      "opens": "08:00",
      "closes": "18:00"
    },
    "sameAs": [
      "https://www.instagram.com/goldenmaplelandscaping"
    ]
  };

  return (
    <>
      <SEO 
        title="Premium Landscaping Barrie ON | Golden Maple"
        description="Barrie's premier landscaping team specializing in interlocking stone, retaining walls, and landscape design. WSIB insured, $5M liability, 10-Year structural warranty. Start your project today."
        schema={schema}
      />
      <Hero />
      <TrustBar />
      <ServicesGrid />
      <ContractorPainPoints />
      <WhyGoldenMaple />
      <BeforeAfterSection />
      <Testimonials />
      <section className="section-padding bg-brand-black border-t border-brand-dim/5">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto mb-20 text-center">
          <span className="font-sans text-[11px] uppercase tracking-[0.3em] text-brand-gold mb-6 block">Before You Decide</span>
          <h2 className="font-display text-4xl md:text-6xl font-light text-brand-bonewhite">Answers to What Most Homeowners Ask Us First.</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {[
            {
              q: "How deep should an interlocking base be in Barrie?",
              a: "In Simcoe County, soil conditions require a deep base to prevent shifting. We use a 12-16\" compacted granular base, significantly deeper than the industry standard 6\", to ensure your stone remains perfectly level for decades."
            },
            {
              q: "What is the benefit of TimberTech AZEK for Ontario winters?",
              a: "TimberTech AZEK is a premium PVC material that does not absorb moisture. Unlike composite or wood, it won't rot, warp, or splinter when exposed to heavy snow and ice, providing the ultimate longevity in Barrie's climate."
            },
            {
              q: "Do you offer a warranty on your craftsmanship?",
              a: "Yes — every project comes with our 10-Year Structural Warranty. If your stones shift or settle, we come back and make it right. No questions asked."
            },
            {
              q: "How does the $2,000 Design Package credit work?",
              a: "You pay $2,000 for a complete design package — professional site plan, material selections, and photorealistic 3D renderings of your finished space. When you build with us, that $2,000 comes off your project total. You pay it once, not twice."
            }
          ].map((faq, idx) => (
            <div key={idx} className="bg-brand-surface p-10 border border-brand-dim/10 rounded-[2px] hover:border-brand-gold/20 transition-colors">
              <h3 className="font-display text-2xl font-light text-brand-gold mb-6 leading-tight">{faq.q}</h3>
              <p className="font-sans text-sm text-brand-muted leading-relaxed font-light">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <BuyersGuide />
    <FinalCTA />
    </>
  );
}

