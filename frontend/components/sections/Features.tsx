import React from 'react';
import { FEATURES } from '@/constants';
import FeatureCard from '../ui/FeatureCard';

export const Features = () => {
  return (
    <section id="features" className="relative py-24 bg-black border-t border-zinc-950 overflow-hidden">
      {/* Decorative ambient gradients */}
      <div className="absolute right-0 top-1/3 h-96 w-96 rounded-full bg-purple-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute left-0 bottom-1/3 h-96 w-96 rounded-full bg-indigo-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-indigo-400 bg-indigo-500/5 border border-indigo-500/10 rounded-full px-3 py-1 inline-block">
            Comprehensive Workspace
          </h2>
          <h3 className="text-3xl sm:text-4xl font-bold text-white tracking-tight leading-tight">
            Designed for High-Impact Academic & Corporate Research
          </h3>
          <p className="text-base text-zinc-400 max-w-xl mx-auto">
            Eliminate fragmented tools. ResearchMind AI provides a unified platform to ingest, parse, compare, and draft syntheses securely.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feature) => (
            <FeatureCard
              key={feature.id}
              title={feature.title}
              description={feature.description}
              icon={feature.icon}
              gradient={feature.gradient}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
