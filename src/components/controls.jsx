import React from 'react';

function Controls({ settings, onSettingsChange }) {
  // A helper function to handle any change
  const handleChange = (e) => {
    const { name, value } = e.target;
    // For sliders, the value is a string, so we convert it to a number
    const newValue = e.target.type === 'range' ? parseFloat(value) : value;
    onSettingsChange(name, newValue);
  };

  return (
    <div className="controls-panel">
      <div className="control-group">
        <label htmlFor="fontFamily">Font Style</label>
        <select id="fontFamily" name="fontFamily" value={settings.fontFamily} onChange={handleChange}>
          <option value="'Open Sans', sans-serif">Standard (Open Sans)</option>
          <option value="'OpenDyslexic', sans-serif">OpenDyslexic</option>
          <option value="'Arial', sans-serif">Arial</option>
          <option value="'Verdana', sans-serif">Verdana</option>
        </select>
      </div>

      <div className="control-group">
        <label htmlFor="fontSize">Font Size: {settings.fontSize}px</label>
        <input type="range" id="fontSize" name="fontSize" min="14" max="48" step="1" value={settings.fontSize} onChange={handleChange} />
      </div>

      <div className="control-group">
        <label htmlFor="lineHeight">Line Spacing: {settings.lineHeight}</label>
        <input type="range" id="lineHeight" name="lineHeight" min="1" max="3" step="0.1" value={settings.lineHeight} onChange={handleChange} />
      </div>
      
      <div className="control-group">
        <label htmlFor="letterSpacing">Letter Spacing: {settings.letterSpacing}px</label>
        <input type="range" id="letterSpacing" name="letterSpacing" min="0" max="10" step="0.5" value={settings.letterSpacing} onChange={handleChange} />
      </div>

      <div className="control-group">
        <label htmlFor="wordSpacing">Word Spacing: {settings.wordSpacing}px</label>
        <input type="range" id="wordSpacing" name="wordSpacing" min="0" max="20" step="1" value={settings.wordSpacing} onChange={handleChange} />
      </div>

      <div className="control-group">
        <label htmlFor="backgroundColor">Background Color</label>
        <input type="color" id="backgroundColor" name="backgroundColor" value={settings.backgroundColor} onChange={handleChange} />
      </div>
    </div>
  );
}

export default Controls;