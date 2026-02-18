
import React, { useState, useEffect, useRef } from 'react';
import { LegalTemplate, ChatMessage, Attachment, Note, ChatForm } from '../types';
import { sendMessageToGemini, analyzeLegalCaseContext, performLegalWebResearch, refineNotesWithAI, incorporateSmartlyWithAI, LEGAL_LOADING_MESSAGES } from '../services/geminiService';
import { FILE_CONVERSION_PROMPT } from '../data/constants';
import LexEditor from './Editor/LexEditor';
import { Loader2, Download, FileText, Paperclip, X, MessageSquare, Globe, FileSearch, PenTool, ArrowRight, Sparkles, ArrowLeft, Copy, BookOpen, ExternalLink, Scale, Moon, Sun, Monitor, Notebook, PlusCircle, Send, GitMerge, CheckCircle2, Keyboard, FilePenLine, Feather } from 'lucide-react';

declare var html2pdf: any;

interface WorkspaceProps {
  template: LegalTemplate;
  onBack: () => void;
  onUpdateTemplate: (id: string, content: string) => void;
  initialAttachment?: Attachment | null;
}

const Workspace: React.FC<WorkspaceProps> = ({ template, onBack, onUpdateTemplate, initialAttachment }) => {
  // State for TipTap editor instance
  const [editorInstance, setEditorInstance] = useState<any>(null);
  const [currentHTML, setCurrentHTML] = useState<string>('');

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [docChatMessages, setDocChatMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [loadingText, setLoadingText] = useState('Procesando...');
  const [isConverting, setIsConverting] = useState(false);

  const [leftPanelWidth, setLeftPanelWidth] = useState(60); 
  const [attachment, setAttachment] = useState<Attachment | null>(initialAttachment || null);
  
  const [chatAttachment, setChatAttachment] = useState<Attachment | null>(null);
  const chatFileInputRef = useRef<HTMLInputElement>(null);

  const [activeTab, setActiveTab] = useState<'copilot' | 'tools'>('copilot');
  const [toolsMode, setToolsMode] = useState<'doc_chat' | 'web_search' | 'smart_context' | 'notes'>('smart_context');
  
  const [explorerQuery, setExplorerQuery] = useState('');
  const [webResult, setWebResult] = useState<{text: string, sources: Array<{title: string, url: string, snippet: string}>} | null>(null);
  const [loadingExplorer, setLoadingExplorer] = useState(false);
  const [showExportMenu, setShowExportMenu] = useState(false);

  const [smartContextData, setSmartContextData] = useState<any>(null);
  const [loadingContext, setLoadingContext] = useState(false);

  const [scratchpadNotes, setScratchpadNotes] = useState<Note[]>([]);
  const [selectedNotes, setSelectedNotes] = useState<string[]>([]);
  const [loadingNotes, setLoadingNotes] = useState(false);
  const [notesInstruction, setNotesInstruction] = useState('');

  const [theme, setTheme] = useState<'light' | 'dark' | 'system'>('system');

  // Form State - Stores temporary values for active forms in chat
  const [activeFormValues, setActiveFormValues] = useState<Record<string, string>>({});

  const chatEndRef = useRef<HTMLDivElement>(null);
  const docChatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark');
    if (theme === 'system') {
      const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      root.classList.add(systemTheme);
    } else {
      root.classList.add(theme);
    }
  }, [theme]);

  useEffect(() => {
    let interval: any;
    if (isLoading) {
        let i = Math.floor(Math.random() * LEGAL_LOADING_MESSAGES.length);
        setLoadingText(LEGAL_LOADING_MESSAGES[i]);
        interval = setInterval(() => {
            i = (i + 1) % LEGAL_LOADING_MESSAGES.length;
            setLoadingText(LEGAL_LOADING_MESSAGES[i]);
        }, 2500);
    }
    return () => clearInterval(interval);
  }, [isLoading]);

  useEffect(() => {
      if (messages.length > 0) return;

      let initMessageText = "";

      if (initialAttachment) {
          initMessageText = `He procesado el archivo "${initialAttachment.name}". ¿Qué te gustaría hacer con él? Puedo revisarlo, resumirlo o modificar cláusulas específicas.`;
      } else if (template.id.startsWith('blank-')) {
          initMessageText = "Documento en blanco iniciado. ¿Qué deseas redactar hoy? (ej. Contrato de Arrendamiento, Pagaré, Carta Poder).";
      } else if (template.content && template.content.length > 20) {
          initMessageText = `Has cargado la plantilla de "${template.title}". ¿Deseas que personalice alguna cláusula, llene los datos de las partes o verifique la fundamentación legal?`;
      }

      if (initMessageText) {
          setMessages([{
              id: 'init-smart',
              role: 'model',
              text: initMessageText,
              timestamp: Date.now()
          }]);
      }
      
      if (template.content) {
          setCurrentHTML(template.content);
      }
  }, [template.id, initialAttachment]);

  useEffect(() => {
      if (initialAttachment && (!template.content || template.content === "")) {
           handleConvertAttachment(initialAttachment);
      }
  }, [initialAttachment, template.id]);

  const handleConvertAttachment = async (att: Attachment) => {
      setIsConverting(true);
      setLoadingText("Digitalizando y formateando documento...");
      
      try {
          const response = await sendMessageToGemini(
              [],
              "",
              "Eres una herramienta de OCR y Conversión de Documentos.",
              FILE_CONVERSION_PROMPT,
              att,
              undefined,
              false 
          );

          if (response.suggestedContent) {
              setCurrentHTML(response.suggestedContent);
              if (editorInstance) {
                  editorInstance.commands.setContent(response.suggestedContent);
              }
              onUpdateTemplate(template.id, response.suggestedContent);
          } else {
              const rawContent = `<p>${response.text.replace(/\n/g, '<br>')}</p>`;
              setCurrentHTML(rawContent);
              if (editorInstance) {
                  editorInstance.commands.setContent(rawContent);
              }
              onUpdateTemplate(template.id, rawContent);
          }
      } catch (e) {
          console.error("Conversion failed", e);
      } finally {
          setIsConverting(false);
      }
  };

  const handleEditorChange = (html: string) => {
      setCurrentHTML(html);
      onUpdateTemplate(template.id, html);
  };

  const addToNotes = (type: 'law' | 'jurisprudence' | 'doctrine' | 'web', title: string, content: string, source?: string) => {
      const newNote: Note = {
          id: Date.now().toString(),
          type,
          title,
          content,
          source
      };
      setScratchpadNotes(prev => [newNote, ...prev]);
  };

  const toggleNoteSelection = (id: string) => {
      setSelectedNotes(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const handleRefineNotes = async () => {
      if (selectedNotes.length === 0 || loadingNotes) return;
      setLoadingNotes(true);
      const notesToRefine = scratchpadNotes.filter(n => selectedNotes.includes(n.id)).map(n => `[${n.type}] ${n.title}: ${n.content}`);
      
      const refinedText = await refineNotesWithAI(notesToRefine);
      
      addToNotes('doctrine', 'Nota Maestra (Refinada)', refinedText, 'IA Consolidation');
      setSelectedNotes([]);
      setLoadingNotes(false);
  };

  const handleSmartIncorporate = async (content: string, type: 'jurisprudence' | 'law' | 'doctrine' | 'other') => {
      if (isLoading || !editorInstance) return;
      setIsLoading(true);
      setLoadingText("Incorporando inteligentemente...");
      
      try {
          const docContext = editorInstance.getHTML();
          const incorporatedContent = await incorporateSmartlyWithAI(docContext, content, type);
          
          // Insert with highlight (Word-style bubble class)
          const highlighted = `<span class="magic-highlight">${incorporatedContent}</span>`;
          editorInstance.chain().focus().insertContent(highlighted).run();
          onUpdateTemplate(template.id, editorInstance.getHTML());
          
      } catch (e) {
          console.error(e);
      } finally {
          setIsLoading(false);
      }
  };

  const handleProcessAndInsertNotes = async () => {
      if (scratchpadNotes.length === 0 || loadingNotes || !notesInstruction.trim()) return;
      setLoadingNotes(true);
      
      const targets = selectedNotes.length > 0 ? scratchpadNotes.filter(n => selectedNotes.includes(n.id)) : scratchpadNotes;
      const notesText = targets.map(n => `[${n.type.toUpperCase()}] ${n.title}:\n${n.content}`).join('\n\n');
      
      const prompt = `INSTRUCCIÓN DEL USUARIO: "${notesInstruction}".\n\nBASÁNDOTE EN ESTAS NOTAS:\n${notesText}\n\nGenera un texto jurídico formal listo para insertarse en un documento. NO incluyas saludos.`;
      
      try {
          const docContext = editorInstance ? editorInstance.getHTML() : currentHTML;
          const response = await sendMessageToGemini(
              [], 
              docContext, 
              "Eres un redactor jurídico experto.", 
              prompt,
              undefined,
              undefined,
              false
          );
          
          if (response.suggestedContent || response.text) {
              const content = response.suggestedContent || response.text;
              if (editorInstance) {
                  const highlighted = `<span class="magic-highlight">${content}</span>`;
                  editorInstance.chain().focus().insertContent(highlighted).run();
              }
              setNotesInstruction('');
              setSelectedNotes([]);
          }
      } catch(e) {
          console.error("Notes processing error", e);
      } finally {
          setLoadingNotes(false);
      }
  };

  // SUBMIT FORM DATA FROM CHAT
  const handleSubmitForm = (messageId: string, form: ChatForm) => {
      const values = form.fields.map(f => {
          const val = activeFormValues[`${messageId}_${f.key}`] || '';
          return `${f.label}: ${val}`;
      }).join('\n');

      const submissionText = `He completado el formulario con los siguientes datos:\n${values}\n\nPor favor genera el texto correspondiente.`;
      
      // Mark form as submitted in UI
      setMessages(prev => prev.map(m => m.id === messageId ? { ...m, form: { ...m.form!, submitted: true } } : m));
      
      // Send as user message
      setInput(submissionText);
      // Trigger send immediately (we need to wait for state update, so we call direct logic)
      setTimeout(() => handleSendMessage(submissionText), 100);
  };

  const handleSendMessage = async (overrideInput?: string) => {
    const textToSend = overrideInput || input;
    if ((!textToSend.trim() && !chatAttachment) || isLoading) return;

    const docContext = editorInstance ? editorInstance.getText() : currentHTML;
    
    const msgText = textToSend + (chatAttachment ? `\n[Adjunto: ${chatAttachment.name}]` : '');
    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: msgText,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    const currentAttachment = chatAttachment;
    setChatAttachment(null);
    setIsLoading(true);

    try {
      let selectedContext = '';
      let targetRange = undefined;
      if (editorInstance) {
          const { from, to } = editorInstance.state.selection;
          if (from !== to) {
              selectedContext = editorInstance.state.doc.textBetween(from, to);
              targetRange = { from, to };
          }
      }

      const response = await sendMessageToGemini(
        [...messages, userMsg],
        editorInstance ? editorInstance.getHTML() : docContext, 
        template.systemInstruction || "Actúa como un asistente legal experto.",
        textToSend,
        currentAttachment || undefined,
        selectedContext
      );

      const botMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: response.text,
        suggestedContent: response.suggestedContent,
        timestamp: Date.now(),
        targetRange: targetRange,
        form: response.form // Attach form if present
      };

      setMessages(prev => [...prev, botMsg]);
    } catch (e) {
      console.error(e);
      setMessages(prev => [...prev, { id: Date.now().toString(), role: 'model', text: "Error al procesar la solicitud. Intenta de nuevo.", timestamp: Date.now() }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDocChatSend = async () => {
      if (!explorerQuery.trim() || loadingExplorer) return;
      
      const userMsg: ChatMessage = {
          id: Date.now().toString(),
          role: 'user',
          text: explorerQuery,
          timestamp: Date.now()
      };
      setDocChatMessages(prev => [...prev, userMsg]);
      setExplorerQuery('');
      setLoadingExplorer(true);

      try {
        const docContext = editorInstance ? editorInstance.getText() : currentHTML;

        const response = await sendMessageToGemini(
            [...docChatMessages, userMsg],
            docContext,
            "Eres un analista de documentos. Responde preguntas sobre el texto. NO sugieras ediciones.",
            userMsg.text,
            undefined,
            undefined,
            true 
        );

        const botMsg: ChatMessage = {
            id: (Date.now() + 1).toString(),
            role: 'model',
            text: response.text,
            timestamp: Date.now()
        };
        
        setDocChatMessages(prev => [...prev, botMsg]);
      } catch (e) {
        console.error(e);
      } finally {
        setLoadingExplorer(false);
      }
  };

  const handleWebSearch = async () => {
      if (!explorerQuery.trim() || loadingExplorer) return;
      setLoadingExplorer(true);
      setWebResult(null);
      
      try {
        const docContext = editorInstance ? editorInstance.getText() : currentHTML;
        const result = await performLegalWebResearch(explorerQuery, docContext);
        setWebResult(result);
      } catch (e) {
        console.error(e);
      } finally {
        setLoadingExplorer(false);
      }
  };

  const handleAnalyzeContext = async () => {
      if (loadingContext) return;
      setLoadingContext(true);
      setSmartContextData(null);
      try {
          const docContext = editorInstance ? editorInstance.getText() : currentHTML;
          if (!docContext || docContext.length < 50) {
              alert("El documento está muy vacío para analizar.");
              setLoadingContext(false);
              return;
          }
          const data = await analyzeLegalCaseContext(docContext);
          setSmartContextData(data);
      } catch (e) {
          console.error(e);
          alert("Error al analizar el contexto.");
      } finally {
          setLoadingContext(false);
      }
  };

  const handleMagicAction = async (instruction: string, selectedText: string) => {
      if (isLoading) return;
      setIsLoading(true);
      
      try {
        const docContext = editorInstance ? editorInstance.getHTML() : currentHTML;
        
        const response = await sendMessageToGemini(
            messages,
            docContext,
            "Eres un editor mágico experto.",
            instruction,
            undefined,
            selectedText
        );

        if (response.suggestedContent) {
            if (editorInstance) {
                const highlightedContent = `<span class="magic-highlight">${response.suggestedContent}</span>`;
                editorInstance.chain().focus().insertContent(highlightedContent).run();
            }
            onUpdateTemplate(template.id, editorInstance.getHTML());
        } else if (response.text) {
             if (editorInstance) {
                const highlightedContent = `<span class="magic-highlight">${response.text}</span>`;
                editorInstance.chain().focus().insertContent(highlightedContent).run();
            }
        }
      } catch(e) {
          console.error(e);
      } finally {
        setIsLoading(false);
      }
  };

  const handleSelectionToAssistant = (text: string) => {
      setActiveTab('copilot');
      setInput(`Revisa este fragmento: "${text}". `);
  };

  const handleApplyChanges = (newContent: string, messageId: string, range?: {from: number, to: number}) => {
      if (editorInstance) {
          if (range) {
              editorInstance.chain().focus().setTextSelection(range).run();
              editorInstance.chain().focus().insertContent(newContent).run();
          } else {
              const currentLen = editorInstance.getText().length;
              if (newContent.length < currentLen * 0.5 && currentLen > 100) {
                   editorInstance.chain().focus().insertContent(newContent).run();
              } else {
                   editorInstance.commands.setContent(newContent);
              }
          }
      }
      onUpdateTemplate(template.id, editorInstance.getHTML());

      setMessages(prev => prev.map(m => 
        m.id === messageId 
          ? { ...m, text: m.text + " \n\n✅ Cambios aplicados." }
          : m
      ));
  };

  const handleChatFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (event) => {
          const result = event.target?.result as string;
          const base64 = result.split(',')[1];
          
          let mimeType = file.type;
          if (file.name.toLowerCase().endsWith('.pdf')) mimeType = 'application/pdf';
          
          setChatAttachment({
              name: file.name,
              mimeType: mimeType,
              type: mimeType.startsWith('image/') ? 'image' : 'pdf',
              data: base64
          });
      };
      reader.readAsDataURL(file);
      e.target.value = ''; 
  };

  const handleDownloadWord = () => {
      const content = editorInstance ? editorInstance.getHTML() : currentHTML;
      // Strip magic highlights for word doc
      const cleanContent = content.replace(/<span class="magic-highlight">/g, '').replace(/<\/span>/g, '');
      
      const header = "<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'><head><meta charset='utf-8'><title>Export</title></head><body>";
      const footer = "</body></html>";
      const sourceHTML = header + cleanContent + footer;
      
      const blob = new Blob(['\ufeff', sourceHTML], { type: 'application/msword' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${template.title || 'Documento_LexFolio'}.doc`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setShowExportMenu(false);
  };

  const handleDownloadPDF = () => {
      // 1. Get Content
      let content = editorInstance ? editorInstance.getHTML() : currentHTML;
      
      // 2. CLEAN: Remove magic highlight spans but keep text to avoid PDF lib errors
      const tempDiv = document.createElement('div');
      tempDiv.innerHTML = content;
      const highlights = tempDiv.querySelectorAll('.magic-highlight');
      highlights.forEach(el => {
          const parent = el.parentNode;
          if (parent) {
              while (el.firstChild) parent.insertBefore(el.firstChild, el);
              parent.removeChild(el);
          }
      });
      const cleanContent = tempDiv.innerHTML;

      // 3. Create PDF Container (Off-screen but technically visible for canvas)
      const element = document.createElement('div');
      element.id = 'pdf-export-container';
      // Important styling for PDF generation context
      element.style.width = '210mm';
      element.style.minHeight = '297mm';
      element.style.padding = '20mm';
      element.style.fontSize = '12pt';
      element.style.lineHeight = '1.5';
      element.style.fontFamily = '"Times New Roman", serif';
      element.style.color = 'black';
      element.style.background = 'white';
      element.style.position = 'fixed'; // Fixed instead of absolute to ensure it's in viewport logic if needed
      element.style.zIndex = '-1000';
      element.style.left = '0'; 
      element.style.top = '0';
      
      // Add Header & Content
      element.innerHTML = `
        <div style="margin-bottom: 20px; text-align: center;">
            <h1 style="font-size: 16pt; font-weight: bold; text-transform: uppercase; margin: 0;">${template.title}</h1>
        </div>
        <div style="text-align: justify;">
            ${cleanContent}
        </div>
        <div style="margin-top: 50px; border-top: 1px solid #ccc; padding-top: 10px; font-size: 8pt; text-align: center; color: #666;">
            Generado por LexFolio AI | Duarte-Aupart Abogados, S.C.
        </div>
      `;

      document.body.appendChild(element);

      // 4. Generate PDF
      const opt = {
          margin: 0,
          filename: `${template.title || 'Documento_LexFolio'}.pdf`,
          image: { type: 'jpeg', quality: 0.98 },
          html2canvas: { 
              scale: 2, 
              useCORS: true, 
              letterRendering: true,
              scrollY: 0,
              windowWidth: 800
          },
          jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
      };

      // Ensure html2pdf is loaded from the global window object (CDN)
      // @ts-ignore
      if (typeof window.html2pdf === 'undefined') {
          document.body.removeChild(element);
          alert("La librería de PDF no se ha cargado correctamente. Por favor recarga la página.");
          return;
      }

      // @ts-ignore
      window.html2pdf().set(opt).from(element).save().then(() => {
          document.body.removeChild(element);
          setShowExportMenu(false);
      }).catch((err: any) => {
          console.error("PDF Export Error:", err);
          document.body.removeChild(element);
          alert("Error al generar PDF. Verifica que no haya imágenes muy pesadas.");
      });
  };

  const handleInsertContent = (content: string) => {
      if (editorInstance) {
          editorInstance.chain().focus().insertContent(content).run();
          onUpdateTemplate(template.id, editorInstance.getHTML());
      }
  };

  return (
    <div className="h-screen w-screen flex flex-col bg-gray-200 dark:bg-navy-950 overflow-hidden print:bg-white print:overflow-visible transition-colors">
      {/* Top Bar */}
      <div className="bg-white dark:bg-navy-900 border-b border-gray-300 dark:border-navy-700 z-30 flex items-center px-4 py-2 gap-4 no-print shadow-sm">
           <button onClick={onBack} className="text-navy-900 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-navy-800 p-2 rounded-full transition-colors">
             <ArrowLeft size={20} />
           </button>
           <div className="flex items-center gap-2">
              <span className="font-serif font-bold text-navy-900 dark:text-white text-xl tracking-tight">LexFolio</span>
              <div className="h-4 w-px bg-gray-300 dark:bg-navy-600 mx-2"></div>
              <span className="text-sm font-medium text-gray-600 dark:text-gray-300 truncate max-w-[200px]">{template.title}</span>
              <span className="text-[10px] text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/30 px-2 py-0.5 rounded ml-2">Auto-guardado activo</span>
           </div>
           <div className="flex-1"></div>
           
           <div className="flex bg-gray-100 dark:bg-navy-800 rounded-lg p-1 mr-2 border border-gray-200 dark:border-navy-700">
               <button onClick={() => setTheme('light')} className={`p-1.5 rounded ${theme === 'light' ? 'bg-white dark:bg-navy-700 shadow text-gold-500' : 'text-gray-400 hover:text-navy-900 dark:hover:text-white'}`} title="Claro"><Sun size={14}/></button>
               <button onClick={() => setTheme('dark')} className={`p-1.5 rounded ${theme === 'dark' ? 'bg-white dark:bg-navy-700 shadow text-purple-500' : 'text-gray-400 hover:text-navy-900 dark:hover:text-white'}`} title="Oscuro"><Moon size={14}/></button>
               <button onClick={() => setTheme('system')} className={`p-1.5 rounded ${theme === 'system' ? 'bg-white dark:bg-navy-700 shadow text-blue-500' : 'text-gray-400 hover:text-navy-900 dark:hover:text-white'}`} title="Sistema"><Monitor size={14}/></button>
           </div>

           <div className="relative">
               <button 
                 onClick={() => setShowExportMenu(!showExportMenu)} 
                 className="flex items-center gap-2 text-navy-900 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-navy-800 px-4 py-2 rounded text-sm border border-gray-200 dark:border-navy-600"
               >
                   <Download size={16} />
                   Exportar
               </button>
               {showExportMenu && (
                   <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-navy-800 rounded-lg shadow-xl border border-gray-200 dark:border-navy-600 py-1 z-50 animate-fade-in-up">
                       <button onClick={handleDownloadWord} className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-blue-50 dark:hover:bg-navy-700 hover:text-blue-700 flex items-center gap-2">
                           <FileText size={14} /> Word (.doc)
                       </button>
                       <button onClick={handleDownloadPDF} className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-red-50 dark:hover:bg-navy-700 hover:text-red-700 flex items-center gap-2">
                           <FileText size={14} /> PDF (.pdf)
                       </button>
                   </div>
               )}
           </div>
      </div>

      {/* Main Workspace */}
      <div className="flex-1 flex overflow-hidden relative">
          
          {isConverting && (
              <div className="absolute inset-0 z-50 bg-white/80 dark:bg-navy-900/80 backdrop-blur-md flex flex-col items-center justify-center">
                  <div className="bg-white dark:bg-navy-800 p-8 rounded-2xl shadow-2xl border border-gold-100 dark:border-navy-600 flex flex-col items-center animate-fade-in-up">
                      <Loader2 size={48} className="text-gold-500 animate-spin mb-4" />
                      <h2 className="text-xl font-serif text-navy-900 dark:text-white font-bold mb-2">Importando Archivo</h2>
                      <p className="text-gray-500 dark:text-gray-300 text-sm mb-4 text-center max-w-xs">
                          Analizando estructura, extrayendo cláusulas y convirtiendo a formato editable...
                      </p>
                  </div>
              </div>
          )}

          <div className="h-full flex flex-col transition-all" style={{ width: `${leftPanelWidth}%` }}>
              <LexEditor 
                 initialContent={currentHTML}
                 onUpdate={handleEditorChange}
                 onEditorReady={(editor) => setEditorInstance(editor)}
                 onMagicAction={handleMagicAction}
                 onSendToAssistant={handleSelectionToAssistant}
              />
          </div>

          <div className="w-1 bg-gray-300 dark:bg-navy-700 hover:bg-gold-400 cursor-col-resize z-20 shadow-sm no-print flex items-center justify-center">
             <div className="h-8 w-1 bg-gray-400 dark:bg-navy-500 rounded-full"></div>
          </div>

          <div className="h-full bg-white dark:bg-navy-900 border-l border-gray-200 dark:border-navy-700 flex flex-col shadow-xl no-print explorer-panel" style={{ width: `${100 - leftPanelWidth}%` }}>
              
              <div className="flex border-b border-gray-200 dark:border-navy-700 bg-gray-50 dark:bg-navy-950">
                <button onClick={() => setActiveTab('copilot')} className={`flex-1 py-3 text-sm font-bold transition-colors border-b-2 flex items-center justify-center gap-2 ${activeTab === 'copilot' ? 'border-navy-900 dark:border-gold-500 text-navy-900 dark:text-white bg-white dark:bg-navy-900' : 'border-transparent text-gray-500 dark:text-gray-400'}`}>
                    <PenTool size={14} /> ASISTENTE
                </button>
                <button onClick={() => setActiveTab('tools')} className={`flex-1 py-3 text-sm font-bold transition-colors border-b-2 flex items-center justify-center gap-2 ${activeTab === 'tools' ? 'border-navy-900 dark:border-gold-500 text-navy-900 dark:text-white bg-white dark:bg-navy-900' : 'border-transparent text-gray-500 dark:text-gray-400'}`}>
                    <FileSearch size={14} /> HERRAMIENTAS
                </button>
              </div>

              {activeTab === 'copilot' && (
                  <div className="flex-1 flex flex-col min-h-0">
                      <div className="flex-1 overflow-y-auto p-4 space-y-6 bg-gray-50/30 dark:bg-navy-900/50">
                          {messages.map((msg) => (
                              <div key={msg.id} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                                  <div className={`max-w-[90%] rounded-lg p-4 text-sm shadow-sm ${msg.role === 'user' ? 'bg-navy-900 dark:bg-blue-900 text-white rounded-br-none' : 'bg-white dark:bg-navy-800 border border-gray-100 dark:border-navy-700 text-gray-700 dark:text-gray-200 rounded-bl-none'}`}>
                                      <div className="whitespace-pre-wrap font-sans">{msg.text}</div>
                                      
                                      {/* INTERACTIVE FORM RENDERING */}
                                      {msg.form && !msg.form.submitted && (
                                          <div className="mt-4 bg-gray-50 dark:bg-navy-950 p-3 rounded border border-gray-200 dark:border-navy-700">
                                              <h4 className="text-xs font-bold mb-2 text-navy-900 dark:text-white uppercase">{msg.form.title || 'Datos Requeridos'}</h4>
                                              <div className="space-y-2">
                                                  {msg.form.fields.map((field, idx) => (
                                                      <div key={idx}>
                                                          <label className="block text-[10px] text-gray-500 dark:text-gray-400 font-bold mb-1">{field.label}</label>
                                                          {field.type === 'select' ? (
                                                              <select 
                                                                className="w-full text-xs p-2 border border-gray-300 dark:border-navy-600 rounded bg-white dark:bg-navy-800 text-navy-900 dark:text-white outline-none focus:border-gold-500"
                                                                value={activeFormValues[`${msg.id}_${field.key}`] || ''}
                                                                onChange={(e) => setActiveFormValues(prev => ({...prev, [`${msg.id}_${field.key}`]: e.target.value}))}
                                                              >
                                                                  <option value="">Selecciona...</option>
                                                                  {field.options?.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                                                              </select>
                                                          ) : (
                                                              <input 
                                                                type={field.type} 
                                                                className="w-full text-xs p-2 border border-gray-300 dark:border-navy-600 rounded bg-white dark:bg-navy-800 text-navy-900 dark:text-white outline-none focus:border-gold-500"
                                                                value={activeFormValues[`${msg.id}_${field.key}`] || ''}
                                                                onChange={(e) => setActiveFormValues(prev => ({...prev, [`${msg.id}_${field.key}`]: e.target.value}))}
                                                              />
                                                          )}
                                                      </div>
                                                  ))}
                                              </div>
                                              <button 
                                                onClick={() => handleSubmitForm(msg.id, msg.form!)} 
                                                className="mt-3 w-full bg-gold-600 hover:bg-gold-700 text-white text-xs font-bold py-2 rounded transition-colors"
                                              >
                                                  Enviar Datos
                                              </button>
                                          </div>
                                      )}
                                      
                                      {msg.form && msg.form.submitted && (
                                          <div className="mt-2 text-xs text-green-600 dark:text-green-400 italic flex items-center gap-1">
                                              <CheckCircle2 size={12}/> Datos enviados correctamente.
                                          </div>
                                      )}
                                  </div>
                                  {msg.suggestedContent && (
                                      <button 
                                        onClick={() => msg.suggestedContent && handleApplyChanges(msg.suggestedContent, msg.id, msg.targetRange)} 
                                        className="mt-2 text-xs bg-green-100 dark:bg-green-900/40 text-green-800 dark:text-green-300 px-3 py-1 rounded border border-green-200 dark:border-green-800 hover:bg-green-200 dark:hover:bg-green-800 font-bold flex items-center gap-1"
                                      >
                                          {msg.targetRange ? 'Reemplazar Selección' : 'Aplicar Cambios Sugeridos'}
                                      </button>
                                  )}
                              </div>
                          ))}
                          {isLoading && (
                              <div className="flex items-center gap-2 p-4">
                                  <span className="w-2 h-2 bg-gold-500 rounded-full animate-bounce"></span>
                                  <span className="w-2 h-2 bg-gold-500 rounded-full animate-bounce delay-100"></span>
                                  <span className="w-2 h-2 bg-gold-500 rounded-full animate-bounce delay-200"></span>
                                  <span className="text-xs text-gray-400">{loadingText}</span>
                              </div>
                          )}
                          <div ref={chatEndRef} />
                      </div>
                      
                      <div className="p-4 bg-white dark:bg-navy-900 border-t border-gray-100 dark:border-navy-700">
                          {chatAttachment && (
                              <div className="flex items-center justify-between bg-gray-100 dark:bg-navy-800 px-3 py-2 rounded mb-2 text-xs border dark:border-navy-700">
                                  <div className="flex items-center gap-2 text-navy-900 dark:text-gray-200 truncate">
                                      <Paperclip size={12}/>
                                      <span className="truncate max-w-[150px]">{chatAttachment.name}</span>
                                  </div>
                                  <button onClick={() => setChatAttachment(null)} className="text-gray-500 hover:text-red-500"><X size={12}/></button>
                              </div>
                          )}

                          <div className="relative flex items-end gap-2">
                              <button onClick={() => chatFileInputRef.current?.click()} className="p-3 bg-gray-100 dark:bg-navy-800 text-gray-500 dark:text-gray-400 rounded-lg hover:bg-gray-200 dark:hover:bg-navy-700 transition-colors mb-0.5" title="Adjuntar archivo para análisis">
                                  <Paperclip size={18} />
                              </button>
                              <input type="file" ref={chatFileInputRef} className="hidden" onChange={handleChatFileSelect} accept=".pdf,.png,.jpg,.jpeg" />

                              <textarea 
                                  value={input} 
                                  onChange={e => setInput(e.target.value)} 
                                  onKeyDown={e => e.key === 'Enter' && !e.shiftKey && handleSendMessage()}
                                  placeholder="Pide cambios o haz preguntas..." 
                                  className="w-full bg-gray-50 dark:bg-navy-800 border border-gray-200 dark:border-navy-700 rounded-lg px-4 py-3 text-sm focus:ring-1 focus:ring-navy-900 dark:focus:ring-gold-500 outline-none resize-none h-14 max-h-32 text-navy-900 dark:text-white placeholder-gray-400" 
                              />
                              <button onClick={() => handleSendMessage()} disabled={isLoading} className="absolute right-2 top-2 p-2 bg-navy-900 dark:bg-gold-600 text-white rounded-md hover:bg-navy-800 dark:hover:bg-gold-700">
                                  <ArrowRight size={16} />
                              </button>
                          </div>
                      </div>
                  </div>
              )}

              {activeTab === 'tools' && (
                  <div className="flex-1 flex flex-col bg-gray-50 dark:bg-navy-950 min-h-0">
                      <div className="p-2 bg-white dark:bg-navy-900 border-b border-gray-200 dark:border-navy-700 flex gap-2 justify-start overflow-x-auto">
                          <button 
                            onClick={() => setToolsMode('smart_context')} 
                            className={`px-3 py-1 text-xs rounded-full border transition-all whitespace-nowrap flex items-center gap-1 ${toolsMode === 'smart_context' ? 'bg-gold-50 border-gold-200 text-gold-700 dark:bg-gold-900/20 dark:border-gold-700 dark:text-gold-400 font-bold' : 'bg-white dark:bg-navy-800 border-gray-200 dark:border-navy-700 text-gray-500 dark:text-gray-400'}`}
                          >
                              <Scale size={12}/> Contexto
                          </button>
                          <button 
                            onClick={() => setToolsMode('doc_chat')} 
                            className={`px-3 py-1 text-xs rounded-full border transition-all whitespace-nowrap flex items-center gap-1 ${toolsMode === 'doc_chat' ? 'bg-purple-50 border-purple-200 text-purple-700 dark:bg-purple-900/20 dark:border-purple-700 dark:text-purple-400 font-bold' : 'bg-white dark:bg-navy-800 border-gray-200 dark:border-navy-700 text-gray-500 dark:text-gray-400'}`}
                          >
                              <MessageSquare size={12}/> Chat Doc
                          </button>
                          <button 
                            onClick={() => setToolsMode('web_search')} 
                            className={`px-3 py-1 text-xs rounded-full border transition-all whitespace-nowrap flex items-center gap-1 ${toolsMode === 'web_search' ? 'bg-blue-50 border-blue-200 text-blue-700 dark:bg-blue-900/20 dark:border-blue-700 dark:text-blue-400 font-bold' : 'bg-white dark:bg-navy-800 border-gray-200 dark:border-navy-700 text-gray-500 dark:text-gray-400'}`}
                          >
                              <Globe size={12}/> Web
                          </button>
                          <button 
                            onClick={() => setToolsMode('notes')} 
                            className={`px-3 py-1 text-xs rounded-full border transition-all whitespace-nowrap flex items-center gap-1 ${toolsMode === 'notes' ? 'bg-gray-100 border-gray-300 text-gray-800 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200 font-bold' : 'bg-white dark:bg-navy-800 border-gray-200 dark:border-navy-700 text-gray-500 dark:text-gray-400'}`}
                          >
                              <Notebook size={12}/> Notas ({scratchpadNotes.length})
                          </button>
                      </div>

                      {toolsMode === 'smart_context' && (
                          <div className="flex-1 flex flex-col overflow-y-auto p-4">
                              {!smartContextData ? (
                                  <div className="flex flex-col items-center justify-center h-64 text-center">
                                      <Scale size={48} className="text-gray-300 dark:text-navy-700 mb-4" />
                                      <h3 className="text-navy-900 dark:text-white font-bold mb-2">Análisis Inteligente del Caso</h3>
                                      <p className="text-xs text-gray-500 dark:text-gray-400 max-w-xs mb-6">
                                          Detecta leyes, principios doctrinales y jurisprudencia aplicable al contexto específico.
                                      </p>
                                      <button 
                                        onClick={handleAnalyzeContext} 
                                        disabled={loadingContext}
                                        className="bg-navy-900 dark:bg-gold-600 text-white px-6 py-2 rounded-lg text-sm font-bold hover:bg-navy-800 dark:hover:bg-gold-700 shadow-md flex items-center gap-2"
                                      >
                                          {loadingContext ? <Loader2 size={16} className="animate-spin"/> : <Sparkles size={16}/>}
                                          Analizar Documento Ahora
                                      </button>
                                  </div>
                              ) : (
                                  <div className="space-y-6">
                                      <div className="bg-white dark:bg-navy-800 p-4 rounded-xl shadow-sm border border-gold-100 dark:border-navy-700">
                                          <div className="flex justify-between items-start mb-2">
                                              <span className="text-[10px] font-bold uppercase text-gold-600 dark:text-gold-400 tracking-wider">Naturaleza</span>
                                              <button onClick={() => setSmartContextData(null)} className="text-gray-400 hover:text-red-500"><X size={14}/></button>
                                          </div>
                                          <h3 className="font-serif text-lg text-navy-900 dark:text-white font-bold">{smartContextData.legal_nature || 'Indeterminado'}</h3>
                                          <p className="text-xs text-gray-600 dark:text-gray-300 mt-2 italic">"{smartContextData.summary}"</p>
                                      </div>

                                      <div>
                                          <h4 className="font-bold text-gray-500 dark:text-gray-400 text-xs mb-3 uppercase tracking-wider">Leyes Aplicables & Argumentación</h4>
                                          <div className="space-y-3">
                                              {smartContextData.applicable_laws?.map((law: any, i: number) => (
                                                  <div key={i} className="bg-white dark:bg-navy-800 p-3 rounded border border-gray-200 dark:border-navy-700">
                                                      <div className="flex justify-between items-start">
                                                          <div className="text-xs font-bold text-blue-700 dark:text-blue-400">{law.name} - {law.article}</div>
                                                          {law.url && (
                                                              <a href={law.url} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-blue-600"><ExternalLink size={12}/></a>
                                                          )}
                                                      </div>
                                                      {law.content && (
                                                          <div className="mt-2 bg-gray-50 dark:bg-navy-900 p-2 rounded text-[10px] text-gray-600 dark:text-gray-400 italic font-serif border-l-2 border-gray-300">
                                                              "{law.content}"
                                                          </div>
                                                      )}
                                                      {law.argumentative_application && (
                                                          <div className="mt-2 text-[11px] text-navy-800 dark:text-gray-200">
                                                              <span className="font-bold text-gold-600 dark:text-gold-500">Aplicación:</span> {law.argumentative_application}
                                                          </div>
                                                      )}
                                                      <div className="flex gap-2 mt-2">
                                                          <button onClick={() => addToNotes('law', `${law.name} ${law.article}`, law.content || law.argumentative_application)} className="flex-1 w-full text-center text-[10px] text-gray-400 hover:text-navy-900 border border-dashed border-gray-200 rounded py-1">
                                                              + Nota
                                                          </button>
                                                          <button onClick={() => handleSmartIncorporate(`${law.name} ${law.article}: ${law.content || law.argumentative_application}`, 'law')} className="flex-1 w-full text-center text-[10px] bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 hover:bg-blue-100 rounded py-1 flex items-center justify-center gap-1">
                                                              <Feather size={10}/> Incorporar (Argumento)
                                                          </button>
                                                      </div>
                                                  </div>
                                              ))}
                                          </div>
                                      </div>

                                      <div>
                                          <h4 className="font-bold text-gray-500 dark:text-gray-400 text-xs mb-3 uppercase tracking-wider">Principios & Doctrina Semántica</h4>
                                          <div className="space-y-3">
                                              {smartContextData.principles_doctrine?.map((doc: any, i: number) => (
                                                  <div key={i} className="bg-white dark:bg-navy-800 p-3 rounded border border-gray-200 dark:border-navy-700">
                                                      <div className="text-xs font-bold text-purple-700 dark:text-purple-400 mb-1">{doc.name}</div>
                                                      <p className="text-[11px] text-gray-600 dark:text-gray-300 leading-relaxed">{doc.application}</p>
                                                      <div className="flex gap-2 mt-2">
                                                          <button onClick={() => addToNotes('doctrine', doc.name, doc.application)} className="flex-1 text-center text-[10px] text-gray-400 hover:text-purple-700 border border-dashed border-gray-200 rounded py-1">
                                                              + Nota
                                                          </button>
                                                          <button onClick={() => handleSmartIncorporate(doc.application, 'doctrine')} className="flex-1 text-center text-[10px] bg-purple-50 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 hover:bg-purple-100 rounded py-1 flex items-center justify-center gap-1">
                                                              <Feather size={10}/> Incorporar
                                                          </button>
                                                      </div>
                                                  </div>
                                              ))}
                                          </div>
                                      </div>

                                      <div>
                                          <h4 className="font-bold text-gray-500 dark:text-gray-400 text-xs mb-3 uppercase tracking-wider">Criterios Jurisprudenciales (SCJN)</h4>
                                          <div className="space-y-3">
                                              {smartContextData.jurisprudence_criteria?.map((jur: any, i: number) => {
                                                  const searchQuery = jur.registro ? jur.registro : jur.search_term || jur.rubro;
                                                  const searchUrl = `https://bj.scjn.gob.mx/busqueda?q=${encodeURIComponent(searchQuery)}`;
                                                  
                                                  return (
                                                      <div key={i} className="bg-white dark:bg-navy-800 p-3 rounded border border-gray-200 dark:border-navy-700">
                                                          <div className="flex justify-between items-start mb-1">
                                                              <a href={searchUrl} target="_blank" rel="noreferrer" className="text-xs font-bold text-navy-900 dark:text-white hover:text-gold-600 hover:underline block">
                                                                  {jur.rubro}
                                                              </a>
                                                              {jur.registro && <span className="text-[9px] bg-gray-100 dark:bg-navy-700 px-1 rounded text-gray-500">Reg. {jur.registro}</span>}
                                                          </div>
                                                          <p className="text-[10px] text-gray-600 dark:text-gray-400 line-clamp-3 mb-2">{jur.texto}</p>
                                                          <div className="flex gap-2">
                                                              <a href={searchUrl} target="_blank" rel="noreferrer" className="flex-1 text-center text-[10px] bg-navy-50 dark:bg-navy-700 text-navy-700 dark:text-gray-200 rounded py-1 hover:bg-navy-100">
                                                                  Ver en SCJN
                                                              </a>
                                                              <button onClick={() => addToNotes('jurisprudence', jur.rubro, jur.texto)} className="flex-1 text-center text-[10px] border border-gray-200 dark:border-navy-600 text-gray-500 hover:text-navy-900 rounded py-1">
                                                                  + Nota
                                                              </button>
                                                              <button onClick={() => handleSmartIncorporate(`${jur.rubro}\n${jur.texto}\nReg. ${jur.registro}`, 'jurisprudence')} className="flex-1 text-center text-[10px] bg-gold-50 dark:bg-gold-900/30 text-gold-700 dark:text-gold-300 hover:bg-gold-100 rounded py-1 flex items-center justify-center gap-1 font-bold">
                                                                  <Feather size={10}/> Incorporar
                                                              </button>
                                                          </div>
                                                      </div>
                                                  );
                                              })}
                                          </div>
                                      </div>
                                  </div>
                              )}
                          </div>
                      )}

                      {toolsMode === 'doc_chat' && (
                          <div className="flex-1 flex flex-col min-h-0">
                              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                                  {docChatMessages.length === 0 && (
                                      <div className="text-center text-gray-400 mt-10">
                                          <FileSearch size={32} className="mx-auto mb-2 opacity-20"/>
                                          <p className="text-xs">Interroga al documento actual.</p>
                                      </div>
                                  )}
                                  {docChatMessages.map((msg) => (
                                      <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                          <div className={`max-w-[90%] rounded-lg p-3 text-xs shadow-sm ${msg.role === 'user' ? 'bg-purple-600 text-white' : 'bg-white dark:bg-navy-800 border border-gray-200 dark:border-navy-700 text-gray-700 dark:text-gray-200'}`}>
                                              {msg.text}
                                          </div>
                                      </div>
                                  ))}
                                  <div ref={docChatEndRef} />
                              </div>
                              <div className="p-3 bg-white dark:bg-navy-900 border-t border-gray-200 dark:border-navy-700">
                                  <div className="relative flex items-center gap-2">
                                      <input 
                                          value={explorerQuery}
                                          onChange={e => setExplorerQuery(e.target.value)}
                                          onKeyDown={e => e.key === 'Enter' && handleDocChatSend()}
                                          placeholder="Pregunta sobre el texto..."
                                          className="flex-1 bg-gray-50 dark:bg-navy-800 border border-gray-200 dark:border-navy-700 rounded-full px-4 py-2 text-xs focus:outline-none focus:border-purple-400 text-navy-900 dark:text-white"
                                      />
                                      <button onClick={handleDocChatSend} disabled={loadingExplorer} className="p-2 bg-purple-600 text-white rounded-full hover:bg-purple-700">
                                          {loadingExplorer ? <Loader2 size={14} className="animate-spin"/> : <ArrowRight size={14}/>}
                                      </button>
                                  </div>
                              </div>
                          </div>
                      )}

                      {toolsMode === 'web_search' && (
                          <div className="flex-1 flex flex-col min-h-0">
                              <div className="p-4 bg-white dark:bg-navy-900 border-b border-gray-200 dark:border-navy-700">
                                  <div className="relative">
                                       <input 
                                          value={explorerQuery} 
                                          onChange={e => setExplorerQuery(e.target.value)} 
                                          onKeyDown={e => e.key === 'Enter' && handleWebSearch()} 
                                          placeholder="Investigar Jurisprudencia, Doctrina..." 
                                          className="w-full bg-gray-100 dark:bg-navy-800 border border-gray-200 dark:border-navy-700 rounded-lg pl-9 pr-4 py-2 text-sm outline-none focus:ring-1 focus:ring-blue-400 text-navy-900 dark:text-white" 
                                       />
                                       <Globe size={14} className="absolute left-3 top-3 text-gray-400" />
                                       <button onClick={handleWebSearch} disabled={loadingExplorer} className="absolute right-2 top-1.5 text-blue-600 hover:text-blue-800">
                                           {loadingExplorer ? <Loader2 size={16} className="animate-spin"/> : <ArrowRight size={16}/>}
                                       </button>
                                  </div>
                                  <p className="text-[10px] text-gray-400 mt-2">Búsqueda contextualizada en fuentes mexicanas.</p>
                              </div>
                              
                              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                                  {webResult ? (
                                      <div>
                                          <div className="mb-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded border border-blue-100 dark:border-blue-800">
                                              <h4 className="font-bold text-blue-900 dark:text-blue-300 text-xs mb-2">Resumen AI</h4>
                                              <p className="text-[11px] text-gray-700 dark:text-gray-300 leading-relaxed">{webResult.text}</p>
                                              <button onClick={() => handleInsertContent(webResult.text)} className="mt-2 text-[10px] bg-white dark:bg-navy-800 border border-gray-200 dark:border-navy-600 px-2 py-1 rounded text-gray-600 dark:text-gray-300 hover:text-blue-600 flex items-center gap-1">
                                                  <Copy size={10}/> Insertar Resumen
                                              </button>
                                          </div>

                                          <h4 className="font-bold text-gray-500 dark:text-gray-400 text-xs mb-3 uppercase tracking-wider">Resultados Web</h4>
                                          <div className="space-y-3">
                                              {webResult.sources.length > 0 ? webResult.sources.map((s, i) => (
                                                  <div key={i} className="bg-white dark:bg-navy-800 p-3 rounded border border-gray-200 dark:border-navy-700 hover:shadow-sm transition-all flex gap-2">
                                                      <div className="text-xs font-bold text-gray-400 select-none">[{i + 1}]</div>
                                                      <div className="flex-1 min-w-0">
                                                          <a href={s.url} target="_blank" rel="noreferrer" className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline block mb-1 truncate">
                                                              {s.title}
                                                          </a>
                                                          <div className="text-[10px] text-green-700 dark:text-green-500 mb-1 truncate">{s.url}</div>
                                                          <p className="text-[10px] text-gray-600 dark:text-gray-400 line-clamp-2 mb-2">{s.snippet}</p>
                                                          <div className="flex gap-2">
                                                              <button onClick={() => addToNotes('web', s.title, s.snippet + `\nURL: ${s.url}`)} className="flex items-center gap-1 text-[10px] text-gray-500 hover:text-navy-900 dark:hover:text-white bg-gray-50 dark:bg-navy-700 px-2 py-1 rounded border border-gray-200 dark:border-navy-600">
                                                                  <PlusCircle size={10}/> Notas
                                                              </button>
                                                              <button onClick={() => handleInsertContent(`<blockquote>${s.snippet} <br/><strong>Fuente:</strong> <a href="${s.url}">[${i+1}] ${s.title}</a></blockquote>`)} className="flex items-center gap-1 text-[10px] text-blue-600 hover:text-blue-800 bg-blue-50 dark:bg-blue-900/20 px-2 py-1 rounded border border-blue-100 dark:border-blue-800">
                                                                  <FilePenLine size={10}/> Insertar
                                                              </button>
                                                          </div>
                                                      </div>
                                                  </div>
                                              )) : <p className="text-xs text-gray-400 text-center">No se encontraron enlaces directos.</p>}
                                          </div>
                                      </div>
                                  ) : (
                                      <div className="flex flex-col items-center justify-center h-full text-gray-400 opacity-60">
                                          <Globe size={32} className="mb-2 opacity-30"/>
                                          <p className="text-xs">Resultados de búsqueda aparecerán aquí.</p>
                                      </div>
                                  )}
                              </div>
                          </div>
                      )}

                      {toolsMode === 'notes' && (
                          <div className="flex-1 flex flex-col min-h-0">
                              <div className="p-3 bg-white dark:bg-navy-900 border-b border-gray-200 dark:border-navy-700 flex justify-between items-center">
                                  <span className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase">
                                      {selectedNotes.length > 0 ? `${selectedNotes.length} Seleccionadas` : 'Todas las Notas'}
                                  </span>
                                  <div className="flex gap-2">
                                      <button 
                                        onClick={handleRefineNotes}
                                        disabled={selectedNotes.length === 0 || loadingNotes}
                                        className="text-xs bg-purple-600 text-white px-3 py-1.5 rounded flex items-center gap-1 hover:bg-purple-700 disabled:opacity-50"
                                        title="Combinar notas seleccionadas"
                                      >
                                          {loadingNotes ? <Loader2 size={12} className="animate-spin"/> : <GitMerge size={12}/>}
                                      </button>
                                  </div>
                              </div>
                              
                              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                                  {scratchpadNotes.length === 0 ? (
                                      <div className="text-center text-gray-400 mt-10">
                                          <Notebook size={32} className="mx-auto mb-2 opacity-20"/>
                                          <p className="text-xs">Agrega notas desde Contexto o Web.</p>
                                      </div>
                                  ) : (
                                      scratchpadNotes.map((note, idx) => (
                                          <div 
                                            key={note.id} 
                                            className={`p-3 rounded border relative group transition-all cursor-pointer ${selectedNotes.includes(note.id) ? 'bg-blue-50 border-blue-400 ring-1 ring-blue-400' : 'bg-yellow-50 dark:bg-yellow-900/10 border-yellow-200 dark:border-yellow-800'}`}
                                            onClick={() => toggleNoteSelection(note.id)}
                                          >
                                              {selectedNotes.includes(note.id) && <div className="absolute -top-2 -left-2 bg-blue-500 text-white rounded-full p-0.5"><CheckCircle2 size={12}/></div>}
                                              
                                              <button onClick={(e) => {e.stopPropagation(); setScratchpadNotes(prev => prev.filter(n => n.id !== note.id))}} className="absolute top-2 right-2 text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
                                                  <X size={12}/>
                                              </button>
                                              <div className="text-[10px] font-bold uppercase text-yellow-800 dark:text-yellow-500 mb-1">{note.type}</div>
                                              <div className="text-xs font-bold text-gray-800 dark:text-gray-200 mb-1">{note.title}</div>
                                              <p className="text-[10px] text-gray-600 dark:text-gray-400 whitespace-pre-wrap">{note.content}</p>
                                              {note.source && <div className="text-[9px] text-gray-400 mt-2 truncate">{note.source}</div>}
                                              
                                              <div className="mt-2 pt-2 border-t border-yellow-100 dark:border-yellow-800 flex justify-end opacity-0 group-hover:opacity-100 transition-opacity">
                                                  <button 
                                                    onClick={(e) => { e.stopPropagation(); handleSmartIncorporate(note.content, note.type); }}
                                                    className="text-[10px] flex items-center gap-1 text-navy-700 dark:text-gold-400 bg-white dark:bg-navy-800 px-2 py-1 rounded shadow-sm hover:bg-navy-50"
                                                  >
                                                      <Feather size={10} /> Incorporar
                                                  </button>
                                              </div>
                                          </div>
                                      ))
                                  )}
                              </div>

                              <div className="p-3 bg-white dark:bg-navy-900 border-t border-gray-200 dark:border-navy-700">
                                  <p className="text-[10px] text-gray-400 mb-1">Acción con notas seleccionadas:</p>
                                  <div className="flex gap-2">
                                      <input 
                                          value={notesInstruction}
                                          onChange={(e) => setNotesInstruction(e.target.value)}
                                          placeholder="Ej. Resumir e insertar, Comparar..."
                                          className="flex-1 bg-gray-50 dark:bg-navy-800 border border-gray-200 dark:border-navy-700 rounded text-xs px-3 py-2 outline-none focus:ring-1 focus:ring-navy-900 dark:focus:ring-gold-500 text-navy-900 dark:text-white"
                                      />
                                      <button 
                                          onClick={handleProcessAndInsertNotes}
                                          disabled={scratchpadNotes.length === 0 || loadingNotes}
                                          className="bg-navy-900 dark:bg-gold-600 text-white p-2 rounded hover:opacity-90 disabled:opacity-50"
                                          title="Generar e Insertar en el documento"
                                      >
                                          <FilePenLine size={16} />
                                      </button>
                                  </div>
                              </div>
                          </div>
                      )}
                  </div>
              )}
          </div>
      </div>
    </div>
  );
};

export default Workspace;