
import React, { useEffect, useState } from 'react';
import { LegalTemplate } from '../types';
import { generateTemplateFromPrompt, LEGAL_LOADING_MESSAGES } from '../services/geminiService';

interface InterviewProps {
  initialPrompt: string;
  onComplete: (template: LegalTemplate) => void;
  onCancel: () => void;
}

const Interview: React.FC<InterviewProps> = ({ initialPrompt, onComplete, onCancel }) => {
  const [statusText, setStatusText] = useState("Analizando solicitud...");
  
  useEffect(() => {
    // Fun loading text cycler
    let interval: any;
    let i = Math.floor(Math.random() * LEGAL_LOADING_MESSAGES.length);
    setStatusText(LEGAL_LOADING_MESSAGES[i]);
    
    interval = setInterval(() => {
        i = (i + 1) % LEGAL_LOADING_MESSAGES.length;
        setStatusText(LEGAL_LOADING_MESSAGES[i]);
    }, 2000);

    const runInterview = async () => {
      try {
        // Real AI Call
        const template = await generateTemplateFromPrompt(initialPrompt);
        clearInterval(interval);
        onComplete(template);
      } catch (error) {
        console.error(error);
        alert("Hubo un error generando el documento. Por favor intenta de nuevo.");
        onCancel();
      }
    };

    runInterview();
    return () => clearInterval(interval);
  }, [initialPrompt, onComplete, onCancel]);

  return (
    <div className="h-screen w-screen bg-navy-950 flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
      
      <div className="z-10 max-w-md w-full p-8 bg-navy-900/50 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl text-center">
        <div className="mb-8 relative">
          <div className="w-20 h-20 mx-auto rounded-full bg-navy-800 flex items-center justify-center border border-gold-500/30 relative">
             <span className="text-3xl animate-pulse">⚖️</span>
             <div className="absolute inset-0 border-t-2 border-gold-500 rounded-full animate-spin"></div>
          </div>
        </div>

        <h2 className="text-2xl font-serif text-white mb-2">Arquitecto Legal IA</h2>
        <p className="text-gray-400 font-sans text-sm mb-6">Diseñando tu estrategia a la medida...</p>

        <div className="space-y-4 text-center">
          <div className="flex flex-col items-center gap-3 transition-opacity duration-500 opacity-100">
            <div className="w-2 h-2 rounded-full bg-gold-500 animate-ping"></div>
            <span className="text-gold-200 text-sm font-medium animate-pulse">{statusText}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Interview;
