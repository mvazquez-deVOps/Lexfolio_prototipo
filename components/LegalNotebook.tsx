import React, { useState, useMemo } from 'react';
import LeftPanel from './Notebook/LeftPanel';
import CenterPanel from './Notebook/CenterPanel';
import StudioPanel from './Notebook/StudioPanel';
import { INITIAL_FILES } from '../data/constants';
import { LegalFile, AIContextState, LegalRole, LegalMatter, RightPanelMode, LegalNote, Message, MessageRole } from '../types';
import { ArrowLeft } from 'lucide-react';

interface LegalNotebookProps {
  onBack: () => void;
}

const LegalNotebook: React.FC<LegalNotebookProps> = ({ onBack }) => {
  const [files, setFiles] = useState<LegalFile[]>(INITIAL_FILES);
  const [notes, setNotes] = useState<LegalNote[]>([]);
  const [messages, setMessages] = useState<Message[]>([{ id: 'intro', role: MessageRole.MODEL, text: 'LexNotebook iniciado...', timestamp: Date.now() }]);
  const [aiContext, setAiContext] = useState<AIContextState>({ role: LegalRole.INVESTIGATOR, matter: LegalMatter.CIVIL });
  const [editorContent, setEditorContent] = useState<string>('');
  const [rightPanelMode, setRightPanelMode] = useState<RightPanelMode>(RightPanelMode.EDITOR);
  const [draftContext, setDraftContext] = useState<string>('');

  const appendToEditor = (text: string) => { setEditorContent(prev => prev ? `${prev}\n\n${text}` : text); setRightPanelMode(RightPanelMode.EDITOR); };
  const startDraftFromChat = (ctx: string) => { setDraftContext(ctx); setRightPanelMode(RightPanelMode.EDITOR); };
  const addNote = (text: string) => setNotes(prev => [{id: Date.now().toString(), content: text, createdAt: Date.now()}, ...prev]);
  const addSource = (name: string, content: string, type: any, source: string, url?: string) => setFiles(prev => [...prev, { id: Date.now().toString(), name, content, type: type || 'text', selected: true, source, url }]);
  
  const handleResearchToChat = (text: string) => { setMessages(prev => [...prev, {id: Date.now().toString(), role: MessageRole.USER, text: `Analiza esto: ${text}`, timestamp: Date.now()}]) };
  const handleResearchToEditor = (text: string) => appendToEditor(`> ${text}`);
  const handleResearchToDraft = (text: string) => startDraftFromChat(text);

  const activeContext = useMemo(() => files.filter(f => f.selected).map(f => `[${f.name}]: ${f.content}`).join('\n\n'), [files]);

  return (
    <div className="flex h-screen w-full bg-notebook-bg text-notebook-text font-sans overflow-hidden fixed inset-0 z-50">
      {/* Mobile/Tablet Back Button Overlay */}
      <button onClick={onBack} className="absolute top-3 left-3 z-50 p-2 bg-white border border-gray-200 rounded-full text-gray-500 hover:text-navy-900 hover:bg-gray-50 shadow-lg md:hidden transition-all">
          <ArrowLeft size={20} />
      </button>

      <div className="w-[300px] hidden md:flex border-r border-gray-200 shadow-sm z-10">
        <LeftPanel 
            files={files} 
            setFiles={setFiles} 
            notes={notes} 
            setNotes={setNotes} 
            aiContext={aiContext} 
            setAiContext={setAiContext} 
            setRightPanelMode={setRightPanelMode} 
            addSource={addSource} 
            onResearchToChat={handleResearchToChat} 
            onResearchToEditor={handleResearchToEditor} 
            onResearchToDraft={handleResearchToDraft}
            onBack={onBack} 
        />
      </div>
      
      <div className="flex-1 flex flex-col border-r border-gray-200 min-w-0 bg-white">
        <CenterPanel 
            context={activeContext} 
            aiContext={aiContext} 
            messages={messages} 
            setMessages={setMessages} 
            appendToEditor={appendToEditor} 
            startDraftFromChat={startDraftFromChat} 
            addNote={addNote} 
        />
      </div>
      
      <div className="w-[450px] hidden lg:block bg-notebook-bg">
        <StudioPanel 
            context={activeContext} 
            aiContext={aiContext} 
            editorContent={editorContent} 
            setEditorContent={setEditorContent} 
            activeMode={rightPanelMode} 
            setActiveMode={setRightPanelMode} 
            draftContext={draftContext} 
            addSource={addSource} 
            appendToEditor={appendToEditor} 
            addNote={addNote} 
        />
      </div>
    </div>
  );
};

export default LegalNotebook;