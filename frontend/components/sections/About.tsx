import React from 'react';
import Card from '../ui/Card';
import { Target, Heart, Award } from 'lucide-react';

export const About = () => {
  const values = [
    {
      title: 'Trust & Groundedness',
      description: 'Every statement returned by our systems is explicitly grounded in paper coordinates, preventing AI hallucination.',
      icon: Target,
    },
    {
      title: 'Academic Innovation',
      description: 'We believe scientific exploration is the highest leverage activity of humanity. We exist to accelerate it.',
      icon: Heart,
    },
    {
      title: 'Open Science Standards',
      description: 'Built for compliance, privacy, and research integrity. We support clear citation tracking over black-box outputs.',
      icon: Award,
    },
  ];

  return (
    <section id="about" className="relative py-24 bg-black border-t border-zinc-950 overflow-hidden">
      
      {/* Visual background reflections */}
      <div className="absolute right-0 bottom-0 h-[400px] w-[400px] rounded-full bg-indigo-600/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Text & Pitch */}
          <div className="lg:col-span-6 space-y-6">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-pink-400 bg-pink-500/5 border border-pink-500/10 rounded-full px-3 py-1 inline-block">
              Our Vision
            </h2>
            <h3 className="text-3xl sm:text-4xl font-bold text-white tracking-tight leading-tight">
              Bridging the Gap Between Publications & Human Discoveries
            </h3>
            <p className="text-base text-zinc-400 leading-relaxed">
              ResearchMind AI was conceptualized by researchers who grew frustrated with spending hundreds of hours reading dense PDFs, manually building spreadsheet matrices, and tracking down bibliographic anomalies.
            </p>
            <p className="text-sm text-zinc-500 leading-relaxed">
              Our goal is to automate the mechanical tasks of information extraction—so that scientists, principal investigators, and graduate candidates can focus entirely on hypothesis formulation, experimental design, and building the future.
            </p>
            
            {/* Visual Stats Row */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-zinc-900">
              <div>
                <h4 className="text-2xl sm:text-3xl font-bold text-white">80%</h4>
                <p className="text-[10px] sm:text-xs text-zinc-500 uppercase tracking-wider mt-1">Review Time Saved</p>
              </div>
              <div>
                <h4 className="text-2xl sm:text-3xl font-bold text-white">100%</h4>
                <p className="text-[10px] sm:text-xs text-zinc-500 uppercase tracking-wider mt-1">Grounded Citations</p>
              </div>
              <div>
                <h4 className="text-2xl sm:text-3xl font-bold text-white">10x</h4>
                <p className="text-[10px] sm:text-xs text-zinc-500 uppercase tracking-wider mt-1">Synthesizing Speed</p>
              </div>
            </div>
          </div>

          {/* Cards Displaying Core Values */}
          <div className="lg:col-span-6 space-y-4">
            {values.map((val) => {
              const Icon = val.icon;
              return (
                <Card 
                  key={val.title}
                  hoverEffect 
                  className="flex gap-4 items-start bg-zinc-950/40 border-zinc-850 p-5"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-zinc-900 border border-zinc-800 text-indigo-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-base font-semibold text-white">
                      {val.title}
                    </h4>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      {val.description}
                    </p>
                  </div>
                </Card>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
