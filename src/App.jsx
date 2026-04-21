import React from 'react';
import './styles.css';
import DogFinder from './components/DogFinder';
import JokeGenerator from './components/JokeGenerator';
import RandomUser from './components/RandomUser';
import JsonPlaceholder from './components/JsonPlaceholder';

function App() {
  return (
    <div className="app-container">
      <div className="bg-blobs">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
      </div>

      <header>
        <h1>Public API Playground</h1>
        <p>A modular React application exploring various public endpoints.</p>
      </header>

      <main className="grid">
        <DogFinder />
        <JokeGenerator />
        <RandomUser />
        <JsonPlaceholder />
      </main>

      <footer style={{ textAlign: 'center', padding: '4rem 1rem', color: '#94a3b8', fontSize: '0.9rem' }}>
        <p>&copy; 2026 Public API Playground. Built with React & Vite.</p>
      </footer>
    </div>
  );
}

export default App;
