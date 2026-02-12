import { useState } from 'react'
import useSpeechRecognition from './hooks/useSpeechRecognition'
import ReadyScreen from './components/ReadyScreen'
import RecordingScreen from './components/RecordingScreen'
import ResultScreen from './components/ResultScreen'

function App() {
  const [view, setView] = useState('ready') // 'ready', 'recording', 'result'
  const [language, setLanguage] = useState('ko-KR')
  const { isRecording, transcript, segments, startRecording, stopRecording } = useSpeechRecognition(language)

  const handleStart = () => {
    startRecording()
    setView('recording')
  }

  const handleStop = () => {
    stopRecording()
    setView('result')
  }

  const handleReset = () => {
    setView('ready')
  }

  return (
    <div className="min-h-screen flex flex-col font-display bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 transition-colors duration-300">
      {view === 'ready' && (
        <ReadyScreen
          onStart={handleStart}
          language={language}
          setLanguage={setLanguage}
        />
      )}
      {view === 'recording' && (
        <RecordingScreen
          onStop={handleStop}
          transcript={transcript}
        />
      )}
      {view === 'result' && (
        <ResultScreen
          segments={segments}
          language={language}
          onReset={handleReset}
        />
      )}
    </div>
  )
}

export default App
