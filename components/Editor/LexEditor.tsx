import React, { useState } from 'react';
import { useEditor, EditorContent, BubbleMenu } from '@tiptap/react';
import { Mark, mergeAttributes } from '@tiptap/core';
import StarterKit from '@tiptap/starter-kit';
import Image from '@tiptap/extension-image';
import Table from '@tiptap/extension-table';
import TableRow from '@tiptap/extension-table-row';
import TableCell from '@tiptap/extension-table-cell';
import TableHeader from '@tiptap/extension-table-header';
import TextAlign from '@tiptap/extension-text-align';
import Underline from '@tiptap/extension-underline';
import Placeholder from '@tiptap/extension-placeholder';
import Typography from '@tiptap/extension-typography';
import FontFamily from '@tiptap/extension-font-family';
import TextStyle from '@tiptap/extension-text-style';
import { Color } from '@tiptap/extension-color';
import { Sparkles, Wand2, Eraser, Expand, ArrowRight, Send } from 'lucide-react';

import Toolbar from './Toolbar';

interface LexEditorProps {
  initialContent: string;
  onUpdate: (content: string) => void;
  onEditorReady: (editor: any) => void;
  onMagicAction?: (action: string, selectedText: string) => void;
  onSendToAssistant?: (text: string) => void;
}

// Custom Extension to preserve the magic-highlight class
const MagicHighlight = Mark.create({
  name: 'magicHighlight',
  parseHTML() {
    return [{ tag: 'span.magic-highlight' }];
  },
  renderHTML({ HTMLAttributes }) {
    return ['span', mergeAttributes(HTMLAttributes, { class: 'magic-highlight' }), 0];
  },
});

