
import React from 'react';
import { Editor } from '@tiptap/react';

interface ToolbarProps {
  editor: Editor | null;
}

const Toolbar: React.FC<ToolbarProps> = ({ editor }) => {
  if (!editor) return null;

  const addImage = () => {
    const url = window.prompt('URL de la imagen:');
    if (url) {
      editor.chain().focus().setImage({ src: url }).run();
    }
  };

  return (
    <div className="bg-white border-b border-gray-200 p-2 flex flex-wrap items-center gap-1 shadow-sm sticky top-0 z-20 select-none">
      {/* History */}
      <div className="flex gap-1 mr-2 border-r border-gray-200 pr-2">
        <button
          onClick={() => editor.chain().focus().undo().run()}
          disabled={!editor.can().chain().focus().undo().run()}
          className="p-1.5 hover:bg-gray-100 rounded disabled:opacity-30 text-gray-600"
          title="Deshacer"
        >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6"/></svg>
        </button>
        <button
          onClick={() => editor.chain().focus().redo().run()}
          disabled={!editor.can().chain().focus().redo().run()}
          className="p-1.5 hover:bg-gray-100 rounded disabled:opacity-30 text-gray-600"
          title="Rehacer"
        >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 10h-10a8 8 0 00-8 8v2M21 10l-6 6m6-6l-6-6"/></svg>
        </button>
      </div>

      {/* Typography & Headings */}
      <div className="flex gap-1 mr-2 border-r border-gray-200 pr-2">
        <select 
            className="text-xs border border-gray-300 rounded px-1 h-7 outline-none text-gray-700 font-medium"
            onChange={(e) => {
                const val = e.target.value;
                if (val === 'p') editor.chain().focus().setParagraph().run();
                else if (val.startsWith('h')) editor.chain().focus().toggleHeading({ level: parseInt(val[1]) as any }).run();
            }}
            value={editor.isActive('heading', { level: 1 }) ? 'h1' : editor.isActive('heading', { level: 2 }) ? 'h2' : editor.isActive('heading', { level: 3 }) ? 'h3' : 'p'}
        >
            <option value="p">Normal</option>
            <option value="h1">Título 1</option>
            <option value="h2">Título 2</option>
            <option value="h3">Título 3</option>
        </select>

        <button
            onClick={() => editor.chain().focus().setFontFamily('"Playfair Display", serif').run()}
            className={`p-1.5 hover:bg-gray-100 rounded text-xs font-serif ${editor.isActive('textStyle', { fontFamily: '"Playfair Display", serif' }) ? 'bg-gray-200 text-navy-900' : 'text-gray-600'}`}
            title="Serif (Legal)"
        >
            Serif
        </button>
        <button
            onClick={() => editor.chain().focus().setFontFamily('"Inter", sans-serif').run()}
            className={`p-1.5 hover:bg-gray-100 rounded text-xs font-sans ${editor.isActive('textStyle', { fontFamily: '"Inter", sans-serif' }) ? 'bg-gray-200 text-navy-900' : 'text-gray-600'}`}
            title="Sans (Modern)"
        >
            Sans
        </button>
      </div>

      {/* Formatting */}
      <div className="flex gap-1 mr-2 border-r border-gray-200 pr-2">
        <button
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={`p-1.5 hover:bg-gray-100 rounded font-bold w-7 text-center ${editor.isActive('bold') ? 'bg-gray-200 text-navy-900' : 'text-gray-600'}`}
          title="Negrita"
        >
          B
        </button>
        <button
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={`p-1.5 hover:bg-gray-100 rounded italic font-serif w-7 text-center ${editor.isActive('italic') ? 'bg-gray-200 text-navy-900' : 'text-gray-600'}`}
          title="Cursiva"
        >
          I
        </button>
        <button
          onClick={() => editor.chain().focus().toggleUnderline().run()}
          className={`p-1.5 hover:bg-gray-100 rounded underline w-7 text-center ${editor.isActive('underline') ? 'bg-gray-200 text-navy-900' : 'text-gray-600'}`}
          title="Subrayado"
        >
          U
        </button>
        <input
            type="color"
            onInput={event => editor.chain().focus().setColor((event.target as HTMLInputElement).value).run()}
            value={editor.getAttributes('textStyle').color || '#000000'}
            className="w-6 h-6 p-0 border-0 rounded overflow-hidden cursor-pointer mt-1"
            title="Color de texto"
        />
      </div>

      {/* Alignment */}
      <div className="flex gap-1 mr-2 border-r border-gray-200 pr-2">
        <button
          onClick={() => editor.chain().focus().setTextAlign('left').run()}
          className={`p-1.5 hover:bg-gray-100 rounded ${editor.isActive({ textAlign: 'left' }) ? 'bg-gray-200 text-navy-900' : 'text-gray-600'}`}
        >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h10M4 18h16"/></svg>
        </button>
        <button
          onClick={() => editor.chain().focus().setTextAlign('center').run()}
          className={`p-1.5 hover:bg-gray-100 rounded ${editor.isActive({ textAlign: 'center' }) ? 'bg-gray-200 text-navy-900' : 'text-gray-600'}`}
        >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"/></svg>
        </button>
        <button
          onClick={() => editor.chain().focus().setTextAlign('justify').run()}
          className={`p-1.5 hover:bg-gray-100 rounded ${editor.isActive({ textAlign: 'justify' }) ? 'bg-gray-200 text-navy-900' : 'text-gray-600'}`}
        >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"/></svg>
        </button>
      </div>

      {/* Lists */}
      <div className="flex gap-1 mr-2 border-r border-gray-200 pr-2">
        <button
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className={`p-1.5 hover:bg-gray-100 rounded ${editor.isActive('bulletList') ? 'bg-gray-200 text-navy-900' : 'text-gray-600'}`}
        >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"/></svg>
        </button>
        <button
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          className={`p-1.5 hover:bg-gray-100 rounded ${editor.isActive('orderedList') ? 'bg-gray-200 text-navy-900' : 'text-gray-600'}`}
        >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 7h12M7 12h12M7 17h12M3 7h.01M3 12h.01M3 17h.01"/></svg>
        </button>
      </div>

      {/* Insert */}
      <div className="flex gap-1">
        <button
          onClick={() => editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()}
          className="p-1.5 hover:bg-gray-100 rounded text-gray-600"
          title="Insertar Tabla"
        >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M3 14h18m-9-4v8m-7-8v8m14-8v8M5 21h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2z"/></svg>
        </button>
        <button
          onClick={addImage}
          className="p-1.5 hover:bg-gray-100 rounded text-gray-600"
          title="Insertar Imagen"
        >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
        </button>
      </div>

      {/* Table Controls (Conditional) */}
      {editor.isActive('table') && (
          <div className="flex gap-1 ml-2 pl-2 border-l border-gray-200">
               <button onClick={() => editor.chain().focus().addColumnAfter().run()} className="p-1 text-xs text-blue-600 hover:bg-blue-50 rounded">+Col</button>
               <button onClick={() => editor.chain().focus().addRowAfter().run()} className="p-1 text-xs text-blue-600 hover:bg-blue-50 rounded">+Fila</button>
               <button onClick={() => editor.chain().focus().deleteTable().run()} className="p-1 text-xs text-red-600 hover:bg-red-50 rounded">Eliminar</button>
          </div>
      )}
    </div>
  );
};

export default Toolbar;
