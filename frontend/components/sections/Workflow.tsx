import React from 'react';
import { WORKFLOW_STEPS } from '@/constants';
import { ArrowRight } from 'lucide-react';
import Card from '../ui/Card';

export const Workflow = () => {
  return (
    <section id="workflow" className="relative py-24 bg-black border-t border-zinc-950 overflow-hidden">
      
      {/* Dynamic ambient orb overlay */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-indigo-900/5 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-20">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-purple-400 bg-purple-500/5 border border-purple-500/10 rounded-full px-3 py-1 inline-block">
            Scientific Pipeline
          </h2>
          <h3 className="text-3xl sm:text-4xl font-bold text-white tracking-tight leading-tight">
            How ResearchMind AI Simplifies Your Workflow
          </h3>
          <p className="text-base text-zinc-400 max-w-xl mx-auto">
            From ingestion to final draft output, our pipeline reduces literature review cycles from weeks to minutes.
          </p>
        </div>

        {/* Workflow Cards Loop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 relative">
          
          {/* Connector Line (Desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-4 right-4 h-0.5 bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-pink-500/10 -translate-y-[60px] z-0" />

          {WORKFLOW_STEPS.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div key={step.step} className="relative z-10 flex flex-col items-center">
                <Card 
                  hoverEffect 
                  className="flex flex-col items-center text-center p-6 bg-zinc-950/80 border-zinc-800/50 w-full h-full"
                >
                  {/* Step Number Badge */}
                  <span className="absolute top-3 left-3 text-[10px] font-bold text-zinc-600 bg-zinc-900 border border-zinc-850 px-2 py-0.5 rounded">
                    {step.step}
                  </span>

                  {/* Icon Container */}
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-zinc-900 border border-zinc-800 text-zinc-300 group-hover:text-indigo-400 mb-5 transition-all">
                    <Icon className="h-5 w-5 stroke-[1.5]" />
                  </div>

                  {/* Title & Description */}
                  <h4 className="text-base font-semibold text-white mb-2">
                    {step.title}
                  </h4>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    {step.description}
                  </p>
                </Card>

                {/* Arrow Connector (Desktop only, except last card) */}
                {idx < WORKFLOW_STEPS.length - 1 && (
                  <div className="hidden lg:flex absolute top-[40px] -right-3.5 h-7 w-7 items-center justify-center rounded-full bg-zinc-900 border border-zinc-850 text-zinc-500 shadow-md">
                    <ArrowRight className="h-3 w-3" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Workflow;
