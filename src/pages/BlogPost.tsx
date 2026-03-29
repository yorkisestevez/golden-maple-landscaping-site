import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, Clock, User, Calendar } from 'lucide-react';
import SEO from '../components/SEO';
import { BLOG_POSTS } from '../data/blogPosts';

export default function BlogPost() {
  const { id } = useParams();
  const post = BLOG_POSTS.find(p => p.id === Number(id));

  if (!post) {
    return (
      <div className="pt-48 pb-32 bg-brand-nearblack min-h-screen text-center">
        <h1 className="text-brand-bonewhite text-3xl mb-8">Post not found.</h1>
        <Link to="/blog" className="text-brand-gold hover:underline">Return to Blog</Link>
      </div>
    );
  }

  return (
    <div className="pt-32 bg-brand-nearblack min-h-screen">
      <SEO 
        title={`${post.title} | Golden Maple Blog`}
        description={post.excerpt}
      />

      <article className="max-w-4xl mx-auto px-6 py-24">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <Link to="/blog" className="inline-flex items-center gap-2 text-brand-gold font-sans text-[10px] uppercase tracking-widest hover:gap-4 transition-all mb-12">
            <ArrowLeft size={14} /> Back to Blog
          </Link>
          
          <div className="flex items-center gap-6 mb-8 font-sans text-[10px] uppercase tracking-widest text-brand-dim">
            <span className="text-brand-gold font-bold">{post.category}</span>
            <div className="flex items-center gap-2">
              <Calendar size={14} className="text-brand-gold" />
              <span>{post.date}</span>
            </div>
            <div className="flex items-center gap-2">
              <User size={14} className="text-brand-gold" />
              <span>{post.author}</span>
            </div>
          </div>

          <h1 className="font-display text-4xl md:text-6xl text-brand-bonewhite leading-tight mb-12">
            {post.title}
          </h1>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="aspect-video mb-16 rounded-[2px] overflow-hidden border border-brand-dim/10"
        >
          <img 
            src={post.img} 
            alt={post.title}
            className="w-full h-full object-cover grayscale-[20%]"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="prose prose-invert prose-gold max-w-none font-sans font-light text-brand-muted leading-relaxed"
        >
          <div 
            className="blog-content space-y-8 [&>h2]:font-display [&>h2]:text-3xl [&>h2]:text-brand-bonewhite [&>h2]:pt-8 [&>h3]:font-display [&>h3]:text-2xl [&>h3]:text-brand-bonewhite [&>p]:text-lg [&>p]:leading-relaxed [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:space-y-4 [&>ol]:list-decimal [&>ol]:pl-6 [&>ol]:space-y-4 [&>li]:text-lg"
            dangerouslySetInnerHTML={{ __html: post.content }} 
          />
        </motion.div>

        <div className="mt-24 pt-16 border-t border-brand-dim/10">
          <div className="bg-brand-surface p-12 md:p-16 text-center border border-brand-gold/10 rounded-[2px]">
            <h3 className="font-display text-3xl text-brand-bonewhite mb-6">Want professional results like this?</h3>
            <p className="font-sans font-light text-brand-muted mb-12 max-w-xl mx-auto">
              Our engineering-first approach ensures your project is built to last a lifetime. Book your consultation today.
            </p>
            <Link to="/contact" className="btn-primary px-12 py-5 inline-block">Book Your Consultation</Link>
          </div>
        </div>
      </article>
    </div>
  );
}
