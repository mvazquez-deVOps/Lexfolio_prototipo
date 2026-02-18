
import React, { useState } from 'react';
import { TEMPLATES } from '../data/templates';
import { LegalTemplate, TemplateCategory } from '../types';

interface TemplateLibraryProps {
  onSelectTemplate: (template: LegalTemplate) => void;
  onBack: () => void;
}

const TemplateLibrary: React.FC<TemplateLibraryProps> = ({ onSelectTemplate, onBack }) => {
  const [filter, setFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', ...Object.values(TemplateCategory)];

  const filteredTemplates = TEMPLATES.filter(t => {
    const matchesCategory = filter === 'All' || t.category === filter;
    const matchesSearch = t.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          t.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-gray-50 to-gray-200 flex flex-col">
      {/* Header */}
      <header className="px-8 py-6 bg-white/80 backdrop-blur-md sticky top-0 z-20 border-b border-gray-200 space-y-4 md:space-y-0 md:flex md:justify-between md:items-center">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="text-navy-800 hover:text-gold-600 transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
          </button>
          <h1 className="font-serif text-2xl text-navy-900 font-bold">Repositorio Inteligente</h1>
        </div>
        
        <div className="flex flex-col md:flex-row gap-4 items-center">
          {/* Search Bar */}
          <div className="relative group w-full md:w-64">
             <input 
               type="text" 
               placeholder="Buscar plantilla..." 
               value={searchQuery}
               onChange={(e) => setSearchQuery(e.target.value)}
               className="w-full bg-gray-100 border border-gray-300 rounded-full px-4 py-1.5 text-sm focus:ring-1 focus:ring-gold-500 focus:outline-none transition-all pl-10"
             />
             <svg className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
          </div>

          <div className="flex gap-2 overflow-x-auto max-w-[100vw] pb-1 md:pb-0">
             {categories.map(cat => (
               <button
                 key={cat}
                 onClick={() => setFilter(cat)}
                 className={`px-4 py-1.5 rounded-full text-sm transition-all whitespace-nowrap ${
                   filter === cat 
                   ? 'bg-navy-900 text-white shadow-md' 
                   : 'bg-white text-gray-600 border border-gray-200 hover:border-navy-900'
                 }`}
               >
                 {cat}
               </button>
             ))}
          </div>
        </div>
      </header>

      {/* Grid */}
      <main className="flex-1 p-8 overflow-y-auto">
        {filteredTemplates.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-gray-400">
             <svg className="w-12 h-12 mb-2 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
             <p>No se encontraron plantillas con esos criterios.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {filteredTemplates.map((template) => (
              <div 
                key={template.id}
                onClick={() => onSelectTemplate(template)}
                className="group relative cursor-pointer rounded-xl bg-white border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden hover:-translate-y-1"
              >
                <div className="absolute top-0 left-0 w-1 h-full bg-gold-500 transform scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-bottom"></div>
                
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <span className={`px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-sm ${
                      template.category === TemplateCategory.CIVIL ? 'bg-blue-50 text-blue-800' :
                      template.category === TemplateCategory.PENAL ? 'bg-red-50 text-red-800' :
                      'bg-emerald-50 text-emerald-800'
                    }`}>
                      {template.category}
                    </span>
                    <svg className="w-5 h-5 text-gray-300 group-hover:text-gold-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                  </div>
                  
                  <h3 className="font-serif text-xl font-semibold text-navy-900 mb-3 group-hover:text-navy-800">
                    {template.title}
                  </h3>
                  <p className="text-gray-500 font-sans text-sm leading-relaxed line-clamp-3">
                    {template.description}
                  </p>
                </div>
                
                <div className="bg-gray-50 px-6 py-3 border-t border-gray-100 flex justify-between items-center">
                  <span className="text-xs text-gray-400 font-medium">LexFolio Template v2.0</span>
                  <span className="text-xs text-navy-900 font-bold opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-2 group-hover:translate-x-0">
                    CARGAR DOCUMENTO
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default TemplateLibrary;
