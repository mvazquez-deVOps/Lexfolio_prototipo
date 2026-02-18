
import { GoogleGenAI } from "@google/genai";
import { ChatMessage, LegalTemplate, Attachment, LegalSource, AIContextState, SearchMode, ChatForm } from '../types';
import { TEMPLATES } from '../data/templates';
import { SYSTEM_INSTRUCTION } from '../data/constants';

// Safely access process.env to prevent crashes in browser environments
const apiKey = (typeof process !== 'undefined' && process.env && process.env.API_KEY) ? process.env.API_KEY : '';

let aiClient: GoogleGenAI | null = null;

const getClient = () => {
  if (!aiClient) {
    aiClient = new GoogleGenAI({ apiKey });
  }
  return aiClient;
};

export const LEGAL_LOADING_MESSAGES = [
  "Convenciendo al Juez Virtual...",
  "Buscando lagunas legales...",
  "Redactando en Latín (es broma)...",
  "Consultando la Constitución...",
  "Poniéndome la corbata...",
  "Objetando la pregunta...",
  "Calculando honorarios (gratis hoy)...",
  "Revisando jurisprudencia de 1917...",
  "Reforzando los argumentos...",
  "Buscando el sello oficial...",
  "Desempolvando códigos...",
  "Preparando el café virtual...",
  "Citando a Cicerón...",
  "Leyendo la letra chiquita..."
];

const LEGAL_GROUNDING_RULE = `
  ⚖️ FUNDAMENTACIÓN Y MOTIVACIÓN JURÍDICA OBLIGATORIA (MÉXICO):
  Toda respuesta debe basarse en la legislación federal vigente de los Estados Unidos Mexicanos.
  URL: https://www.diputados.gob.mx/LeyesBiblio/index.htm
  NO INVENTES ARTÍCULOS. Si no existe, dilo.
`;

function extractJSON(text: string): any {
  const match = text.match(/```(?:json)?\s*([\s\S]*?)\s*```/i);
  if (match) {
    try { return JSON.parse(match[1]); } catch (e) {}
  }
  const start = text.indexOf('{');
  const end = text.lastIndexOf('}');
  if (start !== -1 && end !== -1) {
    try { return JSON.parse(text.substring(start, end + 1)); } catch (e) {}
  }
  try { return JSON.parse(text); } catch (e) { return null; }
}

// --- CLASSIC WORKSPACE FUNCTIONS ---
export const sendMessageToGemini = async (
  history: ChatMessage[],
  currentDocContent: string,
  systemInstruction: string,
  newMessage: string,
  attachment?: Attachment,
  selectedContext?: string,
  chatOnlyMode: boolean = false
): Promise<{ text: string; suggestedContent?: string; form?: ChatForm }> => {
  
  const client = getClient();
  
  let attachmentInstruction = "";
  if (attachment) {
      attachmentInstruction = `
      ⚠️ CRÍTICO - USO DE REFERENCIA:
      El usuario ha adjuntado un archivo (${attachment.name}). 
      TU PRIORIDAD MÁXIMA ES IMITAR LA ESTRUCTURA, EL FORMATO Y EL ESTILO DE REDACCIÓN DE ESTE ARCHIVO.
      `;
  }

  let modePrompt = "";
  
  if (chatOnlyMode) {
      // STRICT CHAT MODE (No Editing)
      modePrompt = `
      MODO: SOLO CHAT / CONSULTA
      TU OBJETIVO: Responder preguntas sobre el documento o temas legales.
      RESTRICCIÓN: NO generes código JSON. NO intentes reescribir el documento.
      Responde en texto plano (Markdown) amigable.
      
      CONTEXTO DEL DOCUMENTO: """${currentDocContent}"""
      PREGUNTA DEL USUARIO: "${newMessage}"
      `;
  } else if (selectedContext) {
      // EXPLICIT SELECTION EDIT MODE (MAGIC EDIT)
      modePrompt = `
      MODO: EDICIÓN DE SELECCIÓN (MAGIC EDIT / FUNCTIONAL)
      El usuario ha seleccionado un fragmento.
      
      FRAGMENTO SELECCIONADO: """${selectedContext}"""
      INSTRUCCIÓN: "${newMessage}"
      
      TU TAREA:
      1. Reescribe el fragmento cumpliendo la instrucción.
      2. Mantén el tono legal mexicano (formal, preciso).
      3. Devuelve SOLO EL FRAGMENTO HTML MODIFICADO. 
      4. NO uses JSON. NO uses Markdown blocks. NO des explicaciones ("Aquí está el texto..."). SOLO TEXTO RAW.
      `;
  } else {
      // INTUITIVE COPILOT MODE (Auto-detect)
      modePrompt = `
      MODO: COPILOTO INTUITIVO (DETECTAR INTENCIÓN)
      
      CONTEXTO DEL DOCUMENTO ACTUAL: """${currentDocContent}"""
      INSTRUCCIÓN DEL USUARIO: "${newMessage}"
      
      TU TAREA: Analiza la intención del usuario.
      
      CASO 1: RECOLECCIÓN DE DATOS (Interactive Form)
      - Si necesitas información específica (nombres, fechas, cantidades, domicilios) para redactar, NO LO PIDAS EN TEXTO PLANO.
      - Genera un JSON con "request_form".
      - JSON:
      {
        "text": "Texto introductorio breve (ej. 'Para continuar, necesito estos datos...')",
        "request_form": {
           "title": "Datos Requeridos",
           "fields": [
              { "key": "nombre_cliente", "label": "Nombre del Cliente", "type": "text" },
              { "key": "fecha_inicio", "label": "Fecha de Inicio", "type": "date" },
              { "key": "tipo_moneda", "label": "Moneda", "type": "select", "options": ["MXN", "USD"] }
           ]
        }
      }

      CASO 2: EDICIÓN / REDACCIÓN
      - Si el usuario pide un cambio y tienes todo lo necesario.
      - JSON:
      {
        "explanation": "Explicación breve.",
        "updated_text": "EL HTML COMPLETO (O SECCIÓN) MODIFICADO..."
      }
      
      CASO 3: CHAT GENERAL
      - Si es una pregunta o duda. Responde en texto plano (Markdown). NO uses JSON.
      `;
  }

  const fullPrompt = `${LEGAL_GROUNDING_RULE}\n${attachmentInstruction}\n${modePrompt}`;
  const userParts: any[] = [{ text: fullPrompt }];

  // Valid MIME types for Gemini 1.5 / 2.5 models inlineData
  const supportedMimeTypes = [
      'application/pdf', 'image/png', 'image/jpeg', 'image/webp', 'image/heic', 'image/heif',
      'audio/wav', 'audio/mp3', 'audio/aiff', 'audio/aac', 'audio/ogg', 'audio/flac'
  ];

  if (attachment) {
      if (supportedMimeTypes.some(t => attachment.mimeType.includes(t))) {
          userParts.push({ inlineData: { mimeType: attachment.mimeType, data: attachment.data } });
      } else if (attachment.type === 'text') {
          userParts.push({ text: `\n\nCONTENIDO ADJUNTO:\n${attachment.data}` });
      } else {
          console.warn(`Skipping unsupported mime type for AI: ${attachment.mimeType}`);
          userParts.push({ text: `\n\n[Nota: El usuario adjuntó un archivo '${attachment.name}' pero su formato no es soportado visualmente por el modelo. Confía en el texto extraído si lo hay.]` });
      }
  }

  try {
    const response = await client.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [
        ...history.filter(h => h.role !== 'model' || h.text).map(h => ({ role: h.role, parts: [{ text: h.text }] })),
        { role: 'user', parts: userParts }
      ],
      config: { systemInstruction: systemInstruction || "Asistente legal experto.", temperature: 0.3 }
    });

    const rawText = response.text || "Lo siento, no pude procesar la respuesta.";
    
    // Handle MAGIC EDIT (String return)
    if (selectedContext && !rawText.includes('{')) {
        return { text: "Cambio realizado.", suggestedContent: rawText };
    }

    // Attempt to parse JSON
    const parsed = extractJSON(rawText);
    
    if (parsed) {
        if (parsed.request_form) {
            // It represents a Form Request
            return { text: parsed.text || "Por favor completa la siguiente información:", form: parsed.request_form };
        }
        if (parsed.updated_text) {
            // It was an Edit
            const explanation = parsed.explanation || "Aquí tienes la propuesta de cambio.";
            return { text: explanation, suggestedContent: parsed.updated_text };
        }
    }
    
    // It was a Chat or fallback
    return { text: rawText, suggestedContent: undefined };

  } catch (error: any) {
    console.error("Error calling Gemini:", error);
    if (error.message && error.message.includes('Unsupported MIME type')) {
        return { text: "Error: El formato del archivo adjunto no es soportado directamente por la IA. Intenta convertirlo a PDF o Texto." };
    }
    return { text: "Error conectando con el servicio de IA. Por favor verifica tu conexión." };
  }
};

