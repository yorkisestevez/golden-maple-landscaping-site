import { motion } from 'motion/react';
import { ArrowRight, Grid, AlignJustify, Map } from 'lucide-react';
import SEO from '../components/SEO';
import { Link } from 'react-router-dom';

const PROJECTS = [
  {
    id: 1,
    title: "The Shanty Bay Estate",
    category: "Full Transformation",
    desc: "A sprawling lakeside estate transformation featuring multi-level porcelain terraces and custom structural walls.",
    img: "/images/projects_optimized/best.webp"
  },
  {
    id: 2,
    title: "Midhurst Modern Pergola",
    category: "Hardscape Design",
    desc: "Clean geometric lines meet functional luxury with this integrated patio and custom pergola system.",
    img: "/images/projects_optimized/patio-pergola.webp"
  },
  {
    id: 3,
    title: "Innisfil Lakeside Retreat",
    category: "Outdoor Living",
    desc: "A year-round outdoor sanctuary featuring a covered patio and integrated outdoor kitchen foundations.",
    img: "/images/projects_optimized/covered patio.webp"
  },
  {
    id: 4,
    title: "Barrie Heights Structural",
    category: "Retaining Walls",
    desc: "Precision-engineered retaining walls that reclaimed massive elevation changes for functional garden space.",
    img: "/images/projects_optimized/garden-wall.webp"
  },
  {
    id: 5,
    title: "Orillia Premium Walkway",
    category: "Interlocking Stone",
    desc: "Curated interlocking stone walkway that brings architectural curb appeal to a modern Orillia residence.",
    img: "/images/projects_optimized/orillia-walkway.webp"
  },
  {
    id: 6,
    title: "Simcoe County Driveway",
    category: "Interlocking Stone",
    desc: "Heavy-duty driveway installation engineered with our 16\" base standard for lifetime durability.",
    img: "/images/projects_optimized/paver-driveway.webp"
  },
  {
    id: 7,
    title: "Silver Maple Radiance",
    category: "Composite Decking",
    desc: "A premium TimberTech deck installation featuring the Silver Maple Radiance Rail system for modern lakeside aesthetics.",
    img: "/images/projects_optimized/Silver Maple Radiance Rail 0101.webp"
  },
  {
    id: 8,
    title: "Luxury Outdoor Kitchen",
    category: "Outdoor Living",
    desc: "Custom outdoor kitchen build in Midhurst, featuring high-end grilling stations and built-in refrigeration.",
    img: "/images/projects_optimized/luxury outdoor kitchen.webp"
  },
  {
    id: 9,
    title: "Cousy Fire Feature",
    category: "Hardscape Design",
    desc: "A custom-built fire pit area designed for intimate gatherings and evening ambiance in Shanty Bay.",
    img: "/images/projects_optimized/cousy fire feature.webp"
  },
  {
    id: 10,
    title: "Front Entrance Grandeur",
    category: "Interlocking Stone",
    desc: "An architectural front entrance design that combines natural stone textures with modern paving patterns.",
    img: "/images/projects_optimized/Front-entrance-idea-pavers.webp"
  },
  {
    id: 11,
    title: "Lakeside Pool Decking",
    category: "Hardscape Design",
    desc: "Precision-cut pool surround featuring non-slip textures and seamless transitions to the natural landscape.",
    img: "/images/projects_optimized/pool-deck-ideas.webp"
  },
  {
    id: 12,
    title: "Architectural Visuals",
    category: "Landscape Design",
    desc: "High-fidelity 3D renderings that bring our clients' visions to life before breaking ground on their dream project.",
    img: "/images/projects_optimized/rendering1.webp"
  }
];

export default function Portfolio() {
  return (
    <div className="bg-brand-nearblack min-h-screen">
      <SEO 
        title="Landscape Portfolio Barrie | Project Showcases | Golden Maple"
        description="View our portfolio of premium landscaping projects in Barrie, Simcoe County, and Cottage Country. Interlocking stone, retaining walls, and complete backyard renovations."
      />
      
      <section className="section-padding pt-48">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-32">
            <span className="font-sans text-[11px] uppercase tracking-[0.3em] text-brand-gold mb-10 block">
              Our Portfolio
            </span>
            <h1 className="font-display text-5xl md:text-8xl font-light text-brand-bonewhite leading-[1.05] mb-12">
              Landscaping Project <br />
              <span className="italic text-brand-gold">Gallery in Barrie.</span>
            </h1>
            <p className="font-sans text-lg text-brand-muted leading-relaxed font-light">
              Explore our collection of premium outdoor transformations. From structural engineering to aesthetic mastery, our work reflects our commitment to quality and craftsmanship.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-40">
            {PROJECTS.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.1 }}
                className="group relative h-[650px] rounded-[2px] overflow-hidden cursor-pointer shadow-2xl border border-brand-dim/10"
              >
                <img
                  src={project.img}
                  alt={project.title}
                  className="w-full h-full object-cover contrast-[110%] transition-transform duration-1000 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-nearblack via-brand-nearblack/40 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="absolute inset-0 p-12 flex flex-col justify-end">
                  <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-brand-gold mb-6 block">
                    {project.category}
                  </span>
                  <h3 className="font-display text-4xl font-light text-brand-bonewhite mb-6 group-hover:text-brand-gold transition-colors duration-500 leading-tight">
                    {project.title}
                  </h3>
                  <p className="font-sans text-sm text-brand-muted leading-relaxed mb-10 opacity-0 translate-y-6 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-700 ease-[0.16, 1, 0.3, 1] font-light">
                    {project.desc}
                  </p>
                  <div className="flex items-center gap-6 text-brand-gold font-sans text-[10px] uppercase tracking-[0.3em]">
                    <span>View Project</span>
                    <div className="w-10 h-px bg-brand-gold group-hover:w-16 transition-all duration-500" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-brand-burgundy text-brand-bonewhite">
        <div className="container-custom text-center">
          <h2 className="font-display text-4xl md:text-8xl font-light mb-12 leading-tight">
            Ready to start your <br />
            <span className="text-brand-gold italic">transformation?</span>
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
