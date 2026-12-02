import React, { useState } from 'react'
import CrackingSimulator from './components/CrackingSimulator'
import PasswordDefense from './components/PasswordDefense'
import LoginDefense from './components/LoginDefense'
import MorseCode from './components/MorseCode'

function App() {
  const [activeTab, setActiveTab] = useState('cracking');

  const modules = [
    {
      id: 'cracking',
      name: 'Cracking Simulator',
      tagline: 'Brute Force & Dictionary',
      color: 'text-rose-600',
      bgColor: 'bg-rose-50',
      activeRing: 'ring-rose-500/30 border-rose-200 bg-rose-50/80',
      icon: (
        <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      )
    },
    {
      id: 'defense',
      name: 'Password Defense',
      tagline: 'Entropy & Argon2 Hashing',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      activeRing: 'ring-blue-500/30 border-blue-200 bg-blue-50/80',
      icon: (
        <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.956 11.956 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      )
    },
    {
      id: 'login',
      name: 'Login Defense',
      tagline: 'Rate Limits & Lockouts',
      color: 'text-violet-600',
      bgColor: 'bg-violet-50',
      activeRing: 'ring-violet-500/30 border-violet-200 bg-violet-50/80',
      icon: (
        <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
        </svg>
      )
    },
    {
      id: 'morse',
      name: 'Morse Code',
      tagline: 'Encoding vs Encryption',
      color: 'text-amber-600',
      bgColor: 'bg-amber-50',
      activeRing: 'ring-amber-500/30 border-amber-200 bg-amber-50/80',
      icon: (
        <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      )
    }
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'cracking': return <CrackingSimulator />;
      case 'defense': return <PasswordDefense />;
      case 'login': return <LoginDefense />;
      case 'morse': return <MorseCode />;
      default: return <CrackingSimulator />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FB] font-sans text-[#1D1D1F] selection:bg-blue-500/20 selection:text-blue-700">
      
      {/* Top Navbar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200/70 transition-all">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-gray-900 to-gray-700 flex items-center justify-center text-white shadow-sm">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <div>
              <span className="font-bold text-base tracking-tight text-gray-900">Security Toolkit</span>
              <span className="ml-2 text-xs px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 font-medium border border-blue-100 hidden sm:inline-block">INS Project</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-500 hidden md:inline-block">Interactive Security Lab</span>
            <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></div>
          </div>
        </div>
      </nav>

      {/* Hero / Header */}
      <header className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-4 text-center sm:text-left">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-gray-900">
          Password & Network Security Lab
        </h1>
        <p className="text-gray-500 text-sm sm:text-base mt-1">
          Explore interactive demonstrations of attacks, modern hashing, defense mechanics, and encoding fundamentals.
        </p>
      </header>

      {/* Sleek App Icon Module Selector */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 my-6">
        <div className="bg-white rounded-3xl p-4 sm:p-5 border border-gray-200/80 shadow-[0_4px_20px_rgba(0,0,0,0.03)]">
          <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3 px-1">
            Select Security Module
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            {modules.map((mod) => {
              const isActive = activeTab === mod.id;
              return (
                <button
                  key={mod.id}
                  onClick={() => setActiveTab(mod.id)}
                  type="button"
                  className={`flex flex-col sm:flex-row items-center gap-3 p-3.5 rounded-2xl transition-all duration-200 text-left cursor-pointer border ${
                    isActive
                      ? `bg-white shadow-md border-gray-300 ring-2 ring-blue-500/20 scale-[1.01]`
                      : `bg-gray-50/60 hover:bg-gray-100/80 border-transparent hover:border-gray-200`
                  }`}
                >
                  <div
                    className={`w-11 h-11 sm:w-12 sm:h-12 shrink-0 rounded-xl flex items-center justify-center transition-all ${mod.bgColor} ${mod.color} ${
                      isActive ? 'shadow-sm ring-2 ring-white' : ''
                    }`}
                  >
                    {mod.icon}
                  </div>
                  <div className="flex-1 min-w-0 text-center sm:text-left">
                    <div className={`text-sm font-semibold truncate ${isActive ? 'text-gray-900' : 'text-gray-700'}`}>
                      {mod.name}
                    </div>
                    <div className="text-xs text-gray-400 truncate hidden sm:block">
                      {mod.tagline}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 pb-20">
        <div className="transition-all duration-300">
          {renderContent()}
        </div>
      </main>

      {/* Minimal Footer */}
      <footer className="border-t border-gray-200/60 py-6 text-center text-xs text-gray-400">
        Information & Network Security Mini Project • Password Security Toolkit
      </footer>
    </div>
  )
}

export default App