// Used by Workspace Context Tool
export const analyzeLegalCaseContext = async (docContent: string): Promise<any> => {
  const client = getClient();
  
  const prompt = `
  ACTÚA COMO UN MAGISTRADO DE CIRCUITO DEL PODER JUDICIAL FEDERAL DE MÉXICO.
  ANALIZA EL SIGUIENTE TEXTO (DOCUMENTO JURÍDICO):
  """${docContent.substring(0, 25000)}"""

  TU OBJETIVO: GENERAR EL "CONTEXTO DEL ASUNTO" CON RIGOR TÉCNICO Y CERO ALUCINACIONES.

  INSTRUCCIONES DE EXTRACCIÓN:

  1. **LEYES Y APLICACIÓN ARGUMENTATIVA**:
     - NO solo listes artículos.
     - Identifica la Ley Federal y el artículo clave.
     - TRANSCRIBE EL TEXTO LITERAL del artículo para cotejo.
     - **CRÍTICO**: Explica la "Línea de Aplicación" (¿Para qué sirve este artículo en ESTE caso específico?).

  2. **DOCTRINA SEMÁNTICA Y PRINCIPIOS**:
     - NO cites autores al azar si no es estrictamente necesario.
     - Identifica los **PRINCIPIOS GENERALES DEL DERECHO** aplicables a la litis (ej. *Principio de Literalidad* en Mercantil, *Interés Superior del Menor* en Familiar, *Estricto Derecho* vs *Suplencia* en Amparo).
     - Explica cómo ese principio conecta semánticamente con el texto analizado.

  3. **JURISPRUDENCIA FUNCIONAL (NO INVENTAR DATOS)**:
     - **REGLA DE ORO**: Si no estás 100% seguro del Número de Registro Digital, NO LO PONGAS.
     - Es preferible que me des el **RUBRO EXACTO** y el **TEXTO** para que yo lo busque, a que inventes un número.
     - Si citas una Tesis, que sea Jurisprudencia por Reiteración o Contradicción de Tesis fundamental.
     - Genera la URL de búsqueda basada en el RUBRO o el Registro si es certero.

  DEVUELVE SOLO UN JSON CON ESTA ESTRUCTURA:
  {
    "summary": "Síntesis técnica de la naturaleza del asunto (2 líneas).",
    "legal_nature": "Materia (Civil, Mercantil, Penal, etc.)",
    "applicable_laws": [
       { 
         "name": "Nombre Ley", 
         "article": "Art. X", 
         "content": "TEXTO LITERAL DEL ARTÍCULO...",
         "argumentative_application": "Este artículo funda la acción de... / Establece el requisito de...",
         "url": "https://www.diputados.gob.mx/LeyesBiblio/pdf/..." 
       }
    ],
    "principles_doctrine": [
       { 
         "name": "Nombre del Principio (ej. Principio de Literalidad)", 
         "application": "Explicación de cómo este principio rige la interpretación del documento actual." 
       }
    ],
    "jurisprudence_criteria": [
       { 
         "rubro": "RUBRO EXACTO DE LA TESIS",
         "texto": "Resumen del criterio sostenido.",
         "registro": "No. Registro (Opcional, solo si es 100% seguro)",
         "search_term": "Texto clave para buscar en el Semanario"
       }
    ]
  }
  `;

  try {
    const response = await client.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: { responseMimeType: "application/json" }
    });
    return JSON.parse(response.text!);
  } catch (e) {
    console.error("Context analysis failed", e);
    return null;
  }
};

// --- NOTEBOOK SUITE FUNCTIONS ---

const buildSystemPrompt = (aiContext: AIContextState) => 
    SYSTEM_INSTRUCTION.replace('{{ROLE}}', aiContext.role).replace('{{MATTER}}', aiContext.matter);

export const streamChatResponse = async (
  history: string[], 
  message: string, 
  context: string, 
  mode: SearchMode, 
  aiContext: AIContextState, 
  onChunk: (text: string) => void
) => {
  const ai = getClient(); if (!ai) return;
  const sys = `${buildSystemPrompt(aiContext)}\n\nCONTEXTO DOCUMENTAL:\n${context}`;
  const modelName = mode === SearchMode.EXPANDED ? 'gemini-3-pro-preview' : 'gemini-2.5-flash';
  try {
    const config: any = { systemInstruction: sys };
    if (mode === SearchMode.EXPANDED) config.tools = [{ googleSearch: {} }];
    const chat = ai.chats.create({ model: modelName, config });
    const responseStream = await chat.sendMessageStream({ message });
    for await (const chunk of responseStream) if (chunk.text) onChunk(chunk.text);
  } catch (e) { onChunk("\n[Error de conexión AI]"); }
};

