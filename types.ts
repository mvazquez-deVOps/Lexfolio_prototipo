
export enum AppView {
  LANDING = 'LANDING',
  LIBRARY = 'LIBRARY',
  INTERVIEW = 'INTERVIEW', // The "Direct Prompt" generation
  WIZARD = 'WIZARD',       // The "Interactive Q&A" generation
  WORKSPACE = 'WORKSPACE', // The classic Editor View
  NOTEBOOK = 'NOTEBOOK',   // New Legal Suite View
  SESSIONS = 'SESSIONS'    // View active session documents
}

export enum TemplateCategory {
  CIVIL = 'Civil',
  PENAL = 'Penal',
  CORPORATE = 'Corporativo',
  LABORAL = 'Laboral',
  MERCANTIL = 'Mercantil'
}

export interface LegalTemplate {
  id: string;
  title: string;
  description: string;
  category: TemplateCategory | 'Custom';
  content: string;
  systemInstruction: string; // Specific instructions for the AI model
}

export interface ChatFormField {
  key: string;
  label: string;
  type: 'text' | 'date' | 'number' | 'select';
  options?: string[]; // For select type
  value?: string;
}

export interface ChatForm {
  title?: string;
  fields: ChatFormField[];
  submitted?: boolean;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
  suggestedContent?: string; // If the AI suggests a document revision
  targetRange?: { from: number; to: number };
  form?: ChatForm; // Interactive form request
}

export interface Attachment {
  type: 'image' | 'text' | 'pdf';
  mimeType: string;
  data: string; // Base64 for binary, string for text
  name: string;
}

// --- NOTEBOOK SUITE TYPES ---

export enum MessageRole { USER = 'user', MODEL = 'model' }
export interface Message { id: string; role: MessageRole; text: string; timestamp: number; }

export interface LegalFile { 
    id: string; 
    name: string; 
    type: 'pdf' | 'audio' | 'url' | 'law' | 'text'; 
    content: string; 
    selected: boolean; 
    source?: string; 
    url?: string; 
}

export interface LegalNote { 
    id: string; 
    content: string; 
    createdAt: number; 
    sourceMsgId?: string; 
}

export interface SearchResult { 
    id: string; 
    title: string; 
    snippet: string; 
    source?: string; 
    url?: string;
}

export interface LegalSource {
    title: string;
    content: string;
    url?: string;
}

export enum RightPanelMode { EDITOR = 'editor', BROWSER = 'browser' }
export enum EditorCommand { RISKS = 'risks', OPINION = 'opinion', BUDGET = 'budget', JURISPRUDENCE = 'jurisprudence', IMPROVE = 'improve' }
export enum SearchMode { STRICT = 'strict', EXPANDED = 'expanded' }

export enum LegalRole { 
    INVESTIGATOR = 'Investigador Jurídico', 
    PLAINTIFF = 'Abogado de la Parte Actora', 
    DEFENDANT = 'Abogado de la Parte Demandada', 
    CORPORATE = 'Abogado Corporativo/Compliance', 
    JUDGE = 'Secretario Proyectista / Juez' 
}

export enum LegalMatter { 
    CIVIL = 'Civil', 
    PENAL = 'Penal', 
    LABORAL = 'Laboral', 
    MERCANTIL = 'Mercantil', 
    FAMILIAR = 'Familiar', 
    AMPARO = 'Amparo', 
    ADMINISTRATIVO = 'Administrativo' 
}

export interface AIContextState { role: LegalRole; matter: LegalMatter; }

export interface Note {
    id: string;
    type: 'law' | 'jurisprudence' | 'doctrine' | 'web';
    title: string;
    content: string;
    source?: string;
}