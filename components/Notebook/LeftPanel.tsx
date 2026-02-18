import React, { useRef } from 'react';
import { FileText, Plus, CheckSquare, Square, Trash2, Search, Settings, Briefcase, Book, Home } from 'lucide-react';
import { LegalFile, AIContextState, LegalRole, LegalMatter, LegalNote, RightPanelMode } from '../../types';
import { MEXICAN_LAWS_CATALOG } from '../../data/constants';

interface LeftPanelProps {
  files: LegalFile[];
  setFiles: React.Dispatch<React.SetStateAction<LegalFile[]>>;
  notes: LegalNote[];
  setNotes: React.Dispatch<React.SetStateAction<LegalNote[]>>;
  aiContext: AIContextState;
  setAiContext: React.Dispatch<React.SetStateAction<AIContextState>>;
  setRightPanelMode: (mode: RightPanelMode) => void;
  addSource: (name: string, content: string, type: any, source: string, url?: string) => void;
  onResearchToChat: (text: string) => void;
  onResearchToEditor: (text: string) => void;
  onResearchToDraft: (text: string) => void;
  onBack: () => void;
}

const LeftPanel: React.FC<LeftPanelProps> = ({ 
    files, setFiles, aiContext, setAiContext, addSource, onBack
}) => {
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const uploadedFile = e.target.files?.[0];
        if (!uploadedFile) return;
        
        const reader = new FileReader();
        reader.onload = (ev) => {
            const content = ev.target?.result as string;
            addSource(uploadedFile.name, content, 'pdf', 'Subido', '');
        };
        reader.readAsText(uploadedFile);
    };

    const toggleFileSelection = (id: string) => {
        setFiles(prev => prev.map(f => f.id === id ? { ...f, selected: !f.selected } : f));
    };

    const deleteFile = (id: string) => {
        setFiles(prev => prev.filter(f => f.id !== id));
    };

    const addLawToFiles = (law: {name: string, url: string}) => {
        addSource(law.name, `[Contenido de ${law.name} disponible en ${law.url}]`, 'law', 'Catálogo', law.url);
    };

    return (
        <div className="h-full flex flex-col bg-notebook-surface border-r border-gray-200 text-notebook-text">
            {/* Header App Brand & Nav */}
            <div className="p-4 border-b border-gray-200 bg-notebook-bg flex justify-between items-center">
                <div className="flex items-center gap-2 text-navy-900 font-serif font-bold">
                    <span>LexNotebook</span>
                </div>
                <button 
                    onClick={onBack} 
                    className="flex items-center gap-1 bg-white hover:bg-gray-100 border border-gray-200 px-2 py-1 rounded text-gray-500 hover:text-navy-900 transition-all text-[10px] uppercase tracking-wider" 
                    title="Volver al Inicio"
                >
                    <Home size={12} /> Inicio
                </button>
            </div>

            {/* Header Context Config */}
            <div className="p-4 border-b border-gray-200 bg-white">
                <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                    <Settings size={12} /> Configuración del Caso
                </h2>
                
                <div className="space-y-3">
                    <div>
                        <label className="text-[10px] text-gray-500 block mb-1">Rol Estratégico</label>
                        <select 
                            value={aiContext.role} 
                            onChange={(e) => setAiContext({...aiContext, role: e.target.value as LegalRole})}
                            className="w-full bg-gray-50 text-notebook-text text-xs rounded p-2 border border-gray-200 outline-none focus:border-navy-500"
                        >
                            {Object.values(LegalRole).map(r => <option key={r} value={r}>{r}</option>)}
                        </select>
                    </div>
                    <div>
                        <label className="text-[10px] text-gray-500 block mb-1">Materia</label>
                        <select 
                            value={aiContext.matter}
                            onChange={(e) => setAiContext({...aiContext, matter: e.target.value as LegalMatter})}
                            className="w-full bg-gray-50 text-notebook-text text-xs rounded p-2 border border-gray-200 outline-none focus:border-navy-500"
                        >
                            {Object.values(LegalMatter).map(m => <option key={m} value={m}>{m}</option>)}
                        </select>
                    </div>
                </div>
            </div>

            {/* Digital File (Expediente) */}
            <div className="flex-1 flex flex-col overflow-hidden bg-notebook-surface">
                <div className="p-4 border-b border-gray-100 flex justify-between items-center">
                    <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2">
                        <Briefcase size={12} /> Expediente
                    </h2>
                    <button 
                        onClick={() => fileInputRef.current?.click()} 
                        className="p-1.5 bg-blue-50 text-blue-600 rounded hover:bg-blue-100 transition-colors"
                        title="Subir Archivo"
                    >
                        <Plus size={14} />
                    </button>
                    <input type="file" ref={fileInputRef} className="hidden" onChange={handleFileUpload} />
                </div>

                <div className="flex-1 overflow-y-auto p-2 space-y-1">
                    {files.length === 0 && (
                        <p className="text-center text-xs text-gray-400 py-4">Expediente vacío.</p>
                    )}
                    {files.map(file => (
                        <div key={file.id} className={`group p-2 rounded flex items-center gap-2 cursor-pointer transition-colors ${file.selected ? 'bg-blue-50 border border-blue-100' : 'hover:bg-gray-50 border border-transparent'}`}>
                             <button onClick={() => toggleFileSelection(file.id)} className="text-gray-300 hover:text-navy-600">
                                 {file.selected ? <CheckSquare size={14} className="text-blue-600"/> : <Square size={14}/>}
                             </button>
                             <div className="flex-1 min-w-0">
                                 <div className={`text-xs font-medium truncate ${file.selected ? 'text-blue-800' : 'text-gray-700'}`}>{file.name}</div>
                                 <div className="text-[9px] text-gray-400">{file.type.toUpperCase()}</div>
                             </div>
                             <button onClick={() => deleteFile(file.id)} className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-red-500">
                                 <Trash2 size={12} />
                             </button>
                        </div>
                    ))}
                </div>
            </div>

            {/* Laws Catalog */}
            <div className="h-1/3 border-t border-gray-200 flex flex-col bg-gray-50">
                <div className="p-3 bg-gray-100 text-xs font-bold text-gray-500 uppercase tracking-wider flex gap-2 items-center border-b border-gray-200">
                    <Book size={12} /> Leyes Federales
                </div>
                <div className="flex-1 overflow-y-auto p-2">
                    {MEXICAN_LAWS_CATALOG.map((law, i) => (
                        <div key={i} className="flex items-center justify-between p-2 hover:bg-white rounded group cursor-default">
                            <span className="text-[10px] text-gray-600 truncate max-w-[180px]">{law.name}</span>
                            <button onClick={() => addLawToFiles(law)} className="text-gray-400 hover:text-blue-600 opacity-0 group-hover:opacity-100">
                                <Plus size={12} />
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default LeftPanel;