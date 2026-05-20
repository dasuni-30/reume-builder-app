/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, ChevronUp, AlertCircle, Minus, Plus, Search } from 'lucide-react';
import { ResumeReviewResponse, ReviewCategory } from '../types';

interface ReviewResultsProps {
  review: ResumeReviewResponse;
}

const CategoryItem = ({ category, index }: { category: ReviewCategory; index: number }) => {
  const [isOpen, setIsOpen] = useState(index === 0);

  return (
    <div className={`bg-white border border-slate-200 rounded-2xl overflow-hidden transition-all duration-300 ${!isOpen ? 'opacity-90 hover:opacity-100' : 'shadow-md shadow-slate-200/50'}`}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full flex items-center justify-between p-5 text-left transition-colors ${isOpen ? 'bg-orange-50/50 border-b border-orange-100' : 'hover:bg-slate-50'}`}
      >
        <div className="flex items-center gap-4">
          <span className={`font-black text-lg ${isOpen ? 'text-orange-600' : 'text-slate-300'}`}>
            {(index + 1).toString().padStart(2, '0')}
          </span>
          <h3 className={`font-bold transition-colors ${isOpen ? 'text-slate-900' : 'text-slate-600'}`}>
            {category.title}
          </h3>
        </div>
        {isOpen ? (
          <ChevronUp className="w-5 h-5 text-orange-600" />
        ) : (
          <ChevronDown className="w-5 h-5 text-slate-400" />
        )}
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="p-6 space-y-6">
              <div className="flex gap-4 p-4 bg-slate-50 rounded-xl border border-slate-100">
                <AlertCircle className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                <p className="text-sm text-slate-600 leading-relaxed italic">
                  Analysis indicates room for improvement here. Use the <span className="font-bold text-slate-900">XYZ formula</span> to accentuate your specific impact.
                </p>
              </div>

              <div className="space-y-5">
                {category.suggestions.map((suggestion, idx) => (
                  <div key={idx} className="space-y-3">
                    {suggestion.originalSentence && (
                      <div className="flex gap-3 text-sm">
                        <Minus className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                        <p className="line-through text-slate-400 italic font-medium leading-relaxed">
                          "{suggestion.originalSentence}"
                        </p>
                      </div>
                    )}
                    <div className="flex gap-3 text-sm">
                      <Plus className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                      <div className="space-y-2">
                        <p className="text-slate-800 font-semibold leading-relaxed">
                          {suggestion.suggestedChange}
                        </p>
                        <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-orange-100 text-orange-700 rounded text-[11px] font-bold uppercase tracking-wider">
                          Value Proof Added
                        </div>
                        <p className="text-xs text-slate-500 border-l-2 border-slate-200 pl-3 py-0.5 italic">
                          <span className="font-bold text-slate-600 not-italic uppercase tracking-tighter mr-1">Rationale:</span> 
                          {suggestion.reason}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const ReviewResults: React.FC<ReviewResultsProps> = ({ review }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
      {/* Sidebar: Overall Score & Context */}
      <aside className="md:col-span-4 space-y-6">
        <section className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col items-center justify-center text-center">
          <div className="relative flex items-center justify-center mb-6">
            <svg className="w-32 h-32 transform -rotate-90">
              <circle
                cx="64"
                cy="64"
                r="58"
                stroke="currentColor"
                strokeWidth="12"
                fill="transparent"
                className="text-slate-100"
              />
              <motion.circle
                cx="64"
                cy="64"
                r="58"
                stroke="currentColor"
                strokeWidth="12"
                fill="transparent"
                strokeDasharray="364.4"
                initial={{ strokeDashoffset: 364.4 }}
                animate={{ strokeDashoffset: 364.4 - (364.4 * review.overallScore) / 100 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="text-orange-500"
                strokeLinecap="round"
              />
            </svg>
            <span className="absolute text-4xl font-black text-slate-800">{review.overallScore}%</span>
          </div>
          <h2 className="text-xl font-bold text-slate-900">Overall Score</h2>
          <p className="text-slate-500 text-sm mt-3 leading-relaxed">
            {review.generalFeedback}
          </p>
        </section>

        <section className="bg-slate-800 p-6 rounded-3xl text-white shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">Analysis Logs</h3>
            <div className="flex gap-1">
              <div className="w-2 h-2 rounded-full bg-red-400 opacity-50"></div>
              <div className="w-2 h-2 rounded-full bg-yellow-400 opacity-50"></div>
              <div className="w-2 h-2 rounded-full bg-green-400 opacity-50"></div>
            </div>
          </div>
          <div className="space-y-3 font-mono text-[11px]">
            <div className="flex items-center gap-2 text-green-400">
              <span className="opacity-50">#</span>
              <span>ENGINEERING_LEAD_REVIEW_MODE: ACTIVE</span>
            </div>
            <div className="flex items-center gap-2 text-slate-300">
              <span className="opacity-50">#</span>
              <span>RECRUITER_BIAS_EMULATION: ENABLED</span>
            </div>
            <div className="flex items-center gap-2 text-slate-100 pt-2">
              <Plus className="w-3 h-3 text-green-400" />
              <span>XYZ_FORMULA_PARSER: COMPLETE</span>
            </div>
          </div>
        </section>
      </aside>

      {/* Main Content: Actionable Feedback */}
      <section className="md:col-span-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 px-2">
          <div>
            <h2 className="text-2xl font-black text-slate-800 tracking-tight">Actionable Feedback</h2>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">
              {Object.keys(review.categories).length} Core Categories Analysed
            </p>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-orange-50 text-orange-700 rounded-full text-[11px] font-bold border border-orange-100 uppercase tracking-tighter">
            <Search className="w-3 h-3" />
            Live Suggestions
          </div>
        </div>

        <div className="space-y-4">
          <CategoryItem index={0} category={review.categories.objective} />
          <CategoryItem index={1} category={review.categories.jobMatch} />
          <CategoryItem index={2} category={review.categories.sideProjects} />
          <CategoryItem index={3} category={review.categories.formatting} />
          <CategoryItem index={4} category={review.categories.language} />
        </div>

        <div className="p-8 bg-slate-900 rounded-3xl text-center text-white relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/20 blur-3xl -mr-16 -mt-16 group-hover:bg-orange-500/30 transition-colors"></div>
          <p className="text-slate-300 text-sm leading-relaxed max-w-md mx-auto italic font-medium relative z-10">
            "Your resume is your product pitch. The goal is to make the reader stop scrolling and start thinking about where you fit in their team."
          </p>
        </div>
      </section>
    </div>
  );
};

