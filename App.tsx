
import React, { useState } from 'react';
import Landing from './components/Landing';
import TemplateLibrary from './components/TemplateLibrary';
import Workspace from './components/Workspace';
import Interview from './components/Interview';
import LegalWizard from './components/LegalWizard';
import LegalNotebook from './components/LegalNotebook';
import SessionList from './components/SessionList';
import { AppView, LegalTemplate, Attachment } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.LANDING);
  const [selectedTemplate, setSelectedTemplate] = useState<LegalTemplate | null>(null);
  const [interviewPrompt, setInterviewPrompt] = useState<string>('');
  const [initialAttachment, setInitialAttachment] = useState<Attachment | null>(null);
  
  // Track documents created in this session
  const [sessionDocuments, setSessionDocuments] = useState<LegalTemplate[]>([]);

  const addToSession = (template: LegalTemplate) => {
    setSessionDocuments(prev => {
        // Avoid duplicates based on ID
        const exists = prev.find(t => t.id === template.id);
        if (exists) return prev;
        return [template, ...prev];
    });
  };

  // REAL-TIME AUTO SAVE
  const handleUpdateDocument = (id: string, newContent: string) => {
      // Update the session storage
      setSessionDocuments(prev => prev.map(doc => 
          doc.id === id ? { ...doc, content: newContent } : doc
      ));
      
      // Update the currently active template in view
      if (selectedTemplate?.id === id) {
          setSelectedTemplate(prev => prev ? { ...prev, content: newContent } : null);
      }
  };

  const handleTemplateSelect = (template: LegalTemplate) => {
    setSelectedTemplate(template);
    setInitialAttachment(null);
    setCurrentView(AppView.WORKSPACE);
    addToSession(template);
  };

  const handleStartInterview = (prompt: string) => {
    setInterviewPrompt(prompt);
    setCurrentView(AppView.INTERVIEW);
  };

  const handleWizardComplete = (template: LegalTemplate) => {
    setSelectedTemplate(template);
    setInitialAttachment(null);
    setCurrentView(AppView.WORKSPACE);
    addToSession(template);
  };

  const handleInterviewComplete = (template: LegalTemplate) => {
    setSelectedTemplate(template);
    setInitialAttachment(null);
    setCurrentView(AppView.WORKSPACE);
    addToSession(template);
  };

  const handleCreateBlank = () => {
      const newTemplate = {
          id: `blank-${Date.now()}`,
          title: 'Documento Sin Título',
          description: 'Documento iniciado desde cero.',
          category: 'Custom' as const,
          content: '',
          systemInstruction: 'Actúa como un asistente de redacción legal. El documento está en blanco. NO asumas qué quiere el usuario. PREGUNTA qué desea redactar antes de generar texto.'
      };
      setSelectedTemplate(newTemplate);
      setInitialAttachment(null);
      setCurrentView(AppView.WORKSPACE);
      addToSession(newTemplate);
  };

  const handleLoadFile = (title: string, content: string, attachment?: Attachment) => {
      const newTemplate = {
          id: `file-${Date.now()}`,
          title: title,
          description: 'Archivo importado localmente.',
          category: 'Custom' as const,
          content: content, // If attachment is present, this might be empty initially
          systemInstruction: 'Actúa como un asistente legal. El usuario ha cargado un archivo existente. Ayúdalo a editar, revisar o expandir este contenido.'
      };
      setSelectedTemplate(newTemplate);
      if (attachment) {
          setInitialAttachment(attachment);
      } else {
          setInitialAttachment(null);
      }
      setCurrentView(AppView.WORKSPACE);
      addToSession(newTemplate);
  };

  return (
    <div className="h-screen w-screen font-sans text-slate-900 bg-notebook-bg">
      {currentView === AppView.LANDING && (
        <Landing 
          onChangeView={setCurrentView} 
          onSelectTemplate={handleTemplateSelect}
          onStartInterview={handleStartInterview}
          onCreateBlank={handleCreateBlank}
          onLoadFile={handleLoadFile}
        />
      )}

      {currentView === AppView.LIBRARY && (
        <TemplateLibrary 
          onSelectTemplate={handleTemplateSelect}
          onBack={() => setCurrentView(AppView.LANDING)}
        />
      )}

      {/* New Session List View */}
      {currentView === AppView.SESSIONS && (
        <SessionList
          documents={sessionDocuments}
          onSelectDocument={handleTemplateSelect}
          onBack={() => setCurrentView(AppView.LANDING)}
        />
      )}

      {currentView === AppView.INTERVIEW && (
        <Interview 
          initialPrompt={interviewPrompt}
          onComplete={handleInterviewComplete}
          onCancel={() => setCurrentView(AppView.LANDING)}
        />
      )}

      {currentView === AppView.WIZARD && (
        <LegalWizard 
          onComplete={handleWizardComplete}
          onCancel={() => setCurrentView(AppView.LANDING)}
        />
      )}

      {currentView === AppView.WORKSPACE && selectedTemplate && (
        <Workspace 
          template={selectedTemplate}
          initialAttachment={initialAttachment}
          onBack={() => setCurrentView(AppView.LANDING)}
          onUpdateTemplate={handleUpdateDocument}
        />
      )}

      {currentView === AppView.NOTEBOOK && (
        <LegalNotebook 
          onBack={() => setCurrentView(AppView.LANDING)}
        />
      )}
    </div>
  );
};

export default App;
