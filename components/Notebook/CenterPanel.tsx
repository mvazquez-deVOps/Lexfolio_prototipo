import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, Globe, Lock, FilePenLine, StickyNote, Plus } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { streamChatResponse } from '../../services/geminiService';
import { Message, MessageRole, SearchMode, AIContextState } from '../../types';

interface CenterPanelProps {
  context: string;
  aiContext: AIContextState;
  messages: Message[];
  setMessages: React.Dispatch<React.SetStateAction<Message[]>>;
  appendToEditor: (text: string) => void;
  startDraftFromChat: (text: string) => void;
  addNote: (text: string) => void;
}

const CenterPanel: React.FC<CenterPanelProps> = ({ 
  context, aiContext, messages, setMessages, appendToEditor, startDraftFromChat, addNote 
}) => {
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [searchMode, setSearchMode] = useState<SearchMode>(SearchMode.STRICT);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isStreaming) return;
    
    const userMsg: Message = { id: Date.now().toString(), role: MessageRole.USER, text: input, timestamp: Date.now() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsStreaming(true);

    const modelMsgId = (Date.now() + 1).toString();
    setMessages(prev => [...prev, { id: modelMsgId, role: MessageRole.MODEL, text: '', timestamp: Date.now() }]);

    let fullText = '';
    await streamChatResponse(
        messages.map(m => m.text), 
        userMsg.text, 
        context, 
        searchMode, 
        aiContext, 
        (chunk) => {
            fullText += chunk;
            setMessages(prev => prev.map(m => m.id === modelMsgId ? { ...m, text: fullText } : m));
        }
    );
    setIsStreaming(false);
  };

  return (
    <div className="h-full flex flex-col bg-slate-50 relative">
        {/* Chat Header */}
        <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-white z-10 shadow-sm">
            <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${searchMode === SearchMode.EXPANDED ? 'bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]' : 'bg-green-500'}`}></div>
                <span className="text-sm font-medium text-gray-600">
                    {searchMode === SearchMode.EXPANDED ? 'Investigación Web (Abierta)' : 'Análisis Estricto (Expediente)'}
                </span>
            </div>
            <div className="flex gap-1 bg-gray-100 p-1 rounded-lg border border-gray-200">
                 <button onClick={() => setSearchMode(SearchMode.STRICT)} className={`p-1.5 rounded transition-all ${searchMode === SearchMode.STRICT ? 'bg-white text-navy-900 shadow-sm' : 'text-gray-400'}`} title="Estricto"><Lock size={14}/></button>
                 <button onClick={() => setSearchMode(SearchMode.EXPANDED)} className={`p-1.5 rounded transition-all ${searchMode === SearchMode.EXPANDED ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-400'}`} title="Web"><Globe size={14}/></button>
            </div>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-6">
            {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.role === MessageRole.USER ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[85%] rounded-xl p-4 shadow-sm ${
                        msg.role === MessageRole.USER 
                        ? 'bg-navy-900 text-white rounded-br-none' 
                        : 'bg-white border border-gray-200 text-gray-800 rounded-bl-none'
                    }`}>
                        {msg.role === MessageRole.MODEL && (
                            <div className="flex items-center gap-2 mb-2 text-navy-600 text-xs font-bold uppercase tracking-wide">
                                <Sparkles size={12} /> LexNotebook
                            </div>
                        )}
                        
                        <div className="prose prose-sm text-sm leading-relaxed max-w-none text-current">
                            <ReactMarkdown>{msg.text}</ReactMarkdown>
                        </div>

                        {msg.role === MessageRole.MODEL && msg.text && !isStreaming && (
                            <div className="mt-3 flex gap-2 border-t border-gray-100 pt-2">
                                <button onClick={() => appendToEditor(msg.text)} className="flex items-center gap-1 text-[10px] text-gray-400 hover:text-navy-700 transition-colors">
                                    <FilePenLine size={12} /> Insertar
                                </button>
                                <button onClick={() => startDraftFromChat(msg.text)} className="flex items-center gap-1 text-[10px] text-gray-400 hover:text-navy-700 transition-colors">
                                    <StickyNote size={12} /> Borrador
                                </button>
                                <button onClick={() => addNote(msg.text)} className="flex items-center gap-1 text-[10px] text-gray-400 hover:text-navy-700 transition-colors">
                                    <Plus size={12} /> Nota
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            ))}
            {isStreaming && <div className="px-4 text-xs text-gray-500 animate-pulse">Generando respuesta...</div>}
            <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 bg-white border-t border-gray-200">
            <div className="relative bg-gray-50 rounded-xl border border-gray-200 focus-within:border-navy-500/50 focus-within:ring-2 focus-within:ring-navy-100 transition-all">
                <textarea 
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleSend()}
                    placeholder={`Pregunta a ${aiContext.role}...`}
                    className="w-full bg-transparent text-sm text-gray-800 p-4 pr-12 h-14 max-h-32 outline-none resize-none placeholder-gray-400"
                />
                <button 
                    onClick={handleSend}
                    disabled={!input.trim() || isStreaming}
                    className="absolute right-2 top-2 p-2 text-gray-400 hover:text-navy-800 disabled:opacity-50"
                >
                    <Send size={18} />
                </button>
            </div>
            <p className="text-[10px] text-gray-400 mt-2 text-center flex items-center justify-center gap-1">
                <Lock size={10} /> Entorno Seguro. La IA puede cometer errores. Verifica la ley.
            </p>
        </div>
    </div>
  );
};

export default CenterPanel;