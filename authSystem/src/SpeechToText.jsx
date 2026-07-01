import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './SpeechToText.css';

const SpeechToText = () => {
  const [isListening, setIsListening] = useState(false);
  const [text, setText] = useState('');
  const [recognition, setRecognition] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recog = new SpeechRecognition();
      recog.continuous = true;
      recog.interimResults = true;
      
      recog.onresult = (event) => {
        let currentTranscript = '';
        for (let i = 0; i < event.results.length; i++) {
          currentTranscript += event.results[i][0].transcript;
        }
        setText(currentTranscript);
      };

      recog.onerror = (event) => {
        console.error("Speech recognition error", event.error);
        setIsListening(false);
      };

      recog.onend = () => {
        setIsListening(false);
      }

      setRecognition(recog);
    } else {
      console.warn("Speech recognition not supported in this browser.");
    }
  }, []);

  const toggleListening = () => {
    if (isListening) {
      recognition?.stop();
    } else {
      setText(''); // clear old text on start
      recognition?.start();
      setIsListening(true);
    }
  };

  return (
    <div className="speech-container">
      <div className="speech-card">
        <h2>Speech to Text</h2>
        <div className="text-display">
          {text || "Your speech will appear here..."}
        </div>
        
        <div className="speech-actions">
          <button 
            className={`btn-record ${isListening ? 'listening' : ''}`}
            onClick={toggleListening}
          >
            {isListening ? 'Stop Listening' : 'Start Listening'}
          </button>
          
          <button className="btn-back" onClick={() => navigate('/profile')}>
            Back to Profile
          </button>
        </div>
      </div>
    </div>
  );
};

export default SpeechToText;