// Used by Workspace Explorer (returns structured data)
export const performLegalWebResearch = async (query: string, docContext: string): Promise<{ text: string, sources: Array<{title: string, url: string, snippet: string}> } | null> => {
  const client = getClient();
  if (!client) return null;
  
  try {
    // Context-Aware Research Prompt
    const contextSnippet = docContext.length > 2000 ? docContext.substring(0, 2000) + "..." : docContext;
    
    const prompt = `
    ERES UN INVESTIGADOR JURÍDICO MEXICANO. MODO: BÚSQUEDA RÁPIDA Y EFICAZ.
    
    CONTEXTO BREVE: """${contextSnippet}"""
    CONSULTA: "${query}"
    
    INSTRUCCIONES:
    1. Busca Jurisprudencia (SCJN), Leyes Federales o Doctrina aplicable.
    2. SE CONCISO. No des explicaciones largas, ve al grano.
    3. Retorna lista de fuentes con URLs.
    `;

    const response = await client.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: prompt,
      config: { tools: [{ googleSearch: {} }] }
    });
    
    const text = response.text || "Sin resultados.";
    
    // Better handling of grounding chunks to form a SERP list
    const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks?.map((c: any) => ({
        title: c.web?.title || 'Fuente Web',
        url: c.web?.uri || '#',
        snippet: c.web?.content || 'Referencia detectada.' 
    })) || [];

    return { text, sources };
  } catch (e) {
    console.error(e);
    return null;
  }
};

// Used by Notes Refinement
export const refineNotesWithAI = async (notes: string[]): Promise<string> => {
    const client = getClient();
    const prompt = `
    ACTÚA COMO ABOGADO SENIOR.
    Tengo estas notas sueltas de investigación:
    ${notes.map(n => `- ${n}`).join('\n')}
    
    TAREA: Analízalas, combínalas y genera una sola "Nota Maestra" coherente, lógica y útil para redactar un documento legal. Elimina redundancias y destaca los puntos clave.
    `;
    
    try {
        const response = await client.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt
        });
        return response.text || "No se pudo refinar las notas.";
    } catch (e) {
        return "Error al conectar con IA.";
    }
};

// NEW: SMART INCORPORATION
export const incorporateSmartlyWithAI = async (docContext: string, contentToInsert: string, type: 'jurisprudence' | 'law' | 'doctrine' | 'other'): Promise<string> => {
    const client = getClient();
    const prompt = `
    ROL: SECRETARIO DE ESTUDIO Y CUENTA (SCJN).
    OBJETIVO: INCORPORACIÓN ARGUMENTATIVA INTELIGENTE.
    
    TIENES EL SIGUIENTE DOCUMENTO (HTML):
    """${docContext.substring(0, 5000)}..."""
    
    TIENES ESTE FRAGMENTO PARA INCORPORAR (${type}):
    """${contentToInsert}"""
    
    INSTRUCCIONES CRÍTICAS:
    1. **NO PEGUES EL TEXTO AL AZAR**. Busca el lugar lógico donde debe ir (ej. en el capítulo de "DERECHO", "FUNDAMENTACIÓN", "AGRAVIOS" o cláusulas relacionadas).
    2. **INTEGRACIÓN ARGUMENTATIVA**: Redacta un párrafo conector. No digas "Aquí está la ley". Di: "Lo anterior encuentra sustento en...", "Resulta aplicable al caso concreto...", "Sirve de apoyo el siguiente criterio...".
    
    3. **SI ES JURISPRUDENCIA (SCJN)**:
       - DEBES USAR EL FORMATO OFICIAL DE CITADO:
         *Rubro (Negritas).*
         *Texto.*
         *Datos de Localización (Registro, Instancia, Fuente, etc. si están disponibles).*
       - Si faltan datos, usa el formato estándar de Tesis Aislada o Jurisprudencia.
    
    4. **SI ES LEY**:
       - Cita el artículo y relaciónalo con el hecho (Silogismo: Premisa Mayor).
    
    TAREA FINAL:
    Devuelve el **FRAGMENTO HTML** que debe ser insertado, incluyendo los párrafos conectores y el contenido formateado correctamente (negritas, cursivas, blockquotes).
    
    IMPORTANTE: NO AÑADAS NINGÚN COMENTARIO ("Aquí tienes el texto..."). DEVUELVE SOLAMENTE EL HTML LIMPIO DEL TEXTO A INSERTAR.
    `;

    try {
        const response = await client.models.generateContent({
            model: 'gemini-3-pro-preview',
            contents: prompt
        });
        // Clean formatting just in case
        const rawText = response.text?.replace(/```html/g, '').replace(/```/g, '') || contentToInsert;
        return rawText;
    } catch (e) {
        console.error("Smart incorporation error", e);
        return contentToInsert;
    }
};

