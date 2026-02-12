import { useState, useEffect, useRef, useCallback } from 'react';

const useSpeechRecognition = (language = 'ko-KR') => {
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [segments, setSegments] = useState([]);
  const recognitionRef = useRef(null);
  const startTimeRef = useRef(null);

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      console.warn('Speech recognition not supported in this browser.');
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = language;

    recognition.onresult = (event) => {
      let interimTranscript = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcriptChunk = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          const timestamp = Math.floor((Date.now() - startTimeRef.current) / 1000);
          const minutes = Math.floor(timestamp / 60).toString().padStart(2, '0');
          const seconds = (timestamp % 60).toString().padStart(2, '0');
          const timeStr = `${minutes}:${seconds}`;

          setSegments((prev) => [...prev, {
            time: timeStr,
            text: transcriptChunk.trim()
          }]);
        } else {
          interimTranscript += transcriptChunk;
        }
      }
      setTranscript(interimTranscript);
    };

    recognition.onerror = (event) => {
      console.error('Speech recognition error:', event.error);
      if (event.error === 'not-allowed') {
         alert('Microphone access denied. Please allow microphone access to use this feature.');
      }
      setIsRecording(false);
    };

    recognition.onend = () => {
      setIsRecording(false);
    };

    recognitionRef.current = recognition;
  }, [language]);

  const startRecording = useCallback(() => {
    if (recognitionRef.current && !isRecording) {
      setTranscript('');
      setSegments([]);
      startTimeRef.current = Date.now();
      try {
        recognitionRef.current.start();
        setIsRecording(true);
      } catch (err) {
        console.error('Failed to start recognition:', err);
      }
    }
  }, [isRecording]);

  const stopRecording = useCallback(() => {
    if (recognitionRef.current && isRecording) {
      recognitionRef.current.stop();
      setIsRecording(false);
    }
  }, [isRecording]);

  return {
    isRecording,
    transcript,
    segments,
    startRecording,
    stopRecording
  };
};

export default useSpeechRecognition;
