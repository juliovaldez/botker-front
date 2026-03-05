import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant: 'nuevo' | 'analisis' | 'incompleto' | 'listo' | 'viable' | 'conObservaciones' | 'noViable' | 'pendiente' | 'validado' | 'error';
}

export function Badge({ children, variant }: BadgeProps) {
  const variants = {
    nuevo: 'bg-blue-100 text-blue-800 border-blue-200',
    analisis: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    incompleto: 'bg-orange-100 text-orange-800 border-orange-200',
    listo: 'bg-green-100 text-green-800 border-green-200',
    viable: 'bg-green-100 text-green-800 border-green-200',
    conObservaciones: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    noViable: 'bg-red-100 text-red-800 border-red-200',
    pendiente: 'bg-gray-100 text-gray-800 border-gray-200',
    validado: 'bg-green-100 text-green-800 border-green-200',
    error: 'bg-red-100 text-red-800 border-red-200'
  };
  
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${variants[variant]}`}>
      {children}
    </span>
  );
}
