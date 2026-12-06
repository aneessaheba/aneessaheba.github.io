import { useCallback, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Projects from './components/Projects.jsx';
import Experience from './components/Experience.jsx';
import Writing from './components/Writing.jsx';
import Skills from './components/Skills.jsx';
import Contact from './components/Contact.jsx';
import ChatWidget from './components/ChatWidget.jsx';

export default function App() {
  const [chat, setChat] = useState({ open: false, question: null, nonce: 0 });

  // openChat() opens the panel; openChat('...') also asks that question.
  const openChat = useCallback((question) => {
    setChat((c) => ({ open: true, question: typeof question === 'string' ? question : null, nonce: c.nonce + 1 }));
  }, []);
  const closeChat = useCallback(() => setChat((c) => ({ ...c, open: false, question: null })), []);

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-surface focus:px-3 focus:py-2">
        Skip to content
      </a>
      <Navbar onChat={openChat} />
      <main id="main">
        <Hero />
        <Projects />
        <Experience />
        <Writing />
        <Skills />
        <Contact onChat={openChat} />
      </main>
      <ChatWidget open={chat.open} pending={chat} onClose={closeChat} />
    </>
  );
}
