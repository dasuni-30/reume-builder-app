import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Wand2, FileText, Briefcase, Loader2, Sparkles, AlertCircle } from 'lucide-react';
import { ReviewResults } from './components/ReviewResults';
import { ResumeReviewResponse } from './types';

const PROGRESS_STAGES = [
  "Parsing objective",
  "Analysing job descriptions",
  "Checking side projects",
  "Validating language nuances",
  "Applying XYZ formula",
  "Creating a personalised review"
];

export default function App() {
  const [resumeText, setResumeText] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [isAnalysing, setIsAnalysing] = useState(false);
  const [progressIndex, setProgressIndex] = useState(0);
  const [reviewResult, setReviewResult] = useState<ResumeReviewResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let interval: any;
    if (isAnalysing && progressIndex < PROGRESS_STAGES.length - 1) {
      interval = setInterval(() => {
        setProgressIndex(prev => prev + 1);
      }, 2000);
    }
    return () => clearInterval(interval);
  }, [isAnalysing, progressIndex]);

  const handleReview = async () => {
    if (!resumeText || !jobDescription) {
      setError("Please provide both your resume and the job description.");
      return;
    }

    setError(null);
    setIsAnalysing(true);
    setProgressIndex(0);
    setReviewResult(null);

    try {
      const response = await fetch('/api/review', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resumeText, jobDescription }),
      });

      if (!response.ok) {
        throw new Error('Failed to get review. Please try again.');
      }

      const data = await response.json();
      setReviewResult(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsAnalysing(false);
    }
  };

  const resetForm = () => {
    setReviewResult(null);
    setResumeText('');
    setJobDescription('');
    setError(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-orange-100 selection:text-orange-900 flex flex-col">
      {/* Header */}
      <nav className="sticky top-0 z-50 bg-white border-b border-slate-200 px-8 py-4 flex justify-between items-center shrink-0 shadow-sm">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.location.reload()}>
          <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-orange-200">
            R
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-800">
            Resume <span className="text-orange-600">Reviewer</span>
          </h1>
        </div>
        
        <div className="flex gap-4 items-center">
          <div className="hidden sm:flex items-center gap-2 px-4 py-2 bg-orange-50 text-orange-700 rounded-full text-sm font-semibold border border-orange-100">
            <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
            Intelligence Active
          </div>
          {reviewResult && (
            <button 
              onClick={resetForm}
              className="px-6 py-2 bg-slate-800 text-white rounded-xl text-sm font-bold hover:bg-slate-900 transition-all active:scale-95 shadow-lg shadow-slate-200"
            >
              Start Over
            </button>
          )}
        </div>
      </nav>

      <main className="flex-1 max-w-7xl mx-auto w-full px-8 py-10">
        <AnimatePresence mode="wait">
          {!isAnalysing && !reviewResult ? (
            <motion.div
              key="input-view"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid lg:grid-cols-12 gap-12 items-start"
            >
              <div className="lg:col-span-7 space-y-8">
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-orange-100 text-orange-700 rounded-md text-[10px] font-bold uppercase tracking-widest">
                    AI-Powered Analysis
                  </div>
                  <h2 className="text-5xl lg:text-6xl font-black tracking-tight text-slate-900 leading-[1.1]">
                    Get past the <br />
                    <span className="text-orange-600">recruiter</span> pool.
                  </h2>
                  <p className="text-lg text-slate-500 leading-relaxed max-w-lg">
                    We analyse your resume against modern tech benchmarks, applying the XYZ formula to ensure your impact is undeniable.
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="grid grid-cols-1 gap-6">
                    <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
                      <div className="flex items-center gap-2 text-slate-400 font-bold text-xs uppercase tracking-widest mb-2">
                        <FileText className="w-4 h-4" />
                        Step 1: Your Resume
                      </div>
                      <textarea
                        placeholder="Paste your professional resume content here..."
                        className="w-full h-64 p-0 bg-transparent border-none outline-none transition-all resize-none placeholder:text-slate-300 text-slate-800 leading-relaxed font-medium"
                        value={resumeText}
                        onChange={(e) => setResumeText(e.target.value)}
                      />
                    </div>
                    
                    <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
                      <div className="flex items-center gap-2 text-slate-400 font-bold text-xs uppercase tracking-widest mb-2">
                        <Briefcase className="w-4 h-4" />
                        Step 2: Job Description
                      </div>
                      <textarea
                        placeholder="Paste the target job description here..."
                        className="w-full h-48 p-0 bg-transparent border-none outline-none transition-all resize-none placeholder:text-slate-300 text-slate-800 leading-relaxed font-medium"
                        value={jobDescription}
                        onChange={(e) => setJobDescription(e.target.value)}
                      />
                    </div>
                  </div>

                  {error && (
                    <motion.div 
                      initial={{ scale: 0.95, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="flex items-center gap-3 p-5 bg-red-50 text-red-700 rounded-2xl border border-red-100 text-sm font-semibold"
                    >
                      <AlertCircle className="w-5 h-5 shrink-0" />
                      {error}
                    </motion.div>
                  )}

                  <button
                    onClick={handleReview}
                    disabled={!resumeText || !jobDescription}
                    className="group relative w-full bg-orange-600 hover:bg-orange-700 disabled:bg-slate-200 disabled:cursor-not-allowed text-white font-black text-lg py-5 rounded-3xl flex items-center justify-center gap-4 transition-all active:scale-[0.98] shadow-xl shadow-orange-200"
                  >
                    <Wand2 className="w-6 h-6 transition-transform group-hover:rotate-12" />
                    Review My Resume
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 hidden lg:block sticky top-32">
                <div className="p-10 bg-slate-900 rounded-[40px] text-white shadow-2xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/10 blur-[100px] -mr-32 -mt-32"></div>
                  
                  <div className="relative space-y-10">
                    <div className="space-y-3">
                      <h3 className="text-2xl font-black tracking-tight">The Tech Gold Standard</h3>
                      <p className="text-slate-400 text-sm leading-relaxed">
                        Our engine is calibrated against thousands of successful technical interviews at top-tier organisations.
                      </p>
                    </div>

                    <div className="space-y-8">
                      {[
                        { 
                          label: "XYZ FORMULA", 
                          value: "Impact Quantification",
                          desc: "Every bullet point is reformatted to prove scaled delivery."
                        },
                        { 
                          label: "DUAL AUDIENCE", 
                          value: "Recruiter & Engineering Lead",
                          desc: "Optimised for both non-technical screening and technical vetting."
                        },
                        { 
                          label: "AUSTRALIAN STANDARD", 
                          value: "Local Market Tone",
                          desc: "Ensures linguistic accuracy for Australian tech ecosystems."
                        }
                      ].map((feature, i) => (
                        <div key={i} className="flex gap-5 group">
                          <div className="w-1.5 h-auto bg-orange-500/30 rounded-full group-hover:bg-orange-500 transition-colors"></div>
                          <div className="space-y-1">
                            <span className="text-[10px] font-black text-orange-500 uppercase tracking-[0.2em]">{feature.label}</span>
                            <h4 className="font-bold text-slate-100">{feature.value}</h4>
                            <p className="text-slate-500 text-xs leading-relaxed">{feature.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="pt-6 border-t border-slate-800">
                      <div className="flex items-center gap-3">
                        <div className="flex -space-x-2">
                          {[1,2,3].map(i => (
                            <div key={i} className="w-8 h-8 rounded-full border-2 border-slate-900 bg-slate-800 overflow-hidden">
                              <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i + 20}`} alt="user" />
                            </div>
                          ))}
                        </div>
                        <span className="text-[10px] font-bold text-slate-500 uppercase">Used by 2.4k+ Developers</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : isAnalysing ? (
            <motion.div
              key="loading-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-xl mx-auto py-20 flex flex-col items-center justify-center text-center"
            >
              <div className="relative mb-16">
                <div className="absolute inset-0 bg-orange-500/20 blur-[60px] animate-pulse"></div>
                <div className="relative w-24 h-24 bg-white rounded-3xl shadow-xl border border-slate-100 flex items-center justify-center">
                  <Loader2 className="w-10 h-10 text-orange-600 animate-spin" />
                </div>
              </div>
              
              <div className="bg-slate-900 w-full p-10 rounded-[32px] text-left shadow-2xl relative overflow-hidden">
                <div className="flex items-center gap-2 mb-8">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-400"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-green-400"></div>
                  </div>
                  <span className="ml-4 text-[10px] font-black text-slate-500 uppercase tracking-widest font-mono">System Review in Progress</span>
                </div>

                <div className="space-y-6 min-h-[140px]">
                  {PROGRESS_STAGES.map((stage, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ 
                        opacity: idx <= progressIndex ? 1 : 0.2,
                        x: idx <= progressIndex ? 0 : -10 
                      }}
                      className="flex items-center gap-4"
                    >
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${idx < progressIndex ? 'bg-green-500/20' : idx === progressIndex ? 'bg-orange-500/20 animate-pulse' : 'bg-slate-800'}`}>
                        {idx < progressIndex ? (
                          <div className="w-1.5 h-1.5 bg-green-400 rounded-full"></div>
                        ) : idx === progressIndex ? (
                          <div className="w-1.5 h-1.5 bg-orange-400 rounded-full"></div>
                        ) : null}
                      </div>
                      <p className={`text-sm font-mono ${idx < progressIndex ? 'text-slate-400' : idx === progressIndex ? 'text-slate-100' : 'text-slate-700'}`}>
                        {stage}...
                      </p>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-12 space-y-2">
                  <div className="flex justify-between text-[10px] font-black text-slate-600 uppercase tracking-widest mb-2 font-mono">
                    <span>Processing Power</span>
                    <span>{Math.round(((progressIndex + 1) / PROGRESS_STAGES.length) * 100)}%</span>
                  </div>
                  <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-orange-500"
                      initial={{ width: 0 }}
                      animate={{ width: `${((progressIndex + 1) / PROGRESS_STAGES.length) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="result-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {reviewResult && <ReviewResults review={reviewResult} />}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="py-12 border-t border-slate-200 bg-white text-center">
        <div className="max-w-7xl mx-auto px-8 flex flex-col sm:flex-row justify-between items-center gap-6">
          <p className="text-slate-400 text-sm font-bold uppercase tracking-widest">Built with precision for the modern job seeker</p>
          <div className="flex gap-8 text-xs font-black text-slate-800 uppercase tracking-tighter">
            <span className="cursor-pointer hover:text-orange-600 transition-colors">Privacy</span>
            <span className="cursor-pointer hover:text-orange-600 transition-colors">Security</span>
            <span className="cursor-pointer hover:text-orange-600 transition-colors">Integrations</span>
          </div>
        </div>
      </footer>
    </div>
  );

}