// Used by Notebook Studio Panel (returns raw string)
export const performLegalResearch = async (query: string, aiContext?: AIContextState): Promise<string> => {
    const ai = getClient(); if (!ai) return "Error config.";
    try {
        const contextStr = aiContext ? `. Contexto: ${aiContext.matter}` : '';
        const response = await ai.models.generateContent({
            model: 'gemini-3-pro-preview',
            contents: `Investiga: "${query}"${contextStr}.`,
            config: { tools: [{ googleSearch: {} }] }
        });
        return response.text || "Sin resultados.";
    } catch (e) { return "Error investigación."; }
};

export const editWithAI = async (currentText: string, instruction: string, context: string, aiContext: any, selection: string | null = null): Promise<string> => {
    const ai = getClient(); if (!ai) return selection || currentText;
    const role = aiContext?.role || 'Abogado';
    
    let prompt = '';
    if (selection) {
        prompt = `ACTUANDO COMO: ${role}.
        CONTEXTO DEL DOCUMENTO: """${context.substring(0, 1000)}..."""
        
        INSTRUCCIÓN: "${instruction}"
        FRAGMENTO A MODIFICAR: """${selection}"""
        
        TAREA: Devuelve EXCLUSIVAMENTE el nuevo HTML para reemplazar ese fragmento. NO expliques. NO uses markdown. Solo HTML puro.`;
    } else {
        prompt = `ACTUANDO COMO: ${role}. EDITA EL DOCUMENTO: ${currentText} SEGÚN: "${instruction}". Contexto: ${context}. Devuelve solo el HTML resultante.`;
    }

    try {
        const response = await ai.models.generateContent({ model: 'gemini-3-pro-preview', contents: prompt });
        return response.text?.replace(/```html/g, '').replace(/```/g, '') || (selection || currentText);
    } catch (e) { return selection || currentText; }
};

// Legacy Wrappers
export const draftFromSources = async (sources: LegalSource[], instruction: string, currentDoc: string): Promise<{ text: string; draftedContent?: string }> => {
    const srcTxt = sources.map(s => `[${s.title}]: ${s.content}`).join('\n');
    const res = await editWithAI(currentDoc, instruction, srcTxt, { role: 'Editor' }, null);
    return { text: "Documento generado.", draftedContent: res };
};

export const generateTemplateFromPrompt = async (userPrompt: string): Promise<LegalTemplate> => {
  const client = getClient();
  const prompt = `Actúa como Arquitecto Legal. Usuario necesita: "${userPrompt}". ${LEGAL_GROUNDING_RULE}. Genera JSON: {title, description, content(HTML), systemInstruction, category:"Custom"}`;
  const r = await client.models.generateContent({model: 'gemini-2.5-flash', contents: prompt, config: {responseMimeType: "application/json"}});
  const d = JSON.parse(r.text!);
  return { id: `c-${Date.now()}`, title: d.title, description: d.description, category: 'Custom', content: d.content, systemInstruction: d.systemInstruction };
}

export const chatWithWizard = async (history: ChatMessage[], newMessage: string): Promise<string> => {
  const client = getClient();
  const r = await client.models.generateContent({ model: 'gemini-2.5-flash', contents: [...history.map(h => ({role: h.role, parts: [{text: h.text}]})), {role:'user', parts:[{text:newMessage}]}] });
  return r.text || "Ok.";
};

export const generateTemplateFromWizardContext = async (history: ChatMessage[]): Promise<LegalTemplate> => {
  const client = getClient();
  const h = history.map(m => `${m.role}: ${m.text}`).join('\n');
  const r = await client.models.generateContent({ model: 'gemini-2.5-flash', contents: `Genera Doc Final: ${h}. JSON: {title, description, content(HTML), systemInstruction, category:"Custom"}`, config: {responseMimeType: "application/json"} });
  const d = JSON.parse(r.text!);
  return { id: `w-${Date.now()}`, title: d.title, description: d.description, category: 'Custom', content: d.content, systemInstruction: d.systemInstruction };
};

export const getLegalInsights = async (docContent: string, query?: string): Promise<{ suggestions: Array<{ title: string, description: string, contentToInsert: string }> }> => {
   const client = getClient();
   const r = await client.models.generateContent({ model: 'gemini-2.5-flash', contents: `Insights para: ${docContent.substring(0,5000)}. Query: ${query}. JSON: {suggestions:[{title,description,contentToInsert}]}`, config: {responseMimeType: "application/json"} });
   return JSON.parse(r.text!) || {suggestions:[]};
};