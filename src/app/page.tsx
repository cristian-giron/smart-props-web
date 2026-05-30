import React from 'react';

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-900 flex flex-col items-center justify-center p-6">
      {/* Contenedor Principal Estilo High-Tech */}
      <div className="max-w-2xl text-center space-y-6 border border-slate-200 rounded-2xl p-10 bg-slate-50/50 backdrop-blur-sm shadow-sm">
        <div className="inline-flex items-center gap-2 px-3 py-1 text-xs font-medium text-blue-600 bg-blue-50 rounded-full border border-blue-100">
          <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
          Fase 3: Inicialización Exitosa
        </div>
        
        <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          Smart Props <span className="text-blue-600">Web</span>
        </h1>
        
        <p className="text-base text-slate-600 max-w-md mx-auto">
          Estructura base inicializada correctamente con Next.js, TypeScript y Tailwind CSS. El servidor de desarrollo está activo.
        </p>

        <div className="pt-4 border-t border-slate-200 text-xs text-slate-400 font-mono">
          Ubicación actual: src/app/page.tsx
        </div>
      </div>
    </main>
  );
}