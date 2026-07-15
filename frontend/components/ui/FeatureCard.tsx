import React from 'react';
import { LucideIcon } from 'lucide-react';
import Card from './Card';

interface FeatureCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  gradient?: string;
  className?: string;
}

export const FeatureCard: React.FC<FeatureCardProps> = ({
  title,
  description,
  icon: Icon,
  gradient = 'from-indigo-500/10 to-purple-500/10 text-indigo-400 border-indigo-500/20',
  className = '',
}) => {
  return (
    <Card 
      hoverEffect 
      className={`group flex flex-col items-start gap-4 overflow-hidden border border-zinc-800/60 bg-zinc-950/40 p-6 ${className}`}
    >
      {/* Decorative gradient light reflection */}
      <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-indigo-500/5 blur-3xl transition-opacity duration-300 group-hover:opacity-100" />
      
      {/* Icon Container */}
      <div className={`
        flex h-12 w-12 items-center justify-center rounded-lg border bg-gradient-to-br p-2.5
        transition-all duration-300 group-hover:scale-110 group-hover:shadow-[0_0_15px_rgba(99,102,241,0.2)]
        ${gradient}
      `}>
        <Icon className="h-6 w-6 stroke-[1.5]" />
      </div>

      {/* Text Elements */}
      <div className="space-y-2">
        <h3 className="text-lg font-semibold text-zinc-100 transition-colors duration-200 group-hover:text-white">
          {title}
        </h3>
        <p className="text-sm leading-relaxed text-zinc-400">
          {description}
        </p>
      </div>
    </Card>
  );
};

export default FeatureCard;
