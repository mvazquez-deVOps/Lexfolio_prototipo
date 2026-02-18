import React, { useState, useEffect } from 'react';
import { COMMAND_PROMPTS } from '../../data/constants';
import { AIContextState, RightPanelMode, EditorCommand } from '../../types';
import { PenTool, Globe, ShieldAlert, Gavel, Calculator, BookOpen, Wand2, Search, Sparkles, FileText, PenLine, Check, Download, ArrowRightLeft, FileDown, Eye, FilePen, RotateCcw, Loader2, ArrowRight } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { editWithAI, performLegalResearch } from '../../services/geminiService';
import LexEditor from '../Editor/LexEditor';

interface StudioPanelProps {
  context: string;
  aiContext: AIContextState;
  editorContent: string;
  setEditorContent: React.Dispatch<React.SetStateAction<string>>;
  activeMode: RightPanelMode;
  setActiveMode: (mode: RightPanelMode) => void;
  draftContext?: string; 
  addSource: (name: string, content: string, type: any, source: string, url?: string) => void;
  appendToEditor: (text: string) => void;
  addNote: (text: string) => void;
}

interface EditorTemplate {
    id: string;
    name: string;
    icon: React.ReactNode;
    description: string;
    initialContent: string;
}

const EDITOR_TEMPLATES: EditorTemplate[] = [
    {
        id: 'blank',
        name: 'Hoja en Blanco',
        icon: <FileText size={24} />,
        description: 'Editor libre sin formato preestablecido.',
        initialContent: '<p></p>'
    },
    {
        id: 'opinion',
        name: 'Opinión Legal',
        icon: <Gavel size={24} />,
        description: 'Estructura para dictamen jurídico formal.',
        initialContent: '<h1>Opinión Legal</h1><p><strong>ASUNTO:</strong> [Descripción]</p><p><strong>FECHA:</strong> [Fecha]</p><h2>1. Planteamiento del Problema</h2><p></p><h2>2. Análisis Jurídico</h2><p></p><h2>3. Conclusiones</h2><p></p>'
    },
    {
        id: 'lawsuit',
        name: 'Escrito de Demanda',
        icon: <PenLine size={24} />,
        description: 'Formato procesal para inicio de juicio.',
        initialContent: '<p><strong>C. JUEZ [MATERIA] EN TURNO</strong></p><p><strong>PRESENTE</strong></p><p>[NOMBRE DEL ACTOR], promoviendo por mi propio derecho...</p><h3>PRESTACIONES</h3><p></p><h3>HECHOS</h3><p></p><h3>DERECHO</h3><p></p><h3>PUNTOS PETITORIOS</h3><p></p>'
    },
    {
        id: 'contract',
        name: 'Revisión de Contrato',
        icon: <ShieldAlert size={24} />,
        description: 'Análisis de cláusulas y riesgos.',
        initialContent: '<h1>Análisis de Contrato</h1><h2>Partes Intervinientes</h2><p></p><h2>Objeto del Contrato</h2><p></p><h2>Análisis de Cláusulas de Riesgo</h2><p></p><h2>Recomendaciones</h2><p></p>'
    }
];

