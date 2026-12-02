import React, { useState, useEffect } from 'react';

const LoginDefense = () => {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState('idle'); // idle, loading, success, locked
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [lockoutTimer, setLockoutTimer] = useState(0);
  const [logs, setLogs] = useState([
    { time: new Date().toLocaleTimeString(), type: 'info', message: 'Defense daemon active. Rate limiting enabled.' }
  ]);
  const [activeDelay, setActiveDelay] = useState(0);

  const MAX_ATTEMPTS = 3;
  const BASE_DELAY = 400; // ms

  useEffect(() => {
    let interval;
    if (lockoutTimer > 0) {
      interval = setInterval(() => {
        setLockoutTimer((prev) => prev - 1);
      }, 1000);
    } else if (lockoutTimer === 0 && status === 'locked') {
      setStatus('idle');
      setFailedAttempts(0);
      addLog('success', 'Lockout period ended. Account automatically restored.');
    }
    return () => clearInterval(interval);
  }, [lockoutTimer, status]);

  const addLog = (type, message) => {
    const time = new Date().toLocaleTimeString();
    setLogs((prev) => [{ time, type, message }, ...prev].slice(0, 10));
  };

  const calculateCurrentDelay = (attempts) => {
    return BASE_DELAY + (attempts * 800);
  };

  const handleLogin = async (e) => {
    if (e) e.preventDefault();
    if (status === 'locked' || status === 'loading') return;

    const currentDelay = calculateCurrentDelay(failedAttempts);
    setActiveDelay(currentDelay);
    setStatus('loading');
    addLog('warning', `AUTH_REQUEST: Processing attempt ${failedAttempts + 1}/${MAX_ATTEMPTS} with rate-limit delay (${currentDelay}ms)...`);

    await new Promise(r => setTimeout(r, currentDelay));

    // Hardcoded demo credentials
    if (username.trim() === 'admin' && password === 'secure123') {
      setStatus('success');
      setFailedAttempts(0);
      addLog('success', `AUTH_SUCCESS: User "${username}" authenticated successfully.`);
    } else {
      const newFailed = failedAttempts + 1;
      setFailedAttempts(newFailed);

      if (newFailed >= MAX_ATTEMPTS) {
        setStatus('locked');
        setLockoutTimer(15);
        addLog('danger', `ALERT_LOCKOUT: 3 consecutive failed logins! Account suspended for 15s.`);
      } else {
        setStatus('idle');
        addLog('warning', `AUTH_FAILURE: Invalid password for "${username}". Fail count: ${newFailed}/${MAX_ATTEMPTS}.`);
      }
    }
    setPassword('');
  };

  const simulateBotAttack = async () => {
    if (status === 'locked') return;
    setPassword('wrong_bot_guess');
    // trigger auto submit
    handleLogin();
  };

  const unlockImmediately = () => {
    setStatus('idle');
    setFailedAttempts(0);
    setLockoutTimer(0);
    addLog('info', 'Manual override: Account unlocked by security administrator.');
  };

  const resetAll = () => {
    setStatus('idle');
    setFailedAttempts(0);
    setLockoutTimer(0);
    setUsername('admin');
    setPassword('');
    setLogs([
      { time: new Date().toLocaleTimeString(), type: 'info', message: 'System state reset. Ready for simulation.' }
    ]);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 border border-gray-200/80 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-violet-500"></span>
            <h2 className="text-xl font-bold text-gray-900">Login Defense Simulator</h2>
          </div>
          <p className="text-sm text-gray-500 mt-1">
            Experience how rate limiting delays consecutive attempts and account lockouts neutralize brute-force bot attacks.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={resetAll}
            className="text-xs px-3 py-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium transition-colors"
          >
            Reset Simulator
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left: Login Form Card */}
        <div className="lg:col-span-6 bg-white rounded-3xl p-6 border border-gray-200/80 shadow-sm space-y-5">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider">Simulated Login Portal</h3>
            <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
              status === 'locked' ? 'bg-red-50 text-red-700' :
              status === 'success' ? 'bg-emerald-50 text-emerald-700' :
              'bg-violet-50 text-violet-700'
            }`}>
              {status === 'locked' ? 'Locked Out' : status === 'success' ? 'Authenticated' : 'Active'}
            </span>
          </div>

          {/* Demo hint banner */}
          <div className="p-3.5 bg-violet-50/60 border border-violet-100 rounded-2xl text-xs text-violet-900 flex items-center justify-between">
            <div>
              <span className="font-bold">Correct Demo Credentials:</span> User: <code className="bg-white px-1.5 py-0.5 rounded border border-violet-200">admin</code> / Pass: <code className="bg-white px-1.5 py-0.5 rounded border border-violet-200">secure123</code>
            </div>
            <button
              onClick={() => {
                setUsername('admin');
                setPassword('secure123');
              }}
              className="text-[11px] font-bold text-violet-700 underline hover:text-violet-900 shrink-0 ml-2"
            >
              Fill Credentials
            </button>
          </div>

          {status === 'success' ? (
            <div className="py-8 text-center space-y-4 animate-in zoom-in-95">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center shadow-sm">
                <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <h4 className="text-lg font-bold text-gray-900">Authentication Successful</h4>
                <p className="text-xs text-gray-500 mt-0.5">Welcome back, {username}! Access token granted.</p>
              </div>
              <button
                onClick={() => {
                  setStatus('idle');
                  setPassword('');
                }}
                className="text-xs px-4 py-2 bg-gray-900 text-white rounded-xl font-semibold hover:bg-gray-800 transition-colors"
              >
                Log Out & Test Again
              </button>
            </div>
          ) : (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Username</label>
                <input 
                  type="text" 
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  disabled={status === 'locked' || status === 'loading'}
                  className="apple-input text-sm font-mono"
                  placeholder="admin"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Password</label>
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={status === 'locked' || status === 'loading'}
                  className="apple-input text-sm font-mono"
                  placeholder="Enter password..."
                />
              </div>

              {/* Status and Lockout Alert */}
              {status === 'locked' && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-2xl flex items-center justify-between text-red-900 animate-pulse">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-red-600">Account Locked</div>
                    <div className="text-sm font-medium mt-0.5">Too many failed attempts.</div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-mono font-bold text-red-600">{lockoutTimer}s</div>
                    <button
                      type="button"
                      onClick={unlockImmediately}
                      className="text-[11px] text-red-700 underline font-semibold mt-0.5 hover:text-red-900"
                    >
                      Unlock Now
                    </button>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="space-y-2 pt-1">
                <button
                  type="submit"
                  disabled={status === 'locked' || status === 'loading'}
                  className="w-full py-3 bg-gray-900 hover:bg-gray-800 text-white font-semibold rounded-2xl transition-all shadow-md active:scale-98 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {status === 'loading' ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Simulating verification ({activeDelay}ms)...
                    </span>
                  ) : (
                    <span>Sign In</span>
                  )}
                </button>

                {status !== 'locked' && (
                  <button
                    type="button"
                    onClick={simulateBotAttack}
                    disabled={status === 'loading'}
                    className="w-full py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-semibold rounded-2xl transition-all"
                  >
                    Simulate 1x Bot Guess (Wrong Password)
                  </button>
                )}
              </div>
            </form>
          )}

          {/* Defense status meters */}
          <div className="pt-2 border-t border-gray-100 grid grid-cols-2 gap-3 text-center">
            <div className="p-3 bg-gray-50 rounded-2xl border border-gray-100">
              <div className="text-[11px] text-gray-400 font-semibold uppercase">Failed Attempts</div>
              <div className={`text-lg font-bold font-mono mt-0.5 ${failedAttempts > 0 ? 'text-red-600' : 'text-gray-800'}`}>
                {failedAttempts} / {MAX_ATTEMPTS}
              </div>
            </div>
            <div className="p-3 bg-gray-50 rounded-2xl border border-gray-100">
              <div className="text-[11px] text-gray-400 font-semibold uppercase">Current Artificial Delay</div>
              <div className="text-lg font-bold font-mono text-violet-600 mt-0.5">
                {calculateCurrentDelay(failedAttempts)}ms
              </div>
            </div>
          </div>
        </div>

        {/* Right: Live Security Event Log Terminal */}
        <div className="lg:col-span-6 bg-[#121316] rounded-3xl p-6 text-white shadow-xl border border-gray-800 flex flex-col justify-between h-full min-h-[400px]">
          <div>
            <div className="flex items-center justify-between border-b border-gray-800 pb-3 mb-4">
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                <span className="text-xs font-mono text-gray-300 font-bold">SECURITY_DAEMON_LOG</span>
              </div>
              <span className="text-[10px] font-mono bg-gray-800 text-gray-400 px-2 py-0.5 rounded">
                LIVE STREAM
              </span>
            </div>

            {/* Event list */}
            <div className="space-y-3 font-mono text-xs overflow-y-auto max-h-[300px] pr-1">
              {logs.map((log, idx) => (
                <div 
                  key={idx} 
                  className="p-2.5 rounded-xl bg-black/40 border border-white/5 flex items-start gap-2.5 animate-in slide-in-from-bottom-2"
                >
                  <span className="text-gray-500 shrink-0 select-none">[{log.time}]</span>
                  <span className={`break-all ${
                    log.type === 'danger' ? 'text-rose-400 font-bold' :
                    log.type === 'warning' ? 'text-amber-300' :
                    log.type === 'success' ? 'text-emerald-400 font-medium' :
                    'text-gray-300'
                  }`}>
                    {log.message}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="text-[11px] font-mono text-gray-500 pt-3 border-t border-gray-800 flex justify-between items-center mt-4">
            <span>Rate Limiting: Exponential Backoff</span>
            <span className="text-emerald-400">STATUS: PROTECTED</span>
          </div>
        </div>
      </div>

      {/* Educational Walkthrough */}
      <div className="bg-white rounded-3xl p-6 border border-gray-200/80 shadow-sm">
        <h3 className="text-base font-bold text-gray-900 mb-3 flex items-center gap-2">
          <svg className="w-5 h-5 text-violet-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.956 11.956 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
          Defensive Principles in Authentication
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-gray-600">
          <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100">
            <span className="font-bold text-gray-900 block mb-1">1. Incremental Rate Limiting</span>
            Adding artificial delay after each failed attempt severely damages an attacker&apos;s efficiency. While a human making 1 typo barely notices 400ms, an automated bot trying 10,000 guesses per minute is choked down to just 10 guesses per minute.
          </div>

          <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100">
            <span className="font-bold text-gray-900 block mb-1">2. Account Lockout & CAPTCHA</span>
            Temporary lockouts stop dictionary spraying completely. In production environments, systems pair lockouts with CAPTCHAs, IP reputation scoring, and multi-factor authentication (MFA/2FA) prompts.
          </div>
        </div>
      </div>

    </div>
  );
};

export default LoginDefense;
