import React from 'react';

const ReadyScreen = ({ onStart, language, setLanguage }) => {
  return (
    <>
      {/* Header Navigation */}
      <nav className="fixed top-0 w-full z-50 px-8 py-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
            <span className="material-icons-round text-white">graphic_eq</span>
          </div>
          <span className="font-bold text-xl tracking-tight">EchoScribe</span>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-3 rounded-full hover:bg-slate-200/50 dark:hover:bg-slate-800/50 transition-colors">
            <span className="material-icons-round">history</span>
          </button>
          <button className="p-3 rounded-full hover:bg-slate-200/50 dark:hover:bg-slate-800/50 transition-colors">
            <span className="material-icons-round">settings</span>
          </button>
          <div className="h-10 w-10 rounded-full overflow-hidden border-2 border-white dark:border-slate-800 shadow-sm">
            <img
              alt="Profile"
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA0k-UfDhwicEUDargDJzNfstu7ud2ZHz5fkGN14brSWTsYVuMou870f4kWaiNMg8DRKTpi0iK_bdjkSIOe0RZjmeTzH3_u3prOyvnG50m7UYaHr9zxdiFSLIBC2KtZ4yadQB3qr8JMn4LXEAY4JvWEE2J0i3wb8sKB8YEje7lI96eNtvr7XARwSTSQP_J7y2m5QRRB8ltWFjNA32hA7H-xJxEsNVjdG1x9ctwyYeVAbULchtv0s56aEF1qhRozFtx7RHwEPsJvo2ZA"
            />
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow flex flex-col items-center justify-center px-6 relative overflow-hidden">
        {/* Abstract Background Elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-blue-400/10 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="relative z-10 w-full max-w-2xl flex flex-col items-center text-center">
          {/* Language Toggle */}
          <div className="mb-12 p-1.5 bg-slate-200/50 dark:bg-slate-800/50 backdrop-blur-md rounded-full flex items-center w-64 soft-shadow">
            <button
              onClick={() => setLanguage('ko-KR')}
              className={`flex-1 py-2.5 px-4 rounded-full font-semibold text-sm transition-all ${language === 'ko-KR' ? 'bg-white dark:bg-primary text-slate-900 dark:text-white shadow-sm' : 'text-slate-500 dark:text-slate-400 font-medium hover:text-slate-700 dark:hover:text-slate-200'}`}
            >
              Korean
            </button>
            <button
              onClick={() => setLanguage('en-US')}
              className={`flex-1 py-2.5 px-4 rounded-full font-semibold text-sm transition-all ${language === 'en-US' ? 'bg-white dark:bg-primary text-slate-900 dark:text-white shadow-sm' : 'text-slate-500 dark:text-slate-400 font-medium hover:text-slate-700 dark:hover:text-slate-200'}`}
            >
              English
            </button>
          </div>

          {/* Hero Text */}
          <div className="space-y-4 mb-16">
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
              Ready to capture <br/><span className="text-primary">your thoughts?</span>
            </h1>
            <p className="text-lg text-slate-500 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
              High-fidelity transcription in real-time. Just tap to start recording your next big idea.
            </p>
          </div>

          {/* Record Button Assembly */}
          <div className="relative group cursor-pointer" onClick={onStart}>
            {/* Visual Rings */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full border border-primary/20 scale-100 group-hover:scale-110 transition-transform duration-700"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full border border-primary/10 scale-100 group-hover:scale-125 transition-transform duration-1000"></div>
            {/* Main Button */}
            <button className="relative w-32 h-32 bg-primary rounded-full flex items-center justify-center text-white shadow-2xl shadow-primary/40 hover:scale-105 active:scale-95 transition-all duration-300 record-glow">
              <span className="material-icons-round text-5xl">mic</span>
            </button>
          </div>

          {/* Bottom Hint */}
          <div className="mt-16 flex flex-col items-center gap-6">
            <div className="flex items-center gap-3 text-slate-400 dark:text-slate-500">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-sm font-medium uppercase tracking-widest">System Ready</span>
            </div>
            <div className="flex gap-4">
              <button className="flex items-center gap-2 px-6 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-3xl font-medium text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors soft-shadow">
                <span className="material-icons-round text-lg">upload_file</span>
                Upload Audio
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Footer Stats / Info */}
      <footer className="w-full px-8 py-10 flex flex-col md:flex-row justify-between items-center gap-6 opacity-60">
        <div className="flex gap-8 text-xs font-medium uppercase tracking-widest text-slate-500">
          <div className="flex flex-col gap-1">
            <span className="text-slate-400">Available Storage</span>
            <span className="text-slate-900 dark:text-white">12.4 GB / 20 GB</span>
          </div>
          <div className="flex flex-col gap-1 border-l border-slate-300 dark:border-slate-700 pl-8">
            <span className="text-slate-400">Audio Quality</span>
            <span className="text-slate-900 dark:text-white">Lossless (WAV)</span>
          </div>
        </div>
        <div className="flex items-center gap-4 text-xs font-medium text-slate-500">
          <a className="hover:text-primary transition-colors" href="#">Privacy Policy</a>
          <span className="w-1 h-1 rounded-full bg-slate-300"></span>
          <a className="hover:text-primary transition-colors" href="#">Terms of Service</a>
        </div>
      </footer>

      {/* Waveform Visualizer Decor */}
      <div className="fixed bottom-0 left-0 w-full h-32 pointer-events-none opacity-20 dark:opacity-10 overflow-hidden">
        <svg className="w-full h-full preserve-aspect-none" viewBox="0 0 1440 320">
          <path d="M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,224C672,245,768,267,864,250.7C960,235,1056,181,1152,165.3C1248,149,1344,171,1392,181.3L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z" fill="#3030e8" fillOpacity="1"></path>
        </svg>
      </div>
    </>
  );
};

export default ReadyScreen;
