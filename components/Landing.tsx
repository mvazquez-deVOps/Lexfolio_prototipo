
import React, { useState, useRef } from 'react';
import { AppView, LegalTemplate, Attachment } from '../types';
import { TEMPLATES } from '../data/templates';
import { AlertTriangle, UploadCloud } from 'lucide-react';
import * as mammoth from 'mammoth';

interface LandingProps {
  onChangeView: (view: AppView) => void;
  onSelectTemplate: (template: LegalTemplate) => void;
  onStartInterview: (initialPrompt: string) => void;
  onCreateBlank: () => void;
  onLoadFile: (title: string, content: string, attachment?: Attachment) => void;
}

const Landing: React.FC<LandingProps> = ({ onChangeView, onSelectTemplate, onStartInterview, onCreateBlank, onLoadFile }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const searchResults = searchQuery.length > 1 
    ? TEMPLATES.filter(t => 
        t.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        t.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // 1. DOCX Handling (Client-side conversion)
    if (file.name.toLowerCase().endsWith('.docx')) {
        const reader = new FileReader();
        reader.onload = async (event) => {
            try {
                const arrayBuffer = event.target?.result as ArrayBuffer;
                const result = await mammoth.convertToHtml({ arrayBuffer });
                // Pass converted HTML directly as content.
                onLoadFile(file.name, result.value); 
            } catch (err) {
                console.error("Error converting docx", err);
                alert("No se pudo leer el archivo Word. Asegúrate de que sea un .docx válido.");
            }
        };
        reader.readAsArrayBuffer(file);
        e.target.value = '';
        return;
    }

    // 2. Binary Handling (PDF, Images) - Send to AI for processing
    // Explicitly check for supported types to avoid sending unsupported MIME types to Gemini
    const isSupportedBinary = 
        file.name.match(/\.(pdf|png|jpg|jpeg|webp|heic|heif)$/i) || 
        file.type === 'application/pdf' || 
        file.type.startsWith('image/');

    if (isSupportedBinary) {
        const reader = new FileReader();
        reader.onload = (event) => {
            const result = event.target?.result as string;
            const base64 = result.split(',')[1];
            
            // Force MIME type to standard ones if browser detection is vague
            let mimeType = file.type;
            if (file.name.toLowerCase().endsWith('.pdf')) mimeType = 'application/pdf';
            
            let type: 'image' | 'pdf' = 'pdf';
            if (mimeType.startsWith('image/')) type = 'image';

            const attachment: Attachment = {
                name: file.name,
                mimeType: mimeType,
                type: type,
                data: base64
            };
            // Pass empty content, the Workspace will use the attachment to generate content
            onLoadFile(file.name, "", attachment);
        };
        reader.readAsDataURL(file);
    } else {
        // 3. Text / Fallback Handling
        const reader = new FileReader();
        reader.onload = (event) => {
            onLoadFile(file.name, event.target?.result as string);
        };
        reader.readAsText(file);
    }
    e.target.value = '';
  };

  return (
    <div className="relative h-full w-full bg-slate-50 text-slate-900 overflow-hidden flex flex-col items-center justify-center">
      {/* Background Ambience */}
      <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob"></div>
      <div className="absolute top-[-10%] right-[-10%] w-[40vw] h-[40vw] bg-indigo-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-[40vw] h-[40vw] bg-amber-50 rounded-full mix-blend-multiply filter blur-3xl opacity-60 animate-blob animation-delay-4000"></div>

      {/* Warning Banner */}
      <div className="absolute top-0 w-full bg-amber-100 border-b border-amber-200 p-2 text-center text-amber-800 text-xs font-medium z-30 flex items-center justify-center gap-2">
         <AlertTriangle size={14} />
         <span>IMPORTANTE: LexFolio no guarda tus archivos en la nube. Respalda tus documentos descargándolos antes de cerrar la pestaña.</span>
      </div>

      <div className="z-10 text-center px-6 w-full max-w-5xl animate-fade-in-up flex flex-col items-center mt-12">
        <p className="text-gold-600 font-serif tracking-[0.2em] uppercase text-sm mb-4">Inteligencia Artificial Jurídica</p>
        <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-medium leading-tight mb-2 text-navy-900">
          LexFolio AI
        </h1>
        <div className="flex items-center gap-3 mb-12">
            <div className="h-px w-12 bg-navy-200"></div>
            <p className="text-navy-500 text-xs tracking-widest uppercase opacity-90 font-bold">
              POWERED BY DUARTE-AUPART ABOGADOS, S.C.
            </p>
            <div className="h-px w-12 bg-navy-200"></div>
        </div>
        
        {/* MAIN MENU GRID */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10 max-w-4xl mx-auto">
                    
            {/* 1. Wizard (Consultor) */}
            <div className="glass-dark rounded-xl p-6 flex flex-col items-center text-center hover:shadow-xl transition-all duration-300 border border-gold-200 bg-white relative group cursor-pointer transform hover:-translate-y-1" onClick={() => onChangeView(AppView.WIZARD)}>
                <div className="w-12 h-12 rounded-full bg-gold-50 flex items-center justify-center mb-4 text-gold-600 shadow-sm"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"></path></svg></div>
                <h3 className="font-serif text-lg mb-1 text-gold-700 font-bold">Asistente</h3>
                <p className="text-gray-500 text-xs mb-2">Consultor Inteligente</p>
                <p className="text-[10px] text-gray-400 leading-tight">Te entrevisto y redacto por ti.</p>
            </div>

            {/* 2. Quick Search / Repository Combined */}
            <div className="glass-dark rounded-xl p-6 flex flex-col items-center text-center hover:shadow-xl transition-all duration-300 border border-gray-100 bg-white transform hover:-translate-y-1">
                <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center mb-4 text-blue-600"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg></div>
                <h3 className="font-serif text-lg mb-2 text-navy-900">Repositorio</h3>
                <div className="w-full relative group mt-1">
                    <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Buscar formato..." className="w-full bg-slate-50 border border-gray-200 rounded px-3 py-2 text-xs focus:ring-1 focus:ring-gold-500 focus:outline-none transition-all text-navy-900"/>
                    {searchQuery.length > 1 && (
                        <div className="absolute w-full mt-2 bg-white rounded-lg shadow-2xl overflow-hidden z-50 text-left border border-gray-100 max-h-48 overflow-y-auto">
                            {searchResults.length > 0 ? searchResults.map(t => <button key={t.id} onClick={() => onSelectTemplate(t)} className="w-full px-4 py-2 hover:bg-gray-50 text-left text-xs font-bold block border-b border-gray-50 text-navy-800">{t.title}</button>) : <button onClick={() => onStartInterview(searchQuery)} className="w-full px-4 py-2 bg-blue-50 hover:bg-blue-100 text-left text-xs text-blue-800">Generar "{searchQuery}"</button>}
                        </div>
                    )}
                </div>
                <button onClick={() => onChangeView(AppView.LIBRARY)} className="mt-3 text-[10px] text-gray-400 underline hover:text-navy-800">Ver {TEMPLATES.length} Formatos</button>
            </div>

            {/* 3. My Documents (Session) */}
            <div className="glass-dark rounded-xl p-6 flex flex-col items-center text-center hover:shadow-xl transition-all duration-300 border border-gray-100 bg-white cursor-pointer transform hover:-translate-y-1" onClick={() => onChangeView(AppView.SESSIONS)}>
                <div className="w-12 h-12 rounded-full bg-emerald-50 flex items-center justify-center mb-4 text-emerald-600"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"></path></svg></div>
                <h3 className="font-serif text-lg mb-1 text-navy-900">Mis Documentos</h3>
                <p className="text-gray-500 text-xs mb-2">Sesión Actual</p>
                <p className="text-[10px] text-emerald-600 font-bold">Revisar y Editar</p>
            </div>
        </div>
        
        {/* Bottom Actions */}
        <div className="flex flex-wrap gap-4 justify-center w-full max-w-xl mx-auto">
            <button onClick={onCreateBlank} className="flex items-center gap-2 px-6 py-3 bg-white hover:bg-gray-50 border border-gray-200 rounded text-sm font-medium transition-all shadow-sm text-slate-700">
                <svg className="w-5 h-5 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                Nuevo Documento
            </button>
            
            {/* Hidden File Input */}
            <input type="file" ref={fileInputRef} accept=".pdf,.doc,.docx,.txt,.rtf" className="hidden" onChange={handleFileChange} />
            
            <button onClick={() => fileInputRef.current?.click()} className="flex items-center gap-2 px-6 py-3 bg-navy-900 hover:bg-navy-800 border border-navy-900 rounded text-sm font-medium transition-all shadow-lg text-white">
                <UploadCloud size={18} />
                Cargar Archivo
            </button>
        </div>
        <p className="mt-3 text-[10px] text-gray-400">Soporta: PDF, Word (.docx), Texto, Google Docs (descargados).</p>

      </div>
      <div className="absolute bottom-4 text-[10px] text-slate-400 font-sans tracking-wider z-20">
        &copy; 2025 LEXFOLIO SYSTEMS.
      </div>
    </div>
  );
};

export default Landing;
