import React from 'react';

const ResultScreen = ({ segments, language, onReset }) => {
  const dateStr = new Date().toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
  const timeStr = new Date().toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });

  const languageDisplay = language === 'ko-KR' ? 'Korean (KO-KR)' : 'English (EN-US)';

  return (
    <>
      {/* Navigation */}
      <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="material-icons-round text-white text-lg">mic</span>
          </div>
          <span className="font-bold text-xl tracking-tight dark:text-white">EchoScribe</span>
        </div>
        <div className="flex items-center gap-6">
          <button className="text-charcoal/60 hover:text-primary dark:text-white/60 dark:hover:text-primary transition-colors">History</button>
          <button className="text-charcoal/60 hover:text-primary dark:text-white/60 dark:hover:text-primary transition-colors">Settings</button>
          <div className="w-10 h-10 rounded-full bg-soft-gray dark:bg-primary/20 flex items-center justify-center overflow-hidden border border-white/20">
            <img
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDA77MATiPaEifO39XBBsUA8B334LcLgZQ7mL3saqKzRG0WEkTf78U8mB_6OYfc9SQpZMVWz6hY0s49RY6X0x3EryDqLCfaBtbn9Lpt_ADzRkaFx64ln5WHAv_gFukzAcfUKuADLgb72iZ5J_6Qc-hwImW9U5p9eUv9vIPdAruhMtOVkydhS4kkdqgYt0hALhw7-_mpltnGVu0TV3hA2U9vtYVidwGYtqLUIXgj6bklRUSSOOUpm0YVL-gDG1v7e0TaCz38JnXlXruk"
                alt="Profile"
            />
          </div>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 pt-8 pb-24 w-full">
        {/* Hero Section / New Recording Trigger */}
        <div className="text-center mb-12">
          <button onClick={onReset} className="group relative inline-flex flex-col items-center gap-4">
            <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center shadow-xl shadow-primary/30 group-hover:scale-105 transition-transform duration-300 ring-4 ring-primary/10">
              <span className="material-icons-round text-white text-4xl">mic</span>
            </div>
            <span className="text-sm font-semibold text-primary uppercase tracking-widest">New Recording</span>
          </button>
        </div>

        {/* Main Transcription Card */}
        <div className="bg-white dark:bg-background-dark/50 border border-soft-gray dark:border-white/5 rounded-xl shadow-2xl shadow-charcoal/5 overflow-hidden">
          {/* Card Header */}
          <div className="px-8 py-6 border-b border-soft-gray dark:border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                TRANSCRIPTION COMPLETE
              </div>
              <h2 className="text-lg font-semibold dark:text-white">Recording_{new Date().getTime()}.wav</h2>
            </div>
            <div className="flex items-center gap-2">
              <button className="p-2 text-charcoal/40 hover:text-primary hover:bg-primary/5 rounded-lg transition-all dark:text-white/40">
                <span className="material-icons-round">edit</span>
              </button>
              <button className="p-2 text-charcoal/40 hover:text-primary hover:bg-primary/5 rounded-lg transition-all dark:text-white/40">
                <span className="material-icons-round">download</span>
              </button>
            </div>
          </div>

          {/* Content Area */}
          <div className="flex flex-col md:flex-row min-h-[500px]">
            {/* Transcription Body */}
            <div className="flex-1 p-8 md:p-12">
              <div className="prose prose-lg max-w-none">
                <div className="text-charcoal/90 dark:text-white/90 leading-relaxed text-xl font-normal space-y-6">
                  {segments.length > 0 ? (
                    segments.map((segment, index) => (
                      <p key={index} className="block mb-6">
                        <span className="text-xs font-bold text-primary mr-3 opacity-50">{segment.time}</span>
                        {segment.text}
                      </p>
                    ))
                  ) : (
                    <p className="text-slate-400 italic">No speech detected or transcription is empty.</p>
                  )}
                </div>
              </div>
            </div>

            {/* Subtle Action Sidebar */}
            <div className="w-full md:w-20 bg-background-light/50 dark:bg-white/5 border-l border-soft-gray dark:border-white/5 flex flex-row md:flex-col items-center py-8 gap-6 justify-center md:justify-start">
              <button className="group flex flex-col items-center gap-1" title="Copy to Clipboard">
                <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-white dark:bg-background-dark border border-soft-gray dark:border-white/10 text-charcoal/60 dark:text-white/60 group-hover:text-primary group-hover:border-primary/30 transition-all shadow-sm">
                  <span className="material-icons-round">content_copy</span>
                </div>
                <span className="text-[10px] font-bold text-charcoal/40 dark:text-white/40 uppercase tracking-tighter">Copy</span>
              </button>
              <button className="group flex flex-col items-center gap-1" title="Share Transcription">
                <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-white dark:bg-background-dark border border-soft-gray dark:border-white/10 text-charcoal/60 dark:text-white/60 group-hover:text-primary group-hover:border-primary/30 transition-all shadow-sm">
                  <span className="material-icons-round">ios_share</span>
                </div>
                <span className="text-[10px] font-bold text-charcoal/40 dark:text-white/40 uppercase tracking-tighter">Share</span>
              </button>
              <button className="group flex flex-col items-center gap-1" title="Delete">
                <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-white dark:bg-background-dark border border-soft-gray dark:border-white/10 text-charcoal/60 dark:text-white/60 group-hover:text-red-500 group-hover:border-red-500/30 transition-all shadow-sm">
                  <span className="material-icons-round">delete_outline</span>
                </div>
                <span className="text-[10px] font-bold text-charcoal/40 dark:text-white/40 uppercase tracking-tighter">Trash</span>
              </button>
            </div>
          </div>

          {/* Playback Bar */}
          <div className="px-8 py-6 bg-primary/5 border-t border-primary/10">
            <div className="flex items-center gap-6">
              <button className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white shadow-lg shadow-primary/20 hover:scale-105 transition-transform">
                <span className="material-icons-round">play_arrow</span>
              </button>
              <div className="flex-1 flex flex-col gap-2">
                <div className="flex justify-between text-[10px] font-bold text-primary tracking-widest uppercase">
                  <span>00:00</span>
                  <span>{segments.length > 0 ? segments[segments.length - 1].time : "00:00"}</span>
                </div>
                <div className="h-2 w-full bg-primary/10 rounded-full relative overflow-hidden">
                  <div className="absolute inset-y-0 left-0 w-1/3 bg-primary rounded-full"></div>
                </div>
              </div>
              <div className="flex items-center gap-4 text-primary/60">
                <span className="material-icons-round cursor-pointer hover:text-primary">volume_up</span>
                <span className="material-icons-round cursor-pointer hover:text-primary">more_vert</span>
              </div>
            </div>
          </div>
        </div>

        {/* Meta Info */}
        <div className="mt-8 flex justify-between items-center text-charcoal/40 dark:text-white/30 text-sm">
          <div className="flex items-center gap-4">
            <span>Created {dateStr} at {timeStr}</span>
            <span>•</span>
            <span>Language: {languageDisplay}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="material-icons-round text-sm">check_circle</span>
            <span>Verified with AI accuracy (98%)</span>
          </div>
        </div>
      </main>

      {/* Floating Action Button for Support */}
      <div className="fixed bottom-8 right-8">
        <button className="w-14 h-14 bg-charcoal dark:bg-white text-white dark:text-charcoal rounded-full flex items-center justify-center shadow-2xl shadow-charcoal/20 hover:scale-110 transition-transform">
          <span className="material-icons-round">help_outline</span>
        </button>
      </div>
    </>
  );
};

export default ResultScreen;
