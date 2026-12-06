import React from 'react';
import ReactDOM from 'react-dom/client';
import { ArrowLeft } from 'lucide-react';
import ChessSection from './chess/ChessSection.jsx';
import './index.css';

function ChessPage() {
  return (
    <>
      <header className="border-b border-line">
        <div className="container-page flex h-16 items-center justify-between gap-4">
          <a href="/" className="font-display text-2xl font-medium tracking-tight" aria-label="Anees Saheba Guddi, back to portfolio">
            Anees<span className="text-accent">.</span>
          </a>
          <a href="/" className="btn-ghost">
            <ArrowLeft className="h-4 w-4" />
            Back to portfolio
          </a>
        </div>
      </header>
      <main>
        <ChessSection />
      </main>
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ChessPage />
  </React.StrictMode>,
);
