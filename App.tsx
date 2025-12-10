import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { Home, About, Programs, Volunteer, Donate, Gallery, Contact } from './components/Pages';
import { ChatBot } from './components/ChatBot';
import { ViewState, AccessibilityState } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('HOME');
  const [a11y, setA11y] = useState<AccessibilityState>({
    highContrast: false,
    largeText: false,
  });

  const renderView = () => {
    switch (currentView) {
      case 'HOME': return <Home onNavigate={setCurrentView} />;
      case 'ABOUT': return <About />;
      case 'PROGRAMS': return <Programs />;
      case 'VOLUNTEER': return <Volunteer />;
      case 'DONATE': return <Donate />;
      case 'GALLERY': return <Gallery />;
      case 'CONTACT': return <Contact />;
      default: return <Home onNavigate={setCurrentView} />;
    }
  };

  return (
    <>
      <Layout currentView={currentView} onNavigate={setCurrentView} a11y={a11y} setA11y={setA11y}>
        {renderView()}
      </Layout>
      <ChatBot />
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.5s ease-out forwards;
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.5s ease-out forwards;
        }
      `}</style>
    </>
  );
};

export default App;