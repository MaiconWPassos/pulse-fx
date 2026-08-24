import React from 'react';
import { Activity, RefreshCw } from 'lucide-react';

interface HeaderProps {
  onSync: () => void;
  isSyncing: boolean;
}

export const Header: React.FC<HeaderProps> = ({ onSync, isSyncing }) => {
  return (
    <header className="border-b border-slate-800/80 bg-slate-950/75 backdrop-blur-xl sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand */}
        <div className="flex items-center space-x-3.5">
          <div className="p-2.5 rounded-2xl bg-gradient-to-tr from-cyan-500/20 to-indigo-500/20 border border-cyan-500/30 text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.15)]">
            <Activity className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center space-x-2.5">
              <span className="font-black text-xl tracking-tight bg-gradient-to-r from-cyan-400 via-indigo-200 to-white bg-clip-text text-transparent">
                Pulse FX
              </span>
              <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/25">
                Terminal Financeiro
              </span>
            </div>
            <p className="text-xs text-slate-400 hidden sm:flex items-center space-x-2 mt-0.5">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              <span>Câmbio Oficial PTAX & Indicadores Macroeconômicos</span>
            </p>
          </div>
        </div>

        {/* Sync Button */}
        <button
          type="button"
          onClick={onSync}
          disabled={isSyncing}
          className="flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-semibold bg-slate-900/90 border border-slate-700/80 text-slate-200 hover:bg-slate-800 hover:border-cyan-500/50 hover:shadow-[0_0_15px_rgba(6,182,212,0.15)] transition-all duration-200 disabled:opacity-50"
        >
          <RefreshCw className={`w-3.5 h-3.5 text-cyan-400 ${isSyncing ? 'animate-spin' : ''}`} />
          <span>{isSyncing ? 'Sincronizando...' : 'Sincronizar Fontes'}</span>
        </button>
      </div>
    </header>
  );
};