const LexEditor: React.FC<LexEditorProps> = ({ initialContent, onUpdate, onEditorReady, onMagicAction, onSendToAssistant }) => {
  const [customMagicPrompt, setCustomMagicPrompt] = useState('');

  const editor = useEditor({
    extensions: [
      StarterKit,
      Image,
      Table.configure({
        resizable: true,
      }),
      TableRow,
      TableHeader,
      TableCell,
      Underline,
      Typography,
      TextStyle,
      FontFamily,
      Color,
      MagicHighlight, // Add custom extension
      TextAlign.configure({
        types: ['heading', 'paragraph'],
      }),
      Placeholder.configure({
        placeholder: 'Escribe o pega tu contenido legal aquí...',
      }),
    ],
    content: initialContent,
    onUpdate: ({ editor }) => {
      const html = editor.getHTML();
      onUpdate(html);
    },
    onCreate: ({ editor }) => {
        onEditorReady(editor);
    },
    editorProps: {
        attributes: {
            class: 'prose prose-sm sm:prose lg:prose-lg xl:prose-xl max-w-none focus:outline-none h-full min-h-[50vh]',
        },
        handleDrop: (view, event, slice, moved) => {
            if (!moved && event.dataTransfer && event.dataTransfer.files && event.dataTransfer.files[0]) {
              const file = event.dataTransfer.files[0];
              if (file.type.startsWith('image/')) {
                  const reader = new FileReader();
                  reader.onload = (e) => {
                      const { schema } = view.state;
                      const coordinates = view.posAtCoords({ left: event.clientX, top: event.clientY });
                      const node = schema.nodes.image.create({ src: e.target?.result });
                      const transaction = view.state.tr.insert(coordinates?.pos || 0, node);
                      view.dispatch(transaction);
                  };
                  reader.readAsDataURL(file);
                  return true; 
              }
            }
            return false;
        }
    },
  });

  // Sync content if it changes externally
  React.useEffect(() => {
      if (editor && initialContent && editor.getHTML() !== initialContent) {
           // Only update if significant difference to avoid cursor jumping, or if empty
           if (Math.abs(editor.getHTML().length - initialContent.length) > 10 || initialContent === '<p></p>') {
               editor.commands.setContent(initialContent);
           }
      }
  }, [initialContent, editor]);

  if (!editor) {
    return null;
  }

  const handleMagicClick = (instruction: string) => {
      const { from, to } = editor.state.selection;
      const text = editor.state.doc.textBetween(from, to);
      if (onMagicAction && text) {
          onMagicAction(instruction, text);
      }
  };

  const handleCustomMagic = () => {
      if (!customMagicPrompt.trim()) return;
      const { from, to } = editor.state.selection;
      const text = editor.state.doc.textBetween(from, to);
      if (onMagicAction && text) {
          onMagicAction(customMagicPrompt, text);
          setCustomMagicPrompt('');
      }
  };

  const handleSendSelection = () => {
      const { from, to } = editor.state.selection;
      const text = editor.state.doc.textBetween(from, to);
      if (onSendToAssistant && text) {
          onSendToAssistant(text);
      }
  };

  return (
    <div className="flex flex-col h-full bg-white overflow-hidden relative">
      <Toolbar editor={editor} />
      
      {/* MAGIC MENU - FLOATING BAR */}
      {editor && (
          <BubbleMenu className="bg-navy-900 text-white rounded-full shadow-2xl flex flex-col items-center gap-1 p-1.5 z-50 animate-fade-in-up border border-gold-500/30 max-w-md" tippyOptions={{ duration: 100, interactive: true }} editor={editor}>
              <div className="flex items-center gap-1 w-full">
                  <div className="px-2 flex items-center gap-1 border-r border-white/20 pr-2 shrink-0">
                      <Sparkles size={14} className="text-gold-400" />
                      <span className="text-[10px] font-bold uppercase tracking-wider text-gold-100">Magic</span>
                  </div>
                  
                  <input 
                    type="text" 
                    value={customMagicPrompt}
                    onChange={(e) => setCustomMagicPrompt(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleCustomMagic()}
                    placeholder="Instrucción..."
                    className="bg-navy-800 text-white text-xs px-2 py-1 rounded border border-navy-700 focus:border-gold-500 outline-none w-32 focus:w-48 transition-all placeholder-gray-500"
                  />
                  <button onClick={handleCustomMagic} className="p-1 hover:bg-white/10 rounded text-gold-400"><ArrowRight size={12}/></button>

                  <div className="h-4 w-px bg-white/20 mx-1"></div>

                  <button onClick={() => handleMagicClick('Reescribir formalmente')} title="Reescribir Formal" className="p-1.5 hover:bg-white/10 rounded text-white transition-colors">
                      <Wand2 size={14} />
                  </button>
                  <button onClick={() => handleMagicClick('Expandir con fundamentación')} title="Expandir" className="p-1.5 hover:bg-white/10 rounded text-white transition-colors">
                      <Expand size={14} />
                  </button>
                  <button onClick={() => handleMagicClick('Resumir')} title="Resumir" className="p-1.5 hover:bg-white/10 rounded text-white transition-colors">
                      <Eraser size={14} />
                  </button>
                  
                  <div className="h-4 w-px bg-white/20 mx-1"></div>
                  
                  <button onClick={handleSendSelection} title="Enviar al Asistente" className="p-1.5 bg-gold-600 hover:bg-gold-500 rounded text-white transition-colors shadow-sm">
                      <Send size={12} />
                  </button>
              </div>
          </BubbleMenu>
      )}

      <div className="flex-1 overflow-y-auto flex justify-center p-8 md:p-12" onClick={() => editor.chain().focus().run()}>
         {/* Continuous white canvas feel */}
         <div className="w-full max-w-5xl min-h-full mx-auto relative">
            <EditorContent editor={editor} />
         </div>
      </div>

      <div className="bg-gray-50 border-t border-gray-200 px-4 py-1 text-[10px] text-gray-500 flex justify-between">
          <span>LexFolio Editor v3.5 | Duarte-Aupart Abogados S.C.</span>
          <span>Jurisdicción: México</span>
      </div>
    </div>
  );
};

export default LexEditor;