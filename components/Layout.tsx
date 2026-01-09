import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { useStore } from '../store';
import { Volume2, VolumeX, LogOut, Save, Upload, RotateCcw } from 'lucide-react';
import { soundManager } from '../utils/sound';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { 
    nav, goBack, settings, toggleSound, 
    logout, data, importData, resetData 
  } = useStore();
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleExport = () => {
    soundManager.play('click');
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(data));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", `chronos_backup_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  const handleImportClick = () => {
    soundManager.play('click');
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      if(importData(content)) {
          alert('Backup restored successfully.');
      } else {
          alert('Invalid backup file.');
      }
    };
    reader.readAsText(file);
    e.target.value = ''; // Reset
  };

  const Breadcrumb = () => (
    <div className="flex flex-wrap items-center gap-2 text-sm text-premium-muted mb-8 font-serif">
      <button 
        onClick={() => nav.currentLevel !== 'YEAR' && goBack()} 
        className={`hover:text-premium-accent transition-colors ${nav.currentLevel === 'YEAR' ? 'cursor-default font-bold text-premium-accent' : ''}`}
      >
        2026
      </button>
      
      {nav.quarter && (
        <>
           <span>/</span>
           <button 
             onClick={() => nav.currentLevel !== 'QUARTER' && goBack()}
             className={`hover:text-premium-accent transition-colors ${nav.currentLevel === 'QUARTER' ? 'font-bold text-premium-accent' : ''}`}
           >
             Q{nav.quarter}
           </button>
        </>
      )}

      {nav.month !== null && (
        <>
           <span>/</span>
           <button 
             onClick={() => nav.currentLevel !== 'MONTH' && goBack()}
             className={`hover:text-premium-accent transition-colors ${nav.currentLevel === 'MONTH' ? 'font-bold text-premium-accent' : ''}`}
           >
             {new Date(2026, nav.month, 1).toLocaleString('default', { month: 'long' })}
           </button>
        </>
      )}

      {nav.week && (
         <>
           <span>/</span>
           <button 
             onClick={() => nav.currentLevel !== 'WEEK' && goBack()}
             className={`hover:text-premium-accent transition-colors ${nav.currentLevel === 'WEEK' ? 'font-bold text-premium-accent' : ''}`}
           >
             Week {nav.week}
           </button>
        </>
      )}

      {nav.day && (
         <>
           <span>/</span>
           <span className="font-bold text-premium-accent">
             Day {nav.day}
           </span>
        </>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-premium-bg text-gray-200 font-sans p-4 md:p-8 flex flex-col relative">
      <header className="flex justify-between items-center mb-6">
        <h1 className="text-xl md:text-2xl font-serif font-bold tracking-widest text-premium-accent">CHRONOS</h1>
        
        <div className="flex gap-4">
            <button onClick={toggleSound} className="text-premium-muted hover:text-white transition-colors">
                {settings.soundEnabled ? <Volume2 size={20} /> : <VolumeX size={20} />}
            </button>
            <button onClick={handleExport} title="Backup Data" className="text-premium-muted hover:text-white transition-colors">
                <Save size={20} />
            </button>
            <button onClick={handleImportClick} title="Restore Data" className="text-premium-muted hover:text-white transition-colors">
                <Upload size={20} />
            </button>
            <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept=".json" />
            
             <button onClick={() => { if(confirm('Reset all data?')) resetData() }} title="Reset All" className="text-premium-muted hover:text-red-500 transition-colors">
                <RotateCcw size={20} />
            </button>
            <button onClick={logout} title="Logout" className="text-premium-muted hover:text-white transition-colors">
                <LogOut size={20} />
            </button>
        </div>
      </header>
      
      <main className="flex-1 max-w-4xl mx-auto w-full flex flex-col">
        <Breadcrumb />
        
        <motion.div
           layout
           className="flex-1"
           initial={{ opacity: 0, y: 20, scale: 0.98 }}
           animate={{ opacity: 1, y: 0, scale: 1 }}
           exit={{ opacity: 0, y: -20, scale: 0.98 }}
           transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
          {children}
        </motion.div>
      </main>

      <footer className="mt-12 text-center text-premium-muted text-xs uppercase tracking-widest opacity-50">
        Local Secure Storage • Offline Ready • 2026 Edition
      </footer>
    </div>
  );
};