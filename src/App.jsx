import React, { useState } from 'react';
import './App.css';
import Header from './components/header.jsx';
import Controls from './components/controls.jsx';
import Reader from './components/reader.jsx';
import Game from './components/game.jsx';

function App() {
  const [text, setText] = useState(
    'Dyslexia is a specific learning disorder of neurobiological origin. It is not related to intelligence. The core of the challenge lies in processing the phonological components of language. This manifests as inaccurate and non-fluent word recognition.'
  );

  const [settings, setSettings] = useState({
    fontFamily: "'OpenDyslexic', sans-serif",
    fontSize: 22,
    lineHeight: 1.8,
    letterSpacing: 2,
    wordSpacing: 4,
    backgroundColor: '#0d0b14', // Dark background for reader
  });

  const [activeView, setActiveView] = useState('reader');

  const handleSettingsChange = (settingName, value) => {
    setSettings(prevSettings => ({
      ...prevSettings,
      [settingName]: value,
    }));
  };

  return (
    <div className="App">
      {/* Animated Background Elements */}
      <div className="stars"></div>
      <div className="twinkling"></div>
      
      {/* ADD THESE METEOR DIVS */}
      <div className="meteor meteor-1"></div>
      <div className="meteor meteor-2"></div>
      <div className="meteor meteor-3"></div>
      <div className="meteor meteor-4"></div>

      <Header />

      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <button className="game-button" onClick={() => setActiveView('reader')}>Reader</button>
        <button className="game-button" onClick={() => setActiveView('game')}>Skill Game</button>
      </div>

      <div className="main-content">
        <Controls settings={settings} onSettingsChange={handleSettingsChange} />
        <div className="content-container">
          {activeView === 'reader' ? (
            <>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                rows="5"
                style={{ width: '100%', marginBottom: '1rem', padding: '0.5rem', fontSize: '1rem' }}
                placeholder="Paste your text here..."
              />
              <Reader text={text} settings={settings} />
            </>
          ) : (
            <Game />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
