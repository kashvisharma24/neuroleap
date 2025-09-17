import React, { useState, useEffect } from 'react';

function Reader({ text, settings }) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [highlightedWordIndex, setHighlightedWordIndex] = useState(-1);

  const words = text.split(/\s+/); // Split text into words

  // Clean up speech synthesis on component unmount
  useEffect(() => {
    return () => {
      if (speechSynthesis.speaking) {
        speechSynthesis.cancel();
      }
    };
  }, []);

  const handleSpeak = () => {
    if (isSpeaking) {
      speechSynthesis.cancel();
      setIsSpeaking(false);
      setHighlightedWordIndex(-1);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    
    // Event listener for highlighting words as they are spoken
    utterance.onboundary = (event) => {
        // A simple way to find which word is being spoken
        const charIndex = event.charIndex;
        let wordIndex = 0;
        let cumulativeChars = 0;
        for(let i = 0; i < words.length; i++) {
            if (charIndex >= cumulativeChars && charIndex < cumulativeChars + words[i].length) {
                wordIndex = i;
                break;
            }
            cumulativeChars += words[i].length + 1; // +1 for the space
        }
        setHighlightedWordIndex(wordIndex);
    };

    utterance.onend = () => {
      setIsSpeaking(false);
      setHighlightedWordIndex(-1);
    };

    speechSynthesis.speak(utterance);
    setIsSpeaking(true);
  };

  return (
    <div>
      <div
        className="reader-view"
        style={{
          fontFamily: settings.fontFamily,
          fontSize: `${settings.fontSize}px`,
          lineHeight: settings.lineHeight,
          letterSpacing: `${settings.letterSpacing}px`,
          wordSpacing: `${settings.wordSpacing}px`,
          backgroundColor: settings.backgroundColor,
        }}
      >
        {words.map((word, index) => (
          <span key={index} className={index === highlightedWordIndex ? 'highlight' : ''}>
            {word}{' '}
          </span>
        ))}
      </div>
      <button onClick={handleSpeak} className="tts-button">
        {isSpeaking ? '⏹️ Stop Reading' : '▶️ Read Aloud'}
      </button>
    </div>
  );
}

export default Reader;