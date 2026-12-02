import React, { useState, useRef } from 'react';

const MORSE_MAP = {
  'A': '.-', 'B': '-...', 'C': '-.-.', 'D': '-..', 'E': '.', 'F': '..-.',
  'G': '--.', 'H': '....', 'I': '..', 'J': '.---', 'K': '-.-', 'L': '.-..',
  'M': '--', 'N': '-.', 'O': '---', 'P': '.--.', 'Q': '--.-', 'R': '.-.',
  'S': '...', 'T': '-', 'U': '..-', 'V': '...-', 'W': '.--', 'X': '-..-',
  'Y': '-.--', 'Z': '--..', '0': '-----', '1': '.----', '2': '..---',
  '3': '...--', '4': '....-', '5': '.....', '6': '-....', '7': '--...',
  '8': '---..', '9': '----.', ' ': '/'
};

const REVERSE_MORSE_MAP = Object.entries(MORSE_MAP).reduce((acc, [char, morse]) => {
  acc[morse] = char;
  return acc;
}, {});

const MorseCode = () => {
  const [textInput, setTextInput] = useState('SECURITY IS NOT ENCODING');
  const [morseInput, setMorseInput] = useState('... . -.-. ..- .-. .. - -.-- / .. ... / -. --- - / . -. -.-. --- -.. .. -. --.');
  const [isPlaying, setIsPlaying] = useState(false);
  const [copiedText, setCopiedText] = useState(false);
  const [copiedMorse, setCopiedMorse] = useState(false);
  const stopAudioRef = useRef(false);

  const handleTextChange = (e) => {
    const raw = e.target.value;
    setTextInput(raw);
    
    const converted = raw
      .toUpperCase()
      .split('')
      .map(char => MORSE_MAP[char] || char)
      .join(' ');
      
    setMorseInput(converted);
  };

  const handleMorseChange = (e) => {
    const morse = e.target.value;
    setMorseInput(morse);
    
    const converted = morse
      .split(' ')
      .map(code => REVERSE_MORSE_MAP[code] || (code === '/' ? ' ' : code))
      .join('');
      
    setTextInput(converted);
  };

  const playMorseSound = async () => {
    if (isPlaying) {
      stopAudioRef.current = true;
      setIsPlaying(false);
      return;
    }

    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      stopAudioRef.current = false;
      setIsPlaying(true);

      const dotDuration = 80; // ms
      const dashDuration = dotDuration * 3;
      const elementPause = dotDuration;
      const letterPause = dotDuration * 3;
      const wordPause = dotDuration * 7;

      const playTone = (duration) => {
        return new Promise(resolve => {
          if (stopAudioRef.current) return resolve();
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.value = 650; // Hz
          gain.gain.setValueAtTime(0.15, ctx.currentTime);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start();

          setTimeout(() => {
            gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.02);
            setTimeout(() => {
              osc.stop();
              osc.disconnect();
              resolve();
            }, 20);
          }, duration);
        });
      };

      const delay = (ms) => new Promise(r => setTimeout(r, ms));

      const symbols = morseInput.trim().split('');
      for (let i = 0; i < symbols.length; i++) {
        if (stopAudioRef.current) break;
        const sym = symbols[i];

        if (sym === '.') {
          await playTone(dotDuration);
          await delay(elementPause);
        } else if (sym === '-') {
          await playTone(dashDuration);
          await delay(elementPause);
        } else if (sym === ' ') {
          await delay(letterPause);
        } else if (sym === '/') {
          await delay(wordPause);
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsPlaying(false);
    }
  };

  const copyToClipboard = (type) => {
    if (type === 'text') {
      navigator.clipboard.writeText(textInput);
      setCopiedText(true);
      setTimeout(() => setCopiedText(false), 2000);
    } else {
      navigator.clipboard.writeText(morseInput);
      setCopiedMorse(true);
      setTimeout(() => setCopiedMorse(false), 2000);
    }
  };

  const setPreset = (plain) => {
    setTextInput(plain);
    const converted = plain
      .toUpperCase()
      .split('')
      .map(char => MORSE_MAP[char] || char)
      .join(' ');
    setMorseInput(converted);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Header Info */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 border border-gray-200/80 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
            <h2 className="text-xl font-bold text-gray-900">Morse Code & Encoding Fundamentals</h2>
          </div>
          <p className="text-sm text-gray-500 mt-1">
            Explore live bidirectional Morse translation, hear synthesized audio beeps, and understand why encoding offers zero security.
          </p>
        </div>

        {/* Quick Presets */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-semibold text-gray-400 mr-1">Presets:</span>
          {['SOS', 'PASSWORD', 'ATTACK', 'DEFENSE', 'ANTIGRAVITY'].map((word) => (
            <button
              key={word}
              onClick={() => setPreset(word)}
              className="text-xs px-2.5 py-1 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium transition-colors"
            >
              {word}
            </button>
          ))}
        </div>
      </div>

      {/* Critical Security Warning Card */}
      <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-3xl p-5 shadow-sm">
        <div className="flex items-start gap-3.5">
          <div className="p-2.5 bg-amber-500 text-white rounded-2xl shrink-0 shadow-sm">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-amber-950">Core Security Concept: Encoding ≠ Encryption</h3>
            <p className="text-xs text-amber-900/90 leading-relaxed">
              <strong>Encoding</strong> (Morse, Base64, ASCII, Hex) merely transforms data into another standard format so different systems can communicate. 
              It uses <strong>no secret key</strong> and provides <strong>zero confidentiality</strong>. Anyone with the table can reverse it instantly. 
              <strong> Never use encoding to protect passwords!</strong>
            </p>
          </div>
        </div>
      </div>

      {/* Main Dual Conversion Card */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Plain Text Box */}
        <div className="bg-white rounded-3xl p-6 border border-gray-200/80 shadow-sm space-y-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-500"></span>
              <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wider">Plain Text (Input / Output)</h3>
            </div>
            <button 
              onClick={() => copyToClipboard('text')}
              className="text-xs font-semibold text-gray-500 hover:text-gray-900 transition-colors"
            >
              {copiedText ? 'Copied!' : 'Copy Text'}
            </button>
          </div>

          <textarea
            value={textInput}
            onChange={handleTextChange}
            placeholder="Type plaintext message here..."
            rows={5}
            className="apple-input text-base font-medium resize-none"
          />

          <div className="text-xs text-gray-400">
            Characters: <span className="font-mono text-gray-700 font-bold">{textInput.length}</span>
          </div>
        </div>

        {/* Morse Code Box */}
        <div className="bg-white rounded-3xl p-6 border border-gray-200/80 shadow-sm space-y-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-500"></span>
              <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wider">Morse Code (Dots & Dashes)</h3>
            </div>
            <button 
              onClick={() => copyToClipboard('morse')}
              className="text-xs font-semibold text-gray-500 hover:text-gray-900 transition-colors"
            >
              {copiedMorse ? 'Copied!' : 'Copy Morse'}
            </button>
          </div>

          <textarea
            value={morseInput}
            onChange={handleMorseChange}
            placeholder="Type morse dots (.) and dashes (-) separated by space..."
            rows={5}
            className="apple-input font-mono text-base tracking-widest text-amber-900 bg-amber-50/30 border-amber-200/60 focus:bg-white resize-none"
          />

          <div className="flex items-center justify-between">
            <span className="text-[11px] text-gray-400">
              Note: Letters separated by spaces, words separated by <code className="bg-gray-100 px-1 rounded">/</code>
            </span>

            {/* Audio tone player */}
            <button
              onClick={playMorseSound}
              className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all shadow-sm ${
                isPlaying 
                  ? 'bg-red-600 text-white animate-pulse' 
                  : 'bg-gray-900 hover:bg-gray-800 text-white'
              }`}
            >
              {isPlaying ? (
                <>
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <rect x="6" y="6" width="12" height="12" rx="2" />
                  </svg>
                  Stop Audio
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                  </svg>
                  Play Morse Sound
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Reference Chart Table */}
      <div className="bg-white rounded-3xl p-6 border border-gray-200/80 shadow-sm">
        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">
          International Morse Code Reference Table
        </h3>
        
        <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-9 lg:grid-cols-12 gap-2 text-center">
          {Object.entries(MORSE_MAP).map(([char, code]) => (
            char !== ' ' && (
              <div 
                key={char} 
                onClick={() => setPreset(char)}
                className="p-2 rounded-xl bg-gray-50/80 hover:bg-amber-50 hover:border-amber-200 border border-gray-100 transition-all cursor-pointer group"
              >
                <div className="font-bold text-sm text-gray-900 group-hover:text-amber-900">{char}</div>
                <div className="font-mono text-[11px] text-gray-500 group-hover:text-amber-700 tracking-wider mt-0.5">{code}</div>
              </div>
            )
          ))}
        </div>
      </div>

    </div>
  );
};

export default MorseCode;
