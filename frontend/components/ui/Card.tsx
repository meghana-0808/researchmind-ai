import React, { HTMLAttributes, forwardRef } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  hoverEffect?: boolean;
  glow?: boolean;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className = '', hoverEffect = false, glow = false, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={`
          relative rounded-xl border border-zinc-800/80 bg-zinc-950/60 backdrop-blur-md p-6
          transition-all duration-300 ease-out
          ${hoverEffect ? 'hover:border-zinc-700/80 hover:bg-zinc-900/40 hover:shadow-2xl hover:shadow-indigo-500/5 hover:-translate-y-0.5' : ''}
          ${glow ? 'before:absolute before:inset-0 before:-z-10 before:rounded-xl before:bg-gradient-to-tr before:from-indigo-500/10 before:to-purple-500/10 before:blur-xl' : ''}
          ${className}
        `}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = 'Card';
export default Card;
