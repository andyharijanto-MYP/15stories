import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

export interface WordPosition {
  paragraphIndex: number;
  wordIndex: number;
  globalIndex: number;
  text: string;
}

interface UseSpeechNarrationOptions {
  paragraphs: string[];
  wpm: number;
  onComplete?: () => void;
}

export function speakSingleWord(word: string, voice?: SpeechSynthesisVoice | null) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = 'en-US';
    utterance.rate = 0.88;
    if (voice) utterance.voice = voice;
    window.speechSynthesis.speak(utterance);
  } catch {
    // Gracefully ignore if browser blocks speech
  }
}

export function useSpeechNarration({
  paragraphs,
  wpm,
  onComplete,
}: UseSpeechNarrationOptions) {
  const speechSupported =
    typeof window !== 'undefined' && 'speechSynthesis' in window;

  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceURI, setSelectedVoiceURI] = useState<string>('');
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [pacerOnly, setPacerOnly] = useState(!speechSupported);
  const [activeParagraphIndex, setActiveParagraphIndex] = useState<number>(0);
  const [activeWordInParagraph, setActiveWordInParagraph] = useState<number>(-1);

  const isPlayingRef = useRef(false);
  const pacerTimerRef = useRef<number | null>(null);
  const boundarySeenRef = useRef(false);
  const wpmRef = useRef(wpm);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    wpmRef.current = wpm;
  }, [wpm]);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  const paragraphWords = useMemo(() => {
    return paragraphs.map((p) => p.trim().split(/\s+/).filter(Boolean));
  }, [paragraphs]);

  const totalWords = useMemo(
    () => paragraphWords.reduce((sum, words) => sum + words.length, 0),
    [paragraphWords]
  );

  // Load English voices
  useEffect(() => {
    if (!speechSupported) return;

    const loadVoices = () => {
      const all = window.speechSynthesis.getVoices();
      const english = all.filter((v) => v.lang.toLowerCase().startsWith('en'));
      const list = english.length > 0 ? english : all;
      setVoices(list);
      if (list.length > 0 && !selectedVoiceURI) {
        const preferred =
          list.find((v) => v.lang === 'en-GB' && v.localService) ||
          list.find((v) => v.lang === 'en-US' && v.localService) ||
          list.find((v) => v.lang.startsWith('en-')) ||
          list[0];
        if (preferred) setSelectedVoiceURI(preferred.voiceURI);
      }
    };

    loadVoices();
    window.speechSynthesis.addEventListener('voiceschanged', loadVoices);
    return () => {
      window.speechSynthesis.removeEventListener('voiceschanged', loadVoices);
    };
  }, [speechSupported, selectedVoiceURI]);

  const selectedVoice = useMemo(
    () => voices.find((v) => v.voiceURI === selectedVoiceURI) || null,
    [voices, selectedVoiceURI]
  );

  const clearPacerTimer = useCallback(() => {
    if (pacerTimerRef.current !== null) {
      window.clearInterval(pacerTimerRef.current);
      pacerTimerRef.current = null;
    }
  }, []);

  const stop = useCallback(() => {
    isPlayingRef.current = false;
    clearPacerTimer();
    if (speechSupported) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore
      }
    }
    setIsPlaying(false);
    setIsPaused(false);
    setActiveParagraphIndex(0);
    setActiveWordInParagraph(-1);
  }, [clearPacerTimer, speechSupported]);

  // Stop playback when story changes or component unmounts
  useEffect(() => {
    return () => {
      isPlayingRef.current = false;
      clearPacerTimer();
      if (speechSupported) {
        try {
          window.speechSynthesis.cancel();
        } catch {
          // Ignore
        }
      }
    };
  }, [paragraphs, clearPacerTimer, speechSupported]);

  const startPacerTimer = useCallback(
    (pIndex: number, startWordIdx: number, advanceParagraphOnEnd: boolean) => {
      clearPacerTimer();
      const words = paragraphWords[pIndex] || [];
      if (words.length === 0) return;

      let currentWord = startWordIdx;
      setActiveWordInParagraph(currentWord);

      const msPerWord = Math.max(220, Math.round(60000 / wpmRef.current));
      pacerTimerRef.current = window.setInterval(() => {
        if (!isPlayingRef.current) {
          clearPacerTimer();
          return;
        }
        // If native speech boundary events are driving word highlight, stop fallback timer
        if (boundarySeenRef.current && !pacerOnly) {
          clearPacerTimer();
          return;
        }
        currentWord += 1;
        if (currentWord < words.length) {
          setActiveWordInParagraph(currentWord);
        } else {
          clearPacerTimer();
          if (advanceParagraphOnEnd) {
            if (pIndex + 1 < paragraphs.length) {
              runParagraph(pIndex + 1, 0);
            } else {
              isPlayingRef.current = false;
              setIsPlaying(false);
              setIsPaused(false);
              setActiveWordInParagraph(-1);
              onCompleteRef.current?.();
            }
          }
        }
      }, msPerWord);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [clearPacerTimer, paragraphWords, paragraphs.length, pacerOnly]
  );

  const runParagraph = useCallback(
    (pIndex: number, startWordIdx = 0) => {
      if (pIndex >= paragraphs.length) {
        isPlayingRef.current = false;
        setIsPlaying(false);
        setIsPaused(false);
        setActiveWordInParagraph(-1);
        onCompleteRef.current?.();
        return;
      }

      const words = paragraphWords[pIndex] || [];
      const sliceText =
        startWordIdx > 0 ? words.slice(startWordIdx).join(' ') : paragraphs[pIndex];

      setActiveParagraphIndex(pIndex);
      setActiveWordInParagraph(startWordIdx);
      boundarySeenRef.current = false;

      if (pacerOnly || !speechSupported) {
        startPacerTimer(pIndex, startWordIdx, true);
        return;
      }

      try {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(sliceText);
        utterance.lang = 'en-US';
        // ~150 WPM maps cleanly to speechSynthesis rate 1.0
        utterance.rate = Math.max(0.5, Math.min(1.75, wpmRef.current / 150));
        if (selectedVoice) utterance.voice = selectedVoice;

        // Precompute character offsets of each word in sliceText for boundary matching
        const wordOffsets: number[] = [];
        let cursor = 0;
        const slicedWords = words.slice(startWordIdx);
        for (const w of slicedWords) {
          const foundAt = sliceText.indexOf(w, cursor);
          wordOffsets.push(foundAt >= 0 ? foundAt : cursor);
          cursor = (foundAt >= 0 ? foundAt : cursor) + w.length;
        }

        utterance.onboundary = (event) => {
          if (event.name === 'word') {
            boundarySeenRef.current = true;
            clearPacerTimer();
            const charIdx = event.charIndex;
            let matched = 0;
            for (let i = 0; i < wordOffsets.length; i++) {
              if (wordOffsets[i] <= charIdx + 1) {
                matched = i;
              } else {
                break;
              }
            }
            setActiveWordInParagraph(startWordIdx + matched);
          }
        };

        utterance.onend = () => {
          clearPacerTimer();
          if (!isPlayingRef.current) return;
          if (pIndex + 1 < paragraphs.length) {
            runParagraph(pIndex + 1, 0);
          } else {
            isPlayingRef.current = false;
            setIsPlaying(false);
            setIsPaused(false);
            setActiveWordInParagraph(-1);
            onCompleteRef.current?.();
          }
        };

        utterance.onerror = () => {
          clearPacerTimer();
        };

        window.speechSynthesis.speak(utterance);
        // Start gentle fallback pacer in case this browser doesn't emit onboundary
        startPacerTimer(pIndex, startWordIdx, false);
      } catch {
        setPacerOnly(true);
        startPacerTimer(pIndex, startWordIdx, true);
      }
    },
    [
      clearPacerTimer,
      pacerOnly,
      paragraphWords,
      paragraphs,
      selectedVoice,
      speechSupported,
      startPacerTimer,
    ]
  );

  const playFrom = useCallback(
    (pIndex = 0, wordIdx = 0) => {
      isPlayingRef.current = true;
      setIsPlaying(true);
      setIsPaused(false);
      runParagraph(pIndex, wordIdx);
    },
    [runParagraph]
  );

  const togglePlayPause = useCallback(() => {
    if (isPlaying && !isPaused) {
      isPlayingRef.current = false;
      clearPacerTimer();
      if (speechSupported && !pacerOnly) {
        try {
          window.speechSynthesis.cancel();
        } catch {
          // Ignore
        }
      }
      setIsPlaying(false);
      setIsPaused(true);
    } else {
      const resumeP = activeParagraphIndex;
      const resumeW = Math.max(0, activeWordInParagraph);
      playFrom(resumeP, resumeW);
    }
  }, [
    activeParagraphIndex,
    activeWordInParagraph,
    clearPacerTimer,
    isPaused,
    isPlaying,
    pacerOnly,
    playFrom,
    speechSupported,
  ]);

  // If user adjusts WPM while playing, immediately apply the new pace from current word
  const applyWpmChange = useCallback(() => {
    if (isPlayingRef.current) {
      const resumeP = activeParagraphIndex;
      const resumeW = Math.max(0, activeWordInParagraph);
      window.setTimeout(() => {
        if (isPlayingRef.current) {
          runParagraph(resumeP, resumeW);
        }
      }, 40);
    }
  }, [activeParagraphIndex, activeWordInParagraph, runParagraph]);

  const progressRatio = useMemo(() => {
    if (totalWords === 0 || activeWordInParagraph < 0) return 0;
    let completed = 0;
    for (let i = 0; i < activeParagraphIndex; i++) {
      completed += paragraphWords[i]?.length || 0;
    }
    completed += Math.max(0, activeWordInParagraph);
    return Math.min(1, completed / totalWords);
  }, [activeParagraphIndex, activeWordInParagraph, paragraphWords, totalWords]);

  return {
    speechSupported,
    voices,
    selectedVoice,
    selectedVoiceURI,
    setSelectedVoiceURI,
    isPlaying,
    isPaused,
    pacerOnly,
    setPacerOnly,
    activeParagraphIndex,
    activeWordInParagraph,
    totalWords,
    progressRatio,
    playFrom,
    togglePlayPause,
    stop,
    applyWpmChange,
  };
}
