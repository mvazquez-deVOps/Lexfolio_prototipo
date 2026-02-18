import React, { useState, useEffect, useRef } from 'react';
import { LegalTemplate, ChatMessage } from '../types';
import { chatWithWizard, generateTemplateFromWizardContext, LEGAL_LOADING_MESSAGES } from '../services/geminiService';

interface LegalWizardProps {
  onComplete: (template: LegalTemplate) => void;
  onCancel: () => void;
}

const LegalWizard: React.FC<LegalWizardProps> = ({ onComplete, onCancel }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'wiz-init',
      role: 'model',
      text: 'Bienvenido a LexFolio. Soy tu Consultor Legal Senior. He actualizado mi biblioteca con contratos civiles y mercantiles (Promesas, Arrendamientos, Comodatos, Juicios Ejecutivos, etc.). ¿Qué documento necesitas redactar hoy? Cuéntame los detalles (partes, montos, fechas) y yo me encargo de la estructura.',
      timestamp: Date.now()
    }
  ]);
  const [input, setInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStep, setGenerationStep] = useState("Iniciando...");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isThinking]);

  useEffect(() => {
      let interval: any;
      if (isGenerating) {
          let i = Math.floor(Math.random() * LEGAL_LOADING_MESSAGES.length);
          setGenerationStep(LEGAL_LOADING_MESSAGES[i]);
          
          interval = setInterval(() => {
              i = (i + 1) % LEGAL_LOADING_MESSAGES.length;
              setGenerationStep(LEGAL_LOADING_MESSAGES[i]);
          }, 2000);
      }
      return () => clearInterval(interval);
  }, [isGenerating]);

  const handleSend = async () => {
    if (!input.trim() || isThinking || isGenerating) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsThinking(true);

    const replyText = await chatWithWizard([...messages, userMsg], userMsg.text);

    const botMsg: ChatMessage = {
      id: (Date.now() + 1).toString(),
      role: 'model',
      text: replyText,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, botMsg]);
    setIsThinking(false);
  };

  const handleGenerateNow = async () => {
    setIsGenerating(true);
    try {
      const template = await generateTemplateFromWizardContext(messages);
      onComplete(template);
    } catch (e) {
      console.error(e);
      alert("Hubo un problema generando el documento final. Intenta agregar más detalles.");
      setIsGenerating(false);
    }
  };

  return (
    <div className="h-screen w-screen bg-slate-50 flex flex-col relative overflow-hidden text-slate-900">
      {/* Background Flair */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-b from-blue-50 to-transparent opacity-50 pointer-events-none"></div>
      
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between z-10 shadow-sm">
        <div className="flex items-center gap-3">
           <div className="w-10 h-10 bg-navy-900 rounded-full flex items-center justify-center text-gold-400 text-xl shadow-lg">
             ⚖️
           </div>
           <div>
             <h1 className="font-serif text-xl text-navy-900 font-bold">Asistente Consultor</h1>
             <p className="text-xs text-gray-500 uppercase tracking-wider">Entrevista Preliminar Inteligente</p>
           </div>
        </div>
        <button 
          onClick={onCancel}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-100 hover:text-navy-900 transition-colors text-sm font-medium"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
          Menú Principal
        </button>
      </header>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-6 flex justify-center">
        <div className="w-full max-w-3xl space-y-6">
           {messages.map(msg => (
             <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
               <div className={`max-w-[80%] p-5 rounded-2xl shadow-sm text-base leading-relaxed ${
                 msg.role === 'user' 
                  ? 'bg-navy-900 text-white rounded-br-none' 
                  : 'bg-white border border-gray-100 text-gray-800 rounded-bl-none'
               }`}>
                 {msg.text}
               </div>
             </div>
           ))}
           
           {isThinking && (
             <div className="flex justify-start">
               <div className="bg-white border border-gray-100 p-4 rounded-2xl rounded-bl-none shadow-sm flex items-center gap-2">
                 <span className="w-2 h-2 bg-gold-500 rounded-full animate-bounce"></span>
                 <span className="w-2 h-2 bg-gold-500 rounded-full animate-bounce delay-100"></span>
                 <span className="w-2 h-2 bg-gold-500 rounded-full animate-bounce delay-200"></span>
                 <span className="text-xs text-gray-400 ml-2">Analizando...</span>
               </div>
             </div>
           )}
           <div ref={scrollRef}></div>
        </div>
      </div>

      {/* Controls */}
      <div className="bg-white border-t border-gray-200 p-6 z-10 shadow-lg">
        <div className="max-w-3xl mx-auto">
           
           {/* Action Bar */}
           <div className="flex gap-4 items-end">
              <div className="flex-1 relative">
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSend();
                    }
                  }}
                  disabled={isGenerating}
                  placeholder="Escribe tu respuesta..."
                  className="w-full bg-gray-50 border border-gray-300 rounded-lg p-4 focus:ring-2 focus:ring-navy-900 focus:border-transparent resize-none shadow-inner text-slate-800"
                  rows={2}
                />
              </div>
              
              <div className="flex flex-col gap-2">
                <button
                  onClick={handleSend}
                  disabled={!input.trim() || isThinking || isGenerating}
                  className="px-6 py-3 bg-navy-900 text-white font-medium rounded-lg hover:bg-navy-800 transition-all disabled:opacity-50 shadow-md flex items-center justify-center gap-2"
                >
                  <span>Responder</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                </button>
                
                <button
                  onClick={handleGenerateNow}
                  disabled={messages.length < 3 || isGenerating}
                  className={`px-6 py-2 text-xs font-bold uppercase tracking-wider rounded-lg border transition-all flex items-center justify-center gap-2 min-w-[200px] ${
                    isGenerating 
                      ? 'bg-gold-50 text-gold-700 border-gold-200 cursor-wait' 
                      : 'bg-white text-gold-600 border-gold-400 hover:bg-gold-50'
                  }`}
                >
                  {isGenerating ? (
                    <div className="flex flex-col items-center gap-1 py-1">
                      <div className="flex items-center gap-2">
                         <svg className="animate-spin h-4 w-4 text-gold-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                         <span>Procesando...</span>
                      </div>
                      <span className="text-[10px] opacity-75">{generationStep}</span>
                    </div>
                  ) : (
                    <>
                      <span className="text-lg">✨</span>
                      Crear Documento Ahora
                    </>
                  )}
                </button>
              </div>
           </div>
           <p className="text-center text-gray-400 text-xs mt-3">
             LexFolio utilizará la conversación para estructurar tu documento automáticamente.
           </p>
        </div>
      </div>
    </div>
  );
};

export default LegalWizard;