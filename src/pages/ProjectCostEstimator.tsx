import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Calculator, 
  Check, 
  Layout as LayoutIcon, 
  Maximize, 
  Mountain, 
  ArrowRight,
  ChevronLeft,
  Ruler,
  Layers,
  ArrowUp
} from 'lucide-react';
import SEO from '../components/SEO';
import { calculateEstimate, EstimatorState } from '../utils/estimatorLogic';

type Step = 'intro' | 'project' | 'questions' | 'results';

export default function ProjectCostEstimator() {
  const [step, setStep] = useState<Step>('project');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [formData, setFormData] = useState<EstimatorState & { planningStatus?: string }>({
    projectType: null,
    zones: '1',
    size: 'medium',
    areaSqFt: null,
    features: [],
    siteConditions: [],
    accessLevel: 'access_good',
    elevation: 'ground',
    railingType: 'none',
    stairs: 'none',
    deckMaterial: 'mid',
    planningStatus: 'researching'
  });
  const [lead, setLead] = useState({ name: '', email: '' });
  const [results, setResults] = useState<any>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const updateFormData = (updates: Partial<EstimatorState>) => {
    setFormData(prev => ({ ...prev, ...updates }));
  };

  const patioQuestions = [
    {
      id: 'zones',
      title: 'How many zones are we building?',
      description: 'Multiple levels or separate areas (e.g., dining + firepit)',
      options: [
        { id: '1', label: 'Single Zone', desc: 'One flat, continuous area' },
        { id: '2', label: 'Dual Zone', desc: 'Two distinct areas or levels' },
        { id: '3', label: 'Multi Zone', desc: '3+ areas (Complete backyard)' }
      ],
      field: 'zones'
    },
    {
      id: 'size',
      title: 'Approximate Size',
      description: 'Don\'t worry about exact measurements yet',
      options: [
        { id: 'small', label: 'Small (~250sqft)', desc: 'Cozy patio / Walkway' },
        { id: 'medium', label: 'Medium (~600sqft)', desc: 'Standard family patio' },
        { id: 'large', label: 'Large (1000sqft+)', desc: 'Entertainment hub' }
      ],
      field: 'size'
    },
    {
      id: 'access',
      title: 'Site Access',
      description: 'How easily can we get machines to the backyard?',
      options: [
        { id: 'access_good', label: 'Good Access', desc: '8ft+ wide path' },
        { id: 'access_tight', label: 'Tight Access', desc: 'Between houses / small gates' }
      ],
      field: 'accessLevel'
    },
    {
      id: 'planning',
      title: 'Planning Status',
      description: 'When are you looking to start?',
      options: [
        { id: 'researching', label: 'Just Researching', desc: 'Gathering ideas and costs' },
        { id: '30days', label: 'Ready to Build in 30 Days', desc: 'Looking to start soon' },
        { id: 'urgent', label: 'Urgent/Repair', desc: 'Immediate attention needed' }
      ],
      field: 'planningStatus'
    }
  ];

  const deckQuestions = [
    {
      id: 'size',
      title: 'Deck Footprint',
      options: [
        { id: 'small', label: 'Small (12x12)', desc: '~144 sqft' },
        { id: 'medium', label: 'Medium (16x20)', desc: '~320 sqft' },
        { id: 'large', label: 'Large (20x24+)', desc: '480 sqft+' }
      ],
      field: 'size'
    },
    {
      id: 'elevation',
      title: 'Elevation',
      options: [
        { id: 'ground', label: 'Ground Level', desc: '< 2ft off ground' },
        { id: 'elevated', label: 'Elevated', desc: '2ft - 6ft height' },
        { id: 'high', label: 'Second Story', desc: '6ft+ height' }
      ],
      field: 'elevation'
    },
    {
      id: 'railing',
      title: 'Railing Style',
      options: [
        { id: 'none', label: 'No Railing', desc: 'Ground level only' },
        { id: 'aluminum', label: 'Standard Aluminum', desc: 'Modern & Durable' },
        { id: 'glass', label: 'Premium Glass', desc: 'Unobstructed views' }
      ],
      field: 'railingType'
    },
    {
      id: 'stairs',
      title: 'Stair Access',
      options: [
        { id: 'none', label: 'No Stairs', desc: '' },
        { id: 'flight', label: 'Standard Flight', desc: '3ft - 4ft wide' },
        { id: 'wrap', label: 'Wide / Wrap-around', desc: 'Premium appearance' }
      ],
      field: 'stairs'
    },
    {
      id: 'planning',
      title: 'Planning Status',
      description: 'When are you looking to start?',
      options: [
        { id: 'researching', label: 'Just Researching', desc: 'Gathering ideas and costs' },
        { id: '30days', label: 'Ready to Build in 30 Days', desc: 'Looking to start soon' },
        { id: 'urgent', label: 'Urgent/Repair', desc: 'Immediate attention needed' }
      ],
      field: 'planningStatus'
    }
  ];

  const questions = formData.projectType === 'deck' ? deckQuestions : patioQuestions;

  const saveLead = async (stage: 'started' | 'completed', estimateRange?: string) => {
    if (!lead.name || !lead.email) return;
    try {
      const body = new URLSearchParams();
      body.append('form-name', 'estimate-leads');
      body.append('name', lead.name);
      body.append('email', lead.email);
      body.append('stage', stage);
      body.append('project_details', JSON.stringify(formData));
      body.append('estimate_range', estimateRange || '');

      await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      });
      
      // Also log to function for backup
      await fetch('/.netlify/functions/submit-estimate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: lead.name,
          email: lead.email,
          project_details: formData,
          estimate_range: estimateRange || '',
          stage,
        }),
      });
    } catch (err) {
      console.error('Lead save failed', err);
    }
  };

  const handleNext = async () => {
    if (step === 'project') {
      setStep('questions');
      setCurrentQuestionIndex(0);
    } else if (step === 'questions') {
      if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex(prev => prev + 1);
      } else {
        const calcResults = calculateEstimate(formData);
        setResults(calcResults);
        setStep('results');
      }
    }
  };

  const handleBack = () => {
    if (step === 'questions') {
      if (currentQuestionIndex > 0) setCurrentQuestionIndex(prev => prev - 1);
      else setStep('project');
    }
    else if (step === 'results') setStep('questions');
  };

  const handleSubmit = async () => {
    if (!lead.name || !lead.email) {
      setError('Please enter your name and email.');
      return;
    }
    setIsSubmitting(true);
    try {
      await saveLead('completed', `${results.better.min} - ${results.better.max}`);
      alert('Consultation requested! We will reach out within 24 hours.');
    } catch (err) {
      setError('Submission failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-brand-nearblack min-h-screen pt-32 pb-24 px-6 font-sans text-brand-bonewhite">
      <SEO title="Project Cost Estimator | Golden Maple" description="Get an instant ballpark estimate." />

      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-12">
          <span className="text-brand-gold text-[10px] uppercase tracking-[0.3em] mb-4 block">Interactive Tool</span>
          <h1 className="font-display text-4xl md:text-5xl mb-4">
            Project <span className="italic text-brand-gold">Cost Estimator</span>
          </h1>
        </header>

        <div className="bg-brand-surface border border-brand-gold/10 rounded-[2px] overflow-hidden shadow-2xl relative min-h-[450px]">
          
          <AnimatePresence mode="wait">
            {step === 'project' && (
              <motion.div key="project" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-8 md:p-12">
                <h2 className="font-display text-2xl text-brand-bonewhite mb-8 text-center">What are you thinking of building?</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
                  {[
                    { id: 'patio', label: 'Paver Patio / Walkway', icon: <LayoutIcon size={24} /> },
                    { id: 'deck', label: 'Composite/PVC Deck', icon: <Maximize size={24} /> },
                    { id: 'walls', label: 'Retaining Walls / Steps', icon: <Mountain size={24} /> },
                    { id: 'backyard', label: 'Full Backyard Transformation', icon: <Check size={24} /> }
                  ].map(item => (
                    <button
                      key={item.id}
                      onClick={() => updateFormData({ projectType: item.id })}
                      className={`flex flex-col gap-4 p-8 rounded-[2px] border transition-all text-left group ${
                        formData.projectType === item.id 
                          ? 'bg-brand-gold/20 border-brand-gold ring-1 ring-brand-gold/50' 
                          : 'bg-brand-nearblack/80 border-white/10 text-brand-muted hover:border-brand-gold/40'
                      }`}
                    >
                      <span className={`transition-colors ${formData.projectType === item.id ? 'text-brand-gold' : 'text-brand-dim group-hover:text-brand-gold'}`}>
                        {item.icon}
                      </span>
                      <span className={`text-[10px] uppercase tracking-[0.25em] font-bold transition-colors ${
                        formData.projectType === item.id ? 'text-brand-gold' : 'text-brand-bonewhite group-hover:text-brand-gold'
                      }`}>
                        {item.label}
                      </span>
                    </button>
                  ))}
                </div>
                <div className="flex justify-between">
                  <button onClick={handleBack} className="text-brand-muted text-[10px] uppercase tracking-widest">Back</button>
                  <button onClick={handleNext} disabled={!formData.projectType} className="btn-primary disabled:opacity-30">Next</button>
                </div>
              </motion.div>
            )}

            {step === 'questions' && (
              <motion.div key={currentQuestionIndex} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="p-8 md:p-12">
                <h2 className="font-display text-2xl mb-2 text-center">{questions[currentQuestionIndex].title}</h2>
                <p className="text-brand-muted text-center text-sm md:text-base mb-8 max-w-lg mx-auto leading-relaxed">{questions[currentQuestionIndex].description || ''}</p>
                
                <div className="grid grid-cols-1 gap-4 mb-10">
                  {questions[currentQuestionIndex].options.map(opt => (
                    <button
                      key={opt.id}
                      onClick={() => {
                        updateFormData({ [questions[currentQuestionIndex].field]: opt.id });
                        handleNext();
                      }}
                      className={`p-6 rounded-[2px] border transition-all text-left group ${
                        (formData as any)[questions[currentQuestionIndex].field] === opt.id 
                          ? 'bg-brand-gold/20 border-brand-gold ring-1 ring-brand-gold/50' 
                          : 'bg-brand-nearblack/80 border-white/10 text-brand-muted hover:border-brand-gold/40 hover:bg-brand-nearblack'
                      }`}
                    >
                      <div className={`text-sm uppercase tracking-[0.15em] font-bold mb-2 transition-colors ${
                        (formData as any)[questions[currentQuestionIndex].field] === opt.id 
                          ? 'text-brand-gold' 
                          : 'text-brand-bonewhite/90 group-hover:text-brand-gold'
                      }`}>
                        {opt.label}
                      </div>
                      <div className={`text-xs leading-relaxed transition-opacity ${
                        (formData as any)[questions[currentQuestionIndex].field] === opt.id 
                          ? 'text-brand-bonewhite opacity-100' 
                          : 'text-brand-muted opacity-80 group-hover:opacity-100'
                      }`}>
                        {opt.desc}
                      </div>
                    </button>
                  ))}
                </div>
                <button onClick={handleBack} className="text-brand-muted text-[10px] uppercase tracking-widest">Back</button>
              </motion.div>
            )}

            {step === 'results' && (
              <motion.div key="results" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-8 md:p-12">
                <div className="text-center mb-10">
                  <h2 className="font-display text-3xl mb-2">Estimated Planning Range</h2>
                  <p className="text-brand-muted text-xs uppercase tracking-widest italic">Ballpark for {formData.projectType === 'deck' ? 'Composite Deck' : 'Paver Project'}</p>
                </div>

                <div className="bg-brand-nearblack/40 border border-brand-gold/20 p-8 rounded-[2px] text-center mb-8">
                   <div className="text-4xl font-display text-brand-bonewhite mb-4">
                      ${results.better.min.toLocaleString()} — ${results.better.max.toLocaleString()}
                    </div>
                    <p className="text-brand-muted text-[11px] leading-relaxed max-w-md mx-auto italic">
                      Range includes professional engineering, structural base, premium materials, and warranties.
                    </p>
                    <p className="text-brand-gold text-[10px] uppercase tracking-widest mt-4 font-bold">
                      Minimum Investment: $25,000 for full engineering standards.
                    </p>
                </div>

                <div className="max-w-md mx-auto">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest text-brand-muted mb-2">Your Name</label>
                      <input
                        type="text"
                        placeholder="Name"
                        value={lead.name}
                        onChange={e => { setLead({...lead, name: e.target.value}); setError(''); }}
                        className="w-full bg-brand-nearblack border border-white/10 p-3 text-sm text-brand-bonewhite outline-none focus:border-brand-gold transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest text-brand-muted mb-2">Email Address</label>
                      <input
                        type="email"
                        placeholder="email@example.com"
                        value={lead.email}
                        onChange={e => { setLead({...lead, email: e.target.value}); setError(''); }}
                        className="w-full bg-brand-nearblack border border-white/10 p-3 text-sm text-brand-bonewhite outline-none focus:border-brand-gold transition-all"
                      />
                    </div>
                  </div>
                  
                  {error && <p className="text-red-400 text-xs mb-4 text-center">{error}</p>}
                  
                  <div className="flex flex-col gap-3">
                    <button
                      onClick={handleSubmit}
                      disabled={isSubmitting}
                      className="btn-primary text-sm font-bold py-4 w-full"
                    >
                      {isSubmitting ? 'Sending…' : 'Download Full PDF Breakdown & Planning Guide'}
                    </button>
                    <button
                      onClick={handleSubmit}
                      disabled={isSubmitting}
                      className="btn-ghost text-sm font-bold py-4 w-full"
                    >
                      Request Consultation
                    </button>
                  </div>
                  
                  <p className="text-brand-dim text-[9px] mt-4 uppercase tracking-widest text-center">
                    We'll follow up within 24 hours
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Progress */}
          {step === 'questions' && (
            <div className="absolute bottom-0 left-0 w-full h-1 bg-white/5">
              <motion.div 
                className="h-full bg-brand-gold"
                initial={{ width: '0%' }}
                animate={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
