
import React from 'react';
import { LegalTemplate } from '../types';
import { FileText, Clock, AlertTriangle } from 'lucide-react';

interface SessionListProps {
  documents: LegalTemplate[];
  onSelectDocument: (template: LegalTemplate) => void;
  onBack: () => void;
}

const SessionList: React.FC<SessionListProps> = ({ documents, onSelectDocument, onBack }) => {
  return (
    <div className="min-h-screen w-full bg-slate-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-8 py-6 flex justify-between items-center sticky top-0 z-20">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="text-navy-900 hover:bg-gray-100 p-2 rounded-full transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
          </button>
          <div>
              <h1 className="font-serif text-2xl text-navy-900 font-bold">Mis Documentos de Sesión</h1>
              <p className="text-xs text-gray-500">Archivos activos en la memoria temporal</p>
          </div>
        </div>
        <div className="text-amber-600 bg-amber-50 px-4 py-2 rounded text-xs font-medium flex items-center gap-2">
             <AlertTriangle size={14} /> Se borrarán al cerrar la pestaña
        </div>
      </header>

      <div className="flex-1 p-8 max-w-5xl mx-auto w-full">
        {documents.length === 0 ? (
           <div className="flex flex-col items-center justify-center h-64 text-gray-400 border-2 border-dashed border-gray-200 rounded-xl">
               <FileText size={48} className="mb-4 opacity-20" />
               <p className="text-lg font-serif text-gray-500">No hay documentos activos</p>
               <p className="text-sm mt-2">Utiliza el Asistente o el Repositorio para crear uno.</p>
               <button onClick={onBack} className="mt-6 px-6 py-2 bg-navy-900 text-white rounded text-sm">Volver al Inicio</button>
           </div>
        ) : (
           <div className="grid gap-4">
               {documents.map((doc, idx) => (
                   <div 
                      key={idx} 
                      onClick={() => onSelectDocument(doc)}
                      className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg hover:border-gold-300 cursor-pointer transition-all group flex items-center justify-between"
                   >
                       <div className="flex items-start gap-4">
                           <div className="w-10 h-10 rounded bg-blue-50 flex items-center justify-center text-blue-600 group-hover:bg-navy-900 group-hover:text-white transition-colors">
                               <FileText size={20} />
                           </div>
                           <div>
                               <h3 className="font-bold text-navy-900 group-hover:text-gold-600 transition-colors">{doc.title}</h3>
                               <p className="text-xs text-gray-500 mt-1 line-clamp-1">{doc.description}</p>
                               <span className="inline-block mt-2 text-[10px] uppercase tracking-wider bg-gray-100 text-gray-600 px-2 py-0.5 rounded">
                                   {doc.category}
                               </span>
                           </div>
                       </div>
                       <div className="text-gray-400 group-hover:text-navy-900">
                           <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                       </div>
                   </div>
               ))}
           </div>
        )}
      </div>
    </div>
  );
};

export default SessionList;