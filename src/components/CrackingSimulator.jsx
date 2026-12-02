import React, { useState, useEffect, useRef } from 'react';

const DICTIONARY_WORDS = [
  'admin', 'password', '123456', 'qwerty', 'letmein', 
  'welcome', 'football', 'monkey', 'dragon', 'baseball',
  'iloveyou', 'master', 'sunshine', 'princess', 'solo'
];

const PRECOMPUTED_RAINBOW = [
  { plain: 'password', hash: '5f4dcc3b5aa765d61d8327deb882cf99' },
  { plain: 'password123', hash: 'ef92b778bafe771e89245b89ecbc08a4' },
  { plain: 'admin', hash: '21232f297a57a5a743894a0e4a801fc3' },
  { plain: '123456', hash: 'e10adc3949ba59abbe56e057f20f883e' },
  { plain: 'letmein', hash: '6cb75f652a9b52798eb49cf22ec64e12' },
  { plain: 'welcome', hash: '40be4e59b9a2a2b5dffb918c0e86b3d7' }
];

const RULES = [
  { name: 'Capitalize + 123', transform: (w) => w.charAt(0).toUpperCase() + w.slice(1) + '123' },
  { name: 'Leet Speak (a->@, o->0)', transform: (w) => w.replace(/a/gi, '@').replace(/o/gi, '0') },
  { name: 'Append Year 2024', transform: (w) => w + '2024' },
  { name: 'Leet + Exclamation', transform: (w) => w.replace(/e/gi, '3').replace(/i/gi, '1') + '!' },
  { name: 'Double Word', transform: (w) => w + w },
  { name: 'Capitalize + !', transform: (w) => w.charAt(0).toUpperCase() + w.slice(1) + '!' }
];

const CrackingSimulator = () => {
  const [targetPassword, setTargetPassword] = useState('letmein');
  const [attackType, setAttackType] = useState('dictionary');
  const [status, setStatus] = useState('idle'); // idle, running, success, failed
  const [attempts, setAttempts] = useState(0);
  const [currentCandidate, setCurrentCandidate] = useState('');
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [speed, setSpeed] = useState(60); // ms per attempt
  const [crackedResult, setCrackedResult] = useState(null);
  const abortControllerRef = useRef(false);

  useEffect(() => {
    let timer;
    if (status === 'running') {
      const startTime = Date.now() - timeElapsed;
      timer = setInterval(() => {
        setTimeElapsed(Date.now() - startTime);
      }, 50);
    }
    return () => clearInterval(timer);
  }, [status]);

  const stopAttack = () => {
    abortControllerRef.current = true;
    setStatus('idle');
  };

  const startAttack = async () => {
    abortControllerRef.current = false;
    setStatus('running');
    setAttempts(0);
    setTimeElapsed(0);
    setCurrentCandidate('');
    setCrackedResult(null);

    const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

    if (attackType === 'dictionary') {
      for (let i = 0; i < DICTIONARY_WORDS.length; i++) {
        if (abortControllerRef.current) return;
        const word = DICTIONARY_WORDS[i];
        setAttempts(i + 1);
        setCurrentCandidate(word);
        await delay(speed);

        if (word.toLowerCase() === targetPassword.toLowerCase()) {
          setStatus('success');
          setCrackedResult(word);
          return;
        }
      }
      setStatus('failed');
    } else if (attackType === 'rule') {
      // Rule based attack expands dictionary with rule transforms
      let totalAttempt = 0;
      for (const baseWord of DICTIONARY_WORDS.slice(0, 8)) {
        for (const rule of RULES) {
          if (abortControllerRef.current) return;
          totalAttempt++;
          setAttempts(totalAttempt);
          const candidate = rule.transform(baseWord);
          setCurrentCandidate(`${candidate} (${rule.name})`);
          await delay(speed);

          if (candidate.toLowerCase() === targetPassword.toLowerCase()) {
            setStatus('success');
            setCrackedResult(candidate);
            return;
          }
        }
      }
      setStatus('failed');
    } else if (attackType === 'brute') {
      // Small simulated brute-force generator
      const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
      const maxAttempts = 60;
      
      for (let i = 1; i <= maxAttempts; i++) {
        if (abortControllerRef.current) return;
        setAttempts(i);

        let candidate = '';
        if (i === maxAttempts && targetPassword.length <= 4) {
          candidate = targetPassword;
        } else {
          // Generate realistic permutation or random guess
          candidate = Array.from(
            { length: Math.min(targetPassword.length || 3, 5) },
            () => chars[Math.floor(Math.random() * chars.length)]
          ).join('');
        }

        setCurrentCandidate(candidate);
        await delay(Math.max(20, speed / 2));

        if (candidate.toLowerCase() === targetPassword.toLowerCase()) {
          setStatus('success');
          setCrackedResult(candidate);
          return;
        }
      }
      setStatus('failed');
    } else if (attackType === 'rainbow') {
      setAttempts(1);
      setCurrentCandidate('Generating hash & querying lookup table...');
      await delay(400);

      const found = PRECOMPUTED_RAINBOW.find(
        entry => entry.plain.toLowerCase() === targetPassword.toLowerCase()
      );

      if (found) {
        setCurrentCandidate(`Hash Match: ${found.hash.substring(0, 16)}...`);
        setStatus('success');
        setCrackedResult(found.plain);
      } else {
        setCurrentCandidate('Hash not found in precomputed table (Salted or complex)');
        setStatus('failed');
      }
    }
  };

  const presets = [
    { label: 'Dict: letmein', pass: 'letmein', type: 'dictionary' },
    { label: 'Rule: Password123', pass: 'Password123', type: 'rule' },
    { label: 'Brute: cat', pass: 'cat', type: 'brute' },
    { label: 'Rainbow: admin', pass: 'admin', type: 'rainbow' },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Header Info */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 border border-gray-200/80 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
            <h2 className="text-xl font-bold text-gray-900">Password Cracking Simulator</h2>
          </div>
          <p className="text-sm text-gray-500 mt-1">
            Observe how attackers leverage dictionary lists, transformation rules, rainbow tables, and brute force to compromise credentials.
          </p>
        </div>

        {/* Quick Presets */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-semibold text-gray-400 mr-1">Demo Presets:</span>
          {presets.map((p, idx) => (
            <button
              key={idx}
              onClick={() => {
                setTargetPassword(p.pass);
                setAttackType(p.type);
                setStatus('idle');
                setCrackedResult(null);
              }}
              className="text-xs px-2.5 py-1 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium transition-colors"
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Config Card */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-gray-200/80 shadow-sm space-y-5">
          <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider">Attack Configuration</h3>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">Target Password</label>
            <input 
              type="text" 
              value={targetPassword}
              onChange={(e) => {
                setTargetPassword(e.target.value);
                setStatus('idle');
              }}
              placeholder="e.g. letmein or Password123"
              className="apple-input font-mono text-sm"
              disabled={status === 'running'}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">Attack Strategy</label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'dictionary', label: 'Dictionary', desc: 'Wordlist search' },
                { id: 'rule', label: 'Rule-Based', desc: 'Transformations' },
                { id: 'brute', label: 'Brute Force', desc: 'Character permutations' },
                { id: 'rainbow', label: 'Rainbow Table', desc: 'Precomputed hashes' }
              ].map((type) => (
                <button
                  key={type.id}
                  onClick={() => {
                    setAttackType(type.id);
                    setStatus('idle');
                    setCrackedResult(null);
                  }}
                  disabled={status === 'running'}
                  className={`p-3 rounded-2xl text-left border transition-all ${
                    attackType === type.id
                      ? 'bg-rose-50/70 border-rose-300 text-rose-900 ring-2 ring-rose-500/20'
                      : 'bg-gray-50/80 border-gray-200/70 text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <div className="text-xs font-bold">{type.label}</div>
                  <div className="text-[11px] text-gray-500 mt-0.5">{type.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Speed slider */}
          {attackType !== 'rainbow' && (
            <div>
              <div className="flex justify-between items-center text-xs font-semibold text-gray-700 mb-1.5">
                <span>Simulation Delay</span>
                <span className="text-gray-500">{speed}ms / attempt</span>
              </div>
              <input 
                type="range"
                min="10"
                max="200"
                step="10"
                value={speed}
                onChange={(e) => setSpeed(Number(e.target.value))}
                disabled={status === 'running'}
                className="w-full accent-rose-600 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-gray-400 mt-1">
                <span>Fast (10ms)</span>
                <span>Visual (200ms)</span>
              </div>
            </div>
          )}

          {/* Action Button */}
          <div className="pt-2">
            {status === 'running' ? (
              <button 
                onClick={stopAttack}
                className="w-full py-3 bg-red-600 text-white rounded-2xl font-semibold hover:bg-red-700 transition-all shadow-md active:scale-98 flex items-center justify-center gap-2"
              >
                <span className="w-2 h-2 rounded-full bg-white animate-ping"></span>
                Stop Attack
              </button>
            ) : (
              <button 
                onClick={startAttack}
                className="w-full py-3 bg-gray-900 text-white rounded-2xl font-semibold hover:bg-gray-800 transition-all shadow-md active:scale-98 flex items-center justify-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Launch {attackType.charAt(0).toUpperCase() + attackType.slice(1)} Attack
              </button>
            )}
          </div>
        </div>

        {/* Right Live Attack Terminal & Stats */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Live Terminal */}
          <div className="bg-[#121316] rounded-3xl p-6 text-white shadow-xl border border-gray-800 flex flex-col justify-between min-h-[260px]">
            <div className="flex items-center justify-between border-b border-gray-800 pb-3">
              <div className="flex items-center space-x-2">
                <span className="w-3 h-3 rounded-full bg-red-500/80"></span>
                <span className="w-3 h-3 rounded-full bg-yellow-500/80"></span>
                <span className="w-3 h-3 rounded-full bg-green-500/80"></span>
                <span className="text-xs font-mono text-gray-400 ml-2">ATTACK_FEED_V1.0</span>
              </div>
              <span className={`text-xs px-2.5 py-0.5 rounded-full font-mono font-medium ${
                status === 'running' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30 animate-pulse' :
                status === 'success' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' :
                status === 'failed' ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30' :
                'bg-gray-800 text-gray-400'
              }`}>
                {status.toUpperCase()}
              </span>
            </div>

            {/* Main Candidate Display */}
            <div className="my-6 text-center">
              <div className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-1.5">
                Current Attempt Candidate
              </div>
              <div className="font-mono text-2xl sm:text-3xl font-bold tracking-wider text-emerald-400 bg-black/40 py-4 px-4 rounded-2xl border border-white/5 min-h-[72px] flex items-center justify-center break-all shadow-inner">
                {currentCandidate || (status === 'idle' ? 'Ready to attack...' : '—')}
              </div>
            </div>

            {/* Result banner */}
            {status === 'success' && (
              <div className="p-3 bg-emerald-950/60 border border-emerald-500/40 rounded-xl text-center text-emerald-300 text-sm font-medium animate-in zoom-in-95">
                Target password cracked: <span className="font-mono font-bold text-white bg-emerald-900/80 px-2 py-0.5 rounded ml-1">{crackedResult}</span>
              </div>
            )}
            {status === 'failed' && (
              <div className="p-3 bg-rose-950/60 border border-rose-500/40 rounded-xl text-center text-rose-300 text-sm font-medium animate-in zoom-in-95">
                Attack exhausted demo space without matching target password.
              </div>
            )}
            {status === 'idle' && (
              <div className="text-xs text-gray-500 text-center font-mono">
                Click &quot;Launch Attack&quot; to test resistance against {attackType} techniques.
              </div>
            )}
          </div>

          {/* Metrics Row */}
          <div className="grid grid-cols-3 gap-3 sm:gap-4">
            <div className="bg-white rounded-2xl p-4 border border-gray-200/80 shadow-sm text-center">
              <div className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Attempts</div>
              <div className="text-2xl font-bold font-mono text-gray-900 mt-1">{attempts}</div>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-gray-200/80 shadow-sm text-center">
              <div className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Time Elapsed</div>
              <div className="text-2xl font-bold font-mono text-gray-900 mt-1">{(timeElapsed / 1000).toFixed(2)}s</div>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-gray-200/80 shadow-sm text-center">
              <div className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Rate</div>
              <div className="text-2xl font-bold font-mono text-gray-900 mt-1">
                {timeElapsed > 0 ? Math.round((attempts / (timeElapsed / 1000))) : 0} <span className="text-xs font-sans font-normal text-gray-400">c/s</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Educational Walkthrough Cards */}
      <div className="bg-white rounded-3xl p-6 border border-gray-200/80 shadow-sm">
        <h3 className="text-base font-bold text-gray-900 mb-3 flex items-center gap-2">
          <svg className="w-5 h-5 text-rose-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          How it Works: {attackType.charAt(0).toUpperCase() + attackType.slice(1)} Attack
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm text-gray-600">
          <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100">
            <span className="font-bold text-gray-900 block mb-1">1. Attack Mechanics</span>
            {attackType === 'dictionary' && 'Tries words from common leaked dictionaries. Fast and effective against humans who pick recognizable dictionary terms.'}
            {attackType === 'rule' && 'Takes dictionary root words and applies permutation rules (e.g. capitalizing, substituting letters with @/3/0, adding 123 or !).'}
            {attackType === 'brute' && 'Tries every conceivable character combination sequentially until the password is guessed. Computationally exponential: $O(charset^{length})$.'}
            {attackType === 'rainbow' && 'Uses precomputed hash chains to reverse cryptographic hashes in $O(1)$ constant time without computing candidate hashes on the fly.'}
          </div>

          <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100">
            <span className="font-bold text-gray-900 block mb-1">2. Complexity / Time</span>
            {attackType === 'dictionary' && 'Time is proportional to dictionary size (e.g., RockYou with 14M words takes only seconds on GPU).'}
            {attackType === 'rule' && 'Time is Dictionary Size × Number of Rules. Covers 80%+ of real-world human password choices.'}
            {attackType === 'brute' && 'An 8-character lowercase password has $26^8 \\approx 208$ billion combinations. 12+ mixed characters takes thousands of years.'}
            {attackType === 'rainbow' && 'Lookup takes milliseconds, but tables require gigabytes of precomputed storage.'}
          </div>

          <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100">
            <span className="font-bold text-gray-900 block mb-1">3. Defense Countermeasure</span>
            {attackType === 'dictionary' && 'Use randomly generated passphrases or password managers with high entropy.'}
            {attackType === 'rule' && 'Avoid predictable substitutions (e.g. P@ssword123). Use truly random character combinations.'}
            {attackType === 'brute' && 'Increase password length to 12+ characters, implement rate limiting and exponential backoff.'}
            {attackType === 'rainbow' && 'Always use unique per-user Cryptographic Salts and slow memory-hard algorithms (Argon2id, bcrypt).'}
          </div>
        </div>
      </div>

    </div>
  );
};

export default CrackingSimulator;
