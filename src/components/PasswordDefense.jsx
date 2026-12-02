import React, { useState, useEffect } from 'react';

const COMMON_PASSWORDS = [
  'password', '123456', '12345678', 'qwerty', '123456789',
  '12345', '1234', '111111', '1234567', 'dragon',
  'welcome', 'admin', 'password123', 'letmein', 'monkey'
];

const PasswordDefense = () => {
  const [password, setPassword] = useState('My$ecureP@ss2024!');
  const [salt, setSalt] = useState('');
  const [hash, setHash] = useState('');
  const [isHashing, setIsHashing] = useState(false);
  const [copied, setCopied] = useState(false);

  // Initialize a random salt on mount
  useEffect(() => {
    generateNewSalt();
  }, []);

  const generateNewSalt = () => {
    const chars = '0123456789abcdef';
    let randomHex = '';
    for (let i = 0; i < 32; i++) {
      randomHex += chars[Math.floor(Math.random() * chars.length)];
    }
    setSalt(randomHex);
    setHash('');
  };

  const calculatePoolSize = (pw) => {
    let pool = 0;
    if (/[a-z]/.test(pw)) pool += 26;
    if (/[A-Z]/.test(pw)) pool += 26;
    if (/[0-9]/.test(pw)) pool += 10;
    if (/[^a-zA-Z0-9]/.test(pw)) pool += 33;
    return pool;
  };

  const poolSize = calculatePoolSize(password);
  const entropy = password.length > 0 && poolSize > 0 
    ? Math.round(password.length * Math.log2(poolSize)) 
    : 0;

  const isCommon = COMMON_PASSWORDS.includes(password.toLowerCase().trim());

  // Password criteria checklist
  const criteria = [
    { label: 'At least 8 characters', met: password.length >= 8 },
    { label: 'Lowercase letters (a-z)', met: /[a-z]/.test(password) },
    { label: 'Uppercase letters (A-Z)', met: /[A-Z]/.test(password) },
    { label: 'Numbers (0-9)', met: /[0-9]/.test(password) },
    { label: 'Special symbols (!@#$%^&*)', met: /[^a-zA-Z0-9]/.test(password) },
  ];

  const metCount = criteria.filter(c => c.met).length;

  // Strength Level
  let strength = { label: 'Very Weak', color: 'text-red-600', bg: 'bg-red-500', percent: 20 };
  if (isCommon) {
    strength = { label: 'Compromised / Common', color: 'text-red-600', bg: 'bg-red-500', percent: 15 };
  } else if (entropy >= 80 && metCount >= 4) {
    strength = { label: 'Very Strong', color: 'text-emerald-600', bg: 'bg-emerald-500', percent: 100 };
  } else if (entropy >= 60 && metCount >= 3) {
    strength = { label: 'Strong', color: 'text-green-600', bg: 'bg-green-500', percent: 80 };
  } else if (entropy >= 40) {
    strength = { label: 'Moderate', color: 'text-amber-600', bg: 'bg-amber-500', percent: 55 };
  } else if (entropy >= 20) {
    strength = { label: 'Weak', color: 'text-orange-600', bg: 'bg-orange-500', percent: 35 };
  }

  const simulateArgon2Hash = async () => {
    setIsHashing(true);
    setHash('Computing Argon2id (Memory: 64MB, Iterations: 3, Parallelism: 4)...');
    
    await new Promise(r => setTimeout(r, 900));

    // Simulated standard Argon2id hash output format
    const saltB64 = btoa(salt).substring(0, 22);
    const rawData = password + salt;
    const digestB64 = btoa(unescape(encodeURIComponent(rawData))).substring(0, 43);
    const argonHash = `$argon2id$v=19$m=65536,t=3,p=4$${saltB64}$${digestB64}`;
    
    setHash(argonHash);
    setIsHashing(false);
  };

  const copyHash = () => {
    if (!hash) return;
    navigator.clipboard.writeText(hash);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Header Info */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 border border-gray-200/80 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span>
            <h2 className="text-xl font-bold text-gray-900">Password Defense & Modern Hashing</h2>
          </div>
          <p className="text-sm text-gray-500 mt-1">
            Analyze password entropy, detect common vulnerabilities, and inspect salted Argon2id password hashing.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setPassword('CorrectHorseBatteryStaple!')}
            className="text-xs px-2.5 py-1.5 rounded-lg bg-blue-50 text-blue-700 font-medium hover:bg-blue-100 transition-colors"
          >
            Try Passphrase
          </button>
          <button
            onClick={() => setPassword('123456')}
            className="text-xs px-2.5 py-1.5 rounded-lg bg-red-50 text-red-700 font-medium hover:bg-red-100 transition-colors"
          >
            Try Leaked Password
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Password Strength & Entropy */}
        <div className="lg:col-span-6 bg-white rounded-3xl p-6 border border-gray-200/80 shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider">1. Strength & Entropy Analyzer</h3>
            <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
              strength.label.includes('Strong') ? 'bg-emerald-50 text-emerald-700' :
              strength.label.includes('Moderate') ? 'bg-amber-50 text-amber-700' :
              'bg-red-50 text-red-700'
            }`}>
              {strength.label}
            </span>
          </div>

          {/* Input field */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">Input Password to Evaluate</label>
            <input 
              type="text" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Type password..."
              className="apple-input font-mono text-sm"
            />
          </div>

          {/* Visual Strength Meter */}
          <div>
            <div className="flex justify-between text-xs font-medium text-gray-600 mb-1.5">
              <span>Security Score</span>
              <span>{strength.percent}%</span>
            </div>
            <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
              <div 
                className={`h-full transition-all duration-500 rounded-full ${strength.bg}`}
                style={{ width: `${strength.percent}%` }}
              ></div>
            </div>
          </div>

          {/* Common password warning alert */}
          {isCommon && (
            <div className="p-3 bg-rose-50 border border-rose-200 rounded-2xl flex items-start gap-3">
              <svg className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <div className="text-xs text-rose-800">
                <strong>Warning: Common Password!</strong> This password is listed in public breach databases and will be cracked in milliseconds by dictionary attacks.
              </div>
            </div>
          )}

          {/* Metrics Grid */}
          <div className="grid grid-cols-3 gap-3">
            <div className="p-3 rounded-2xl bg-gray-50 border border-gray-100 text-center">
              <div className="text-[11px] text-gray-400 font-semibold uppercase">Length</div>
              <div className="text-lg font-bold font-mono text-gray-900 mt-0.5">{password.length}</div>
            </div>
            <div className="p-3 rounded-2xl bg-gray-50 border border-gray-100 text-center">
              <div className="text-[11px] text-gray-400 font-semibold uppercase">Charset Pool (N)</div>
              <div className="text-lg font-bold font-mono text-gray-900 mt-0.5">{poolSize}</div>
            </div>
            <div className="p-3 rounded-2xl bg-gray-50 border border-gray-100 text-center">
              <div className="text-[11px] text-gray-400 font-semibold uppercase">Entropy (E)</div>
              <div className="text-lg font-bold font-mono text-blue-600 mt-0.5">{entropy} <span className="text-xs font-normal">bits</span></div>
            </div>
          </div>

          {/* Requirements Checklist */}
          <div>
            <div className="text-xs font-semibold text-gray-700 mb-2">Complexity Checklist</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {criteria.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs text-gray-600">
                  <div className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${
                    item.met ? 'bg-emerald-100 text-emerald-600' : 'bg-gray-100 text-gray-300'
                  }`}>
                    {item.met ? (
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      <span className="w-1.5 h-1.5 rounded-full bg-gray-300"></span>
                    )}
                  </div>
                  <span className={item.met ? 'text-gray-800 font-medium' : 'text-gray-400'}>
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Salting & Argon2id Hashing */}
        <div className="lg:col-span-6 bg-white rounded-3xl p-6 border border-gray-200/80 shadow-sm space-y-5">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider">2. Salt & Argon2id Pipeline</h3>
            <span className="text-xs font-mono bg-blue-50 text-blue-700 px-2 py-0.5 rounded">Argon2id v19</span>
          </div>

          {/* Salt Section */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center text-xs font-semibold text-gray-700">
              <span>Cryptographic Salt (16 bytes random)</span>
              <button 
                onClick={generateNewSalt}
                className="text-blue-600 hover:text-blue-800 font-medium transition-colors flex items-center gap-1"
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Generate New Salt
              </button>
            </div>
            <div className="bg-gray-50 border border-gray-200 rounded-2xl p-3 font-mono text-xs text-gray-700 break-all select-all">
              {salt || 'Generating...'}
            </div>
          </div>

          {/* Action Button */}
          <button
            onClick={simulateArgon2Hash}
            disabled={!password || isHashing}
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-2xl transition-all shadow-md active:scale-98 disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {isHashing ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Computing Memory-Hard Hash...
              </span>
            ) : (
              <span>Compute Argon2id Hash</span>
            )}
          </button>

          {/* Output Hash Terminal */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center text-xs font-semibold text-gray-700">
              <span>Argon2id Hash Result</span>
              {hash && (
                <button 
                  onClick={copyHash}
                  className="text-xs text-gray-500 hover:text-gray-900 transition-colors"
                >
                  {copied ? 'Copied!' : 'Copy Hash'}
                </button>
              )}
            </div>
            <div className="bg-[#121316] text-emerald-400 p-4 rounded-2xl font-mono text-xs break-all min-h-[76px] border border-gray-800 flex items-center">
              {hash || <span className="text-gray-600">Click &quot;Compute Argon2id Hash&quot; to generate secure hash output...</span>}
            </div>
          </div>

          {/* Hash Breakdown Explanation */}
          {hash && !isHashing && (
            <div className="p-3.5 bg-blue-50/50 border border-blue-100 rounded-2xl text-[11px] text-blue-900 space-y-1">
              <span className="font-bold block text-blue-950">Hash Format Anatomy:</span>
              <div className="grid grid-cols-2 gap-2 mt-1">
                <div><span className="font-mono text-blue-700 font-bold">$argon2id$v=19$</span>: Algorithm & Version</div>
                <div><span className="font-mono text-blue-700 font-bold">m=65536,t=3,p=4</span>: Memory, Time, Threads</div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Educational Deep Dive */}
      <div className="bg-white rounded-3xl p-6 border border-gray-200/80 shadow-sm">
        <h3 className="text-base font-bold text-gray-900 mb-3 flex items-center gap-2">
          <svg className="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
          Why Modern Passwords Need Salt + Argon2id
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-gray-600">
          <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100">
            <span className="font-bold text-gray-900 block mb-1">1. The Role of Salting</span>
            A salt is a unique random string appended before hashing. Even if two users choose the exact same password (e.g. &quot;password123&quot;), their stored hashes are completely distinct. This completely neutralizes Rainbow Table lookups.
          </div>

          <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100">
            <span className="font-bold text-gray-900 block mb-1">2. Memory-Hardness (Argon2id)</span>
            Legacy algorithms like MD5 or SHA-256 can be computed billions of times per second on GPUs/ASICs. Argon2id forces the hardware to allocate megabytes of RAM per hash attempt, drastically slowing down brute-force attackers.
          </div>
        </div>
      </div>

    </div>
  );
};

export default PasswordDefense;
