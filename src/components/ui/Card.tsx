import type { CSSProperties, ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}

export function Card({ children, className = '', style }: CardProps) {
  return (
    <div
      className={`glass rounded-2xl shadow-card transition-colors duration-300 hover:border-white/[0.14] ${className}`}
      style={style}
    >
      {children}
    </div>
  );
}
