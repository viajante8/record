import React, { useState, useEffect } from 'react';

const RecordingScreen = ({ onStop, transcript }) => {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds(prev => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (totalSeconds) => {
    const hrs = Math.floor(totalSeconds / 3600).toString().padStart(2, '0');
    const mins = Math.floor((totalSeconds % 3600) / 60).toString().padStart(2, '0');
    const secs = (totalSeconds % 60).toString().padStart(2, '0');
    return `${hrs}:${mins}:${secs}`;
  };

  return (
    <>
      {/* Top Navigation Bar */}
      <nav className="w-full px-8 py-6 flex justify-between items-center bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="material-icons text-white text-lg">mic</span>
          </div>
          <span className="font-semibold text-lg tracking-tight">Voice Recorder</span>
        </div>
        <div className="flex items-center gap-6">
          <button className="text-slate-500 hover:text-primary transition-colors">
            <span className="material-icons">history</span>
          </button>
          <button className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary/20">
            <img
              alt="Profile"
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC0mdBDlFNk_ztWg1l4b9SrCZitH1ZXs1r4-uk6yaIEBPMjf5SIcIAxDkGbE9Ah_GgFp3RVZwJwm5-SAmmUB2KmpGkHhj5Pi3d9Dh70qCzI2E7oH4b_DkKGeWgdFv6_br9zJ3DuvWlW8Fy-FSlmk_Y15W7cmFygRYYSzQ-6HtEDGWr1EWq_vINA1R0phVjqFxW6rn2jbSe1KDuIyjSxye3fMm_27k8fJJDiEwerena2ZFTaZrvQotsj6BDdj2LNSl3uvprZWIqVuA7P"
            />
          </button>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-grow flex items-center justify-center p-6">
        <div className="w-full max-w-3xl bg-white dark:bg-slate-900/50 rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.05)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.3)] border border-slate-100 dark:border-slate-800 p-12 relative overflow-hidden">
          {/* Live Status Indicator */}
          <div className="absolute top-8 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-red-50 dark:bg-red-900/20 px-4 py-1.5 rounded-full">
            <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
            <span className="text-xs font-bold text-red-600 dark:text-red-400 tracking-widest uppercase">Live</span>
          </div>

          {/* Header Content */}
          <div className="text-center mt-8 mb-16">
            <h1 className="text-6xl font-bold tracking-tighter text-slate-900 dark:text-white mb-4 tabular-nums">
              {formatTime(seconds)}
            </h1>
            <p className="text-slate-400 dark:text-slate-500 font-medium">Auto-transcribing your thoughts...</p>
            <div className="mt-4 text-slate-600 dark:text-slate-300 min-h-[1.5rem] italic">
              {transcript || "..."}
            </div>
          </div>

          {/* Waveform Visualization (Simulated Static for UI) */}
          <div className="flex items-center justify-center gap-1.5 h-32 mb-16">
             {[8, 12, 16, 24, 20, 28, 32, 24, 20, 28, 16, 24, 12, 8, 20, 28, 32, 16, 12, 8].map((h, i) => (
               <div
                 key={i}
                 className={`w-1.5 bg-primary rounded-full waveform-bar ${h >= 28 ? 'shadow-[0_0_20px_rgba(48,48,232,0.3)]' : 'bg-primary/40'}`}
                 style={{ height: `${h * 4}px`, transitionDelay: `${i * 50}ms` }}
               ></div>
             ))}
          </div>

          {/* Recording Controls */}
          <div className="flex flex-col items-center gap-8">
            {/* Stop Button */}
            <button onClick={onStop} className="group relative flex items-center justify-center">
              <div className="absolute inset-0 bg-primary/10 rounded-full scale-150 animate-ping opacity-20"></div>
              <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center shadow-lg shadow-primary/40 group-hover:bg-primary/90 transition-all">
                <div className="w-8 h-8 bg-white rounded-sm"></div>
              </div>
            </button>

            {/* Dimmed Language Toggle */}
            <div className="flex items-center gap-2 bg-slate-100/50 dark:bg-slate-800/50 px-4 py-2 rounded-full opacity-40 grayscale pointer-events-none">
              <span className="material-icons text-sm">language</span>
              <span className="text-sm font-medium">Auto Detect</span>
              <span className="material-icons text-sm">expand_more</span>
            </div>
          </div>
        </div>
      </main>

      {/* Footer Information */}
      <footer className="w-full px-8 py-8 flex justify-between items-center text-slate-400 dark:text-slate-600 text-sm">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <span className="material-icons text-xs">cloud_done</span>
            <span>Saving to Cloud</span>
          </div>
          <div className="w-px h-3 bg-slate-200 dark:bg-slate-800"></div>
          <span>High Quality (WAV)</span>
        </div>
        <div>
          <span>Space remaining: 12.4 GB</span>
        </div>
      </footer>

      {/* Background Decorative Elements */}
      <div className="fixed -bottom-24 -left-24 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none -z-10"></div>
      <div className="fixed -top-24 -right-24 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none -z-10"></div>
    </>
  );
};

export default RecordingScreen;