const StudioPanel: React.FC<StudioPanelProps> = ({ 
    context, 
    aiContext, 
    editorContent, 
    setEditorContent,
    activeMode,
    setActiveMode,
    draftContext,
    addSource,
    appendToEditor,
    addNote
}) => {
  
  const [editorAiPrompt, setEditorAiPrompt] = useState('');
  const [editorAiLoading, setEditorAiLoading] = useState(false);
  const [activeTemplate, setActiveTemplate] = useState<string | null>(null);
  const [editorInstance, setEditorInstance] = useState<any>(null);
  
  const [browserUrl, setBrowserUrl] = useState('https://diputados.gob.mx/buscador');
  const [searchQuery, setSearchQuery] = useState('');
  const [isBrowsing, setIsBrowsing] = useState(false);
  const [browserContent, setBrowserContent] = useState<string | null>(null);
  const [incorporationSuccess, setIncorporationSuccess] = useState(false);

  useEffect(() => {
      if (draftContext && activeMode === RightPanelMode.EDITOR) {
          if (!editorContent || editorContent === '<p></p>') {
              setEditorContent(`<h1>Borrador Generado</h1><p>${draftContext.replace(/\n/g, '<br>')}</p>`);
              setActiveTemplate('draft');
          } else {
               const newContent = `${editorContent}<hr/><h3>Contexto Agregado</h3><p>${draftContext.replace(/\n/g, '<br>')}</p>`;
               setEditorContent(newContent);
          }
      }
  }, [draftContext, activeMode]);

  const handleEditorSubmit = async () => {
      if (!editorAiPrompt.trim()) return;
      setEditorAiLoading(true);
      const currentHTML = editorInstance ? editorInstance.getHTML() : editorContent;
      const newContent = await editWithAI(currentHTML, editorAiPrompt, context, aiContext);
      setEditorContent(newContent);
      setEditorAiPrompt('');
      setEditorAiLoading(false);
  };

  const triggerCommand = (cmd: EditorCommand) => {
      let prompt = '';
      switch(cmd) {
          case EditorCommand.RISKS: prompt = COMMAND_PROMPTS.RISKS; break;
          case EditorCommand.OPINION: prompt = COMMAND_PROMPTS.OPINION; break;
          case EditorCommand.BUDGET: prompt = COMMAND_PROMPTS.BUDGET; break;
          case EditorCommand.JURISPRUDENCE: prompt = COMMAND_PROMPTS.JURISPRUDENCE; break;
      }
      handleDirectSubmit(prompt);
  };

  const handleDirectSubmit = async (prompt: string) => {
      setEditorAiLoading(true);
      const currentHTML = editorInstance ? editorInstance.getHTML() : editorContent;
      const newContent = await editWithAI(currentHTML, prompt, context, aiContext);
      setEditorContent(newContent);
      setEditorAiLoading(false);
  };

  const handleSelectTemplate = (template: EditorTemplate) => {
      setActiveTemplate(template.id);
      setEditorContent(template.initialContent);
  };

  const handleSearch = async () => {
      if (!searchQuery.trim()) return;
      setIsBrowsing(true);
      setBrowserContent(null);
      setIncorporationSuccess(false);
      const result = await performLegalResearch(searchQuery, aiContext);
      setBrowserContent(result);
      setIsBrowsing(false);
  };

  const handleIncorporate = () => {
      if (!browserContent) return;
      addSource(`Investigación: ${searchQuery}`, browserContent, 'url', "Navegador Interno", browserUrl);
      setIncorporationSuccess(true);
  };

  const handleAppendBrowserToEditor = () => {
      if(!browserContent) return;
      const htmlToInsert = `<blockquote><strong>Fuente Web (${searchQuery}):</strong><br>${browserContent}</blockquote><p></p>`;
      if (editorInstance) {
          editorInstance.chain().focus().insertContent(htmlToInsert).run();
      }
      setActiveMode(RightPanelMode.EDITOR);
  };

  return (
    <div className="h-full flex flex-col bg-slate-50 border-l border-gray-200">
        
        {/* TAB SWITCHER */}
        <div className="flex border-b border-gray-200 bg-white">
            <button onClick={() => setActiveMode(RightPanelMode.EDITOR)} className={`flex-1 py-3 flex items-center justify-center gap-2 text-xs font-bold relative transition-colors ${activeMode === RightPanelMode.EDITOR ? 'text-navy-900 bg-slate-50' : 'text-gray-400 hover:text-gray-600'}`}>
                <PenTool size={14}/> Generador Jurídico
                {activeMode === RightPanelMode.EDITOR && <div className="absolute top-0 left-0 right-0 h-0.5 bg-navy-900"></div>}
            </button>
            <button onClick={() => setActiveMode(RightPanelMode.BROWSER)} className={`flex-1 py-3 flex items-center justify-center gap-2 text-xs font-bold relative transition-colors ${activeMode === RightPanelMode.BROWSER ? 'text-blue-600 bg-slate-50' : 'text-gray-400 hover:text-gray-600'}`}>
                <Globe size={14}/> Navegador Interno
                {activeMode === RightPanelMode.BROWSER && <div className="absolute top-0 left-0 right-0 h-0.5 bg-blue-600"></div>}
            </button>
        </div>

        {/* --- EDITOR MODE --- */}
        {activeMode === RightPanelMode.EDITOR && (
            <div className="flex-1 flex flex-col relative overflow-hidden">
                
                {/* START SCREEN (If no content) */}
                {(!editorContent || editorContent === '<p></p>') && !activeTemplate ? (
                    <div className="absolute inset-0 z-20 bg-slate-50 p-6 flex flex-col animate-fade-in-up items-center justify-center">
                        <h2 className="text-lg font-serif text-navy-900 mb-6 flex items-center gap-2">
                            <Sparkles className="text-gold-500"/> Iniciar Documento
                        </h2>
                        <div className="grid grid-cols-2 gap-4 overflow-y-auto w-full max-w-sm">
                            {EDITOR_TEMPLATES.map(t => (
                                <button key={t.id} onClick={() => handleSelectTemplate(t)} className="flex flex-col items-center text-center p-6 bg-white border border-gray-200 rounded-xl hover:border-gold-300 hover:shadow-lg transition-all group">
                                    <div className="text-gray-400 mb-3 group-hover:text-gold-600 transition-colors">{t.icon}</div>
                                    <div className="font-bold text-sm text-navy-800 mb-1">{t.name}</div>
                                    <div className="text-[10px] text-gray-500">{t.description}</div>
                                </button>
                            ))}
                        </div>
                    </div>
                ) : (
                    /* ACTIVE EDITOR INTERFACE */
                    <>
                        {/* Command Bar */}
                        <div className="bg-white p-2 border-b border-gray-200 flex gap-2 overflow-x-auto shadow-sm z-10">
                             <button onClick={() => triggerCommand(EditorCommand.RISKS)} disabled={editorAiLoading} className="flex items-center gap-1 px-3 py-1 bg-red-50 text-red-600 border border-red-100 rounded text-[10px] whitespace-nowrap hover:bg-red-100 transition-colors font-medium">
                                <ShieldAlert size={12}/> /Riesgos
                             </button>
                             <button onClick={() => triggerCommand(EditorCommand.OPINION)} disabled={editorAiLoading} className="flex items-center gap-1 px-3 py-1 bg-orange-50 text-orange-600 border border-orange-100 rounded text-[10px] whitespace-nowrap hover:bg-orange-100 transition-colors font-medium">
                                <Gavel size={12}/> /Dictamen
                             </button>
                             <button onClick={() => triggerCommand(EditorCommand.BUDGET)} disabled={editorAiLoading} className="flex items-center gap-1 px-3 py-1 bg-green-50 text-green-600 border border-green-100 rounded text-[10px] whitespace-nowrap hover:bg-green-100 transition-colors font-medium">
                                <Calculator size={12}/> /Presupuesto
                             </button>
                             <div className="flex-1"></div>
                             <button onClick={() => {setEditorContent('<p></p>'); setActiveTemplate(null);}} className="text-gray-400 hover:text-navy-900 px-2" title="Cerrar Documento"><RotateCcw size={12}/></button>
                        </div>
                        
                        {/* TipTap Editor Container */}
                        <div className="flex-1 relative bg-gray-100 overflow-hidden">
                             <LexEditor 
                                initialContent={editorContent} 
                                onUpdate={(html) => {}} 
                                onEditorReady={(editor) => setEditorInstance(editor)}
                             />
                             
                             {/* Loading Overlay */}
                             {editorAiLoading && (
                                 <div className="absolute inset-0 bg-white/50 backdrop-blur-sm z-50 flex items-center justify-center">
                                     <div className="bg-white border border-gray-200 rounded-lg p-4 flex items-center gap-3 shadow-xl">
                                         <Loader2 size={20} className="animate-spin text-gold-500"/>
                                         <span className="text-sm text-gray-700">Redactando con IA...</span>
                                     </div>
                                 </div>
                             )}
                        </div>

                        {/* AI Input Bar */}
                        <div className="p-3 bg-white border-t border-gray-200 flex gap-2 items-center shadow-lg z-20">
                            <div className="flex-1 flex items-center bg-gray-50 border border-gray-200 rounded-lg px-3 py-1 focus-within:border-navy-500/50 focus-within:ring-2 focus-within:ring-navy-50 transition-colors">
                                <Wand2 size={14} className="text-gold-600 mr-2"/>
                                <input 
                                    value={editorAiPrompt} 
                                    onChange={(e) => setEditorAiPrompt(e.target.value)} 
                                    onKeyDown={(e) => e.key === 'Enter' && handleEditorSubmit()}
                                    placeholder="Instrucción para editar o generar..." 
                                    className="flex-1 bg-transparent text-xs text-navy-900 py-2 outline-none placeholder-gray-400"
                                />
                            </div>
                            <button onClick={handleEditorSubmit} disabled={editorAiLoading} className="p-2 bg-navy-900 text-white rounded-lg hover:bg-navy-800 transition-colors shadow-sm">
                                <ArrowRight size={16}/>
                            </button>
                        </div>
                    </>
                )}
            </div>
        )}

        {/* --- BROWSER MODE --- */}
        {activeMode === RightPanelMode.BROWSER && (
            <div className="flex-1 flex flex-col bg-slate-50">
                {/* Search Bar */}
                <div className="p-3 bg-white border-b border-gray-200 flex gap-2 shadow-sm">
                    <div className="flex-1 flex items-center bg-gray-50 border border-gray-200 rounded-lg px-3 py-1">
                        <Globe size={14} className="text-gray-400 mr-2"/>
                        <input 
                            value={searchQuery} 
                            onChange={(e) => setSearchQuery(e.target.value)} 
                            onKeyDown={(e) => e.key === 'Enter' && handleSearch()} 
                            placeholder="Buscar leyes, tesis, doctrina..." 
                            className="flex-1 bg-transparent text-xs text-navy-900 py-2 outline-none placeholder-gray-400"
                        />
                    </div>
                    <button onClick={handleSearch} className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-500 transition-colors shadow-sm">
                        {isBrowsing ? <Loader2 size={14} className="animate-spin"/> : <Search size={14}/>}
                    </button>
                </div>

                {/* Browser Content */}
                <div className="flex-1 overflow-y-auto p-6 relative">
                    {browserContent ? (
                        <div className="bg-white text-slate-800 p-6 rounded shadow-xl animate-fade-in-up min-h-full border border-gray-100">
                            <div className="flex justify-between items-start mb-4 pb-4 border-b border-gray-100">
                                <div>
                                    <h3 className="font-serif font-bold text-blue-900 text-lg">Resultados de Investigación</h3>
                                    <p className="text-xs text-gray-500">{browserUrl}</p>
                                </div>
                                <div className="flex gap-2">
                                     <button 
                                        onClick={handleIncorporate} 
                                        disabled={incorporationSuccess}
                                        className={`text-xs px-3 py-1.5 rounded flex items-center gap-1 font-bold transition-colors ${incorporationSuccess ? 'bg-green-100 text-green-800' : 'bg-navy-900 text-white hover:bg-navy-800'}`}
                                     >
                                         {incorporationSuccess ? <Check size={12}/> : <Download size={12}/>} {incorporationSuccess ? 'Agregado' : 'Fuente'}
                                     </button>
                                     <button 
                                        onClick={handleAppendBrowserToEditor}
                                        className="text-xs bg-gray-100 text-gray-700 px-3 py-1.5 rounded flex items-center gap-1 font-bold hover:bg-gray-200 border border-gray-200"
                                     >
                                         <ArrowRightLeft size={12}/> Editor
                                     </button>
                                </div>
                            </div>
                            <div className="prose prose-sm max-w-none font-serif text-slate-800">
                                <ReactMarkdown>{browserContent}</ReactMarkdown>
                            </div>
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center h-full text-gray-400 opacity-60">
                            <Globe size={48} className="mb-4 opacity-30"/>
                            <p className="text-sm font-medium">Navegador Jurídico Interno</p>
                            <p className="text-xs">Ingresa una búsqueda para consultar fuentes.</p>
                        </div>
                    )}
                </div>
            </div>
        )}
    </div>
  );
};

export default StudioPanel;