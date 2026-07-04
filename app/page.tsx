"use client";
import { useState } from 'react';

export default function Home() {
  const [text, setText] = useState('');

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center p-6 font-sans">
      <div className="max-w-md w-full bg-slate-800 p-8 rounded-3xl shadow-2xl border border-slate-700 text-center">
        <h1 className="text-3xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          AI QR Generator
        </h1>
        
        <input 
          placeholder="Enter website link..." 
          onChange={(e) => setText(e.target.value)} 
          className="w-full p-4 rounded-xl bg-slate-700 border border-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500 mb-6"
        />

        {text && (
          <div className="animate-in fade-in zoom-in duration-500">
            <img 
              id="qr-image"
              src={`https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${text}`} 
              alt="QR Code" 
              className="mx-auto border-4 border-white rounded-lg mb-6"
            />
            <button 
              onClick={() => window.open(`https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${text}`, '_blank')}
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 rounded-xl font-bold transition-all"
            >
              Download QR
            </button>
          </div>
        )}
      </div>
      <p className="mt-8 text-slate-500 text-sm">© 2026 QR SaaS Tool | Built for Speed</p>
    </div>
  );
}
