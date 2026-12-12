import React, { useRef, useState, useEffect, useCallback } from 'react';
import { FaPlay, FaPause } from 'react-icons/fa';

const PLAYLIST = [
  '/iwasneverthere.mp3',
  '/escapism.mp3',
  '/blue.mp3',
  '/YAD.mp3',
  '/stars.mp3',
];

const VOLUME = 0.6;
const CLICK_DELAY = 260;
const DOUBLE_TAP_DELAY = 260;

// Create a random queue without repeating the current song.
function createShuffledQueue(excludeIndex = -1) {
  const indices = PLAYLIST.map((_, index) => index).filter(
    (index) => index !== excludeIndex
  );

  for (let i = indices.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }

  return indices;
}

// Prepare an audio element for a particular track.
function preloadTrack(audio, index) {
  if (!audio) return;

  const source = PLAYLIST[index];

  audio.preload = 'auto';
  audio.volume = VOLUME;

  if (audio.getAttribute('src') !== source) {
    audio.src = source;
    audio.load();
  }
}

const MusicPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [infoText, setInfoText] = useState('Wanna play music while scrolling?');

  // Two audio elements: one active, one preloading.
  const audioARef = useRef(null);
  const audioBRef = useRef(null);

  const activeSlotRef = useRef(0);
  const currentIndexRef = useRef(0);

  const isPlayingRef = useRef(false);
  const playRequestRef = useRef(0);

  const shuffleQueueRef = useRef(createShuffledQueue(0));

  const clickTimeoutRef = useRef(null);
  const lastTouchTimeRef = useRef(0);
  const skipNextClickRef = useRef(false);

  const isActiveAreaRef = useRef(false);

  const getAudio = useCallback((slot) => {
    return slot === 0 ? audioARef.current : audioBRef.current;
  }, []);

  const updatePlaying = useCallback((value) => {
    isPlayingRef.current = value;
    setIsPlaying(value);
  }, []);

  const clearPendingClick = useCallback(() => {
    if (clickTimeoutRef.current !== null) {
      clearTimeout(clickTimeoutRef.current);
      clickTimeoutRef.current = null;
    }
  }, []);

  // Play immediately without waiting for canplay.
  // The browser handles buffering internally.
  const safePlay = useCallback(
    (audio, slot) => {
      if (!audio) return;

      const requestId = ++playRequestRef.current;

      try {
        const playPromise = audio.play();

        if (playPromise && typeof playPromise.then === 'function') {
          playPromise
            .then(() => {
              if (
                requestId === playRequestRef.current &&
                slot === activeSlotRef.current
              ) {
                updatePlaying(true);
                setInfoText('Double tap to change the music');
              }
            })
            .catch(() => {
              if (
                requestId === playRequestRef.current &&
                slot === activeSlotRef.current
              ) {
                updatePlaying(false);
                setInfoText('Tap to play music');
              }
            });
        } else {
          updatePlaying(true);
        }
      } catch {
        updatePlaying(false);
        setInfoText('Unable to play audio');
      }
    },
    [updatePlaying]
  );

  // Initialize current and next tracks.
  useEffect(() => {
    const audioA = audioARef.current;
    const audioB = audioBRef.current;

    if (!audioA || !audioB) return;

    preloadTrack(audioA, 0);
    preloadTrack(audioB, shuffleQueueRef.current[0]);

    return () => {
      playRequestRef.current++;

      clearPendingClick();

      audioA.pause();
      audioB.pause();

      audioA.removeAttribute('src');
      audioB.removeAttribute('src');

      audioA.load();
      audioB.load();
    };
  }, [clearPendingClick]);

  // Get next random, non-repeating song.
  const getNextTrack = useCallback(() => {
    if (shuffleQueueRef.current.length === 0) {
      shuffleQueueRef.current = createShuffledQueue(currentIndexRef.current);
    }

    return shuffleQueueRef.current.shift();
  }, []);

  // Switch audio elements instead of repeatedly reloading
  // the currently playing audio element.
  const shuffleNextTrack = useCallback(
    (forcePlay = false) => {
      const currentSlot = activeSlotRef.current;
      const nextSlot = currentSlot === 0 ? 1 : 0;

      const currentAudio = getAudio(currentSlot);
      const nextAudio = getAudio(nextSlot);

      if (!currentAudio || !nextAudio) return;

      const nextIndex = getNextTrack();

      if (nextIndex === undefined) return;

      const wasPlaying = forcePlay || !currentAudio.paused;

      // Ensure the next audio has the correct source.
      preloadTrack(nextAudio, nextIndex);

      // Update active track before pausing old audio.
      activeSlotRef.current = nextSlot;
      currentIndexRef.current = nextIndex;

      currentAudio.pause();

      nextAudio.currentTime = 0;

      if (wasPlaying) {
        // Call play immediately; don't wait for canplay.
        safePlay(nextAudio, nextSlot);
      } else {
        updatePlaying(false);
        setInfoText('Wanna play music while scrolling?');
      }

      // Prepare another track in the background.
      if (shuffleQueueRef.current.length === 0) {
        shuffleQueueRef.current = createShuffledQueue(nextIndex);
      }

      const upcomingIndex = shuffleQueueRef.current[0];

      if (upcomingIndex !== undefined) {
        preloadTrack(currentAudio, upcomingIndex);
      }
    },
    [getAudio, getNextTrack, safePlay, updatePlaying]
  );

  // Play / pause current track.
  const togglePlay = useCallback(() => {
    const audio = getAudio(activeSlotRef.current);

    if (!audio) return;

    if (!audio.paused) {
      playRequestRef.current++;

      audio.pause();

      updatePlaying(false);
      setInfoText('Wanna play music while scrolling?');
    } else {
      safePlay(audio, activeSlotRef.current);
    }
  }, [getAudio, safePlay, updatePlaying]);

  // Handle song ending.
  const handleTrackEnd = useCallback(
    (slot) => {
      if (slot !== activeSlotRef.current) return;

      shuffleNextTrack(true);
    },
    [shuffleNextTrack]
  );

  // Audio keyboard volume controls.
  useEffect(() => {
    const handleVolumeKeys = (event) => {
      if (!isActiveAreaRef.current) return;

      const audio = getAudio(activeSlotRef.current);

      if (!audio) return;

      if (event.key === 'ArrowUp') {
        event.preventDefault();

        audio.volume = Math.min(
          1,
          Math.round((audio.volume + 0.05) * 100) / 100
        );
      }

      if (event.key === 'ArrowDown') {
        event.preventDefault();

        audio.volume = Math.max(
          0,
          Math.round((audio.volume - 0.05) * 100) / 100
        );
      }
    };

    window.addEventListener('keydown', handleVolumeKeys);

    return () => {
      window.removeEventListener('keydown', handleVolumeKeys);
    };
  }, [getAudio]);

  // Detect mobile double taps.
  const handlePointerDown = (event) => {
    isActiveAreaRef.current = true;

    if (event.pointerType !== 'touch') return;

    const now = Date.now();

    if (
      lastTouchTimeRef.current &&
      now - lastTouchTimeRef.current < DOUBLE_TAP_DELAY
    ) {
      clearPendingClick();

      lastTouchTimeRef.current = 0;
      skipNextClickRef.current = true;

      shuffleNextTrack();
    } else {
      lastTouchTimeRef.current = now;
    }
  };

  // Desktop double click and single click handling.
  const handleClick = (event) => {
    if (skipNextClickRef.current) {
      skipNextClickRef.current = false;
      clearPendingClick();
      return;
    }

    // Keyboard and accessibility activation.
    if (event.detail === 0) {
      togglePlay();
      return;
    }

    if (clickTimeoutRef.current !== null) {
      clearPendingClick();
      shuffleNextTrack();
    } else {
      clickTimeoutRef.current = setTimeout(() => {
        clickTimeoutRef.current = null;
        togglePlay();
      }, CLICK_DELAY);
    }
  };

  return (
    <div
      onMouseEnter={() => {
        isActiveAreaRef.current = true;
      }}
      onMouseLeave={() => {
        isActiveAreaRef.current = false;
      }}
      onFocus={() => {
        isActiveAreaRef.current = true;
      }}
      onBlur={() => {
        isActiveAreaRef.current = false;
      }}
      className="fixed right-6 bottom-6 z-50 flex flex-col items-end space-y-2 sm:items-center"
    >
      <p
        className="rounded-full border border-white/10 bg-[#080d1b]/90 px-3 py-1 text-[11px] italic text-gray-300 shadow-md backdrop-blur-md"
        aria-live="polite"
      >
        {infoText}
      </p>

      {/* Active audio player */}
      <audio
        ref={audioARef}
        preload="auto"
        onEnded={() => handleTrackEnd(0)}
        onPlay={() => {
          if (activeSlotRef.current === 0) {
            updatePlaying(true);
          }
        }}
        onPause={(event) => {
          if (activeSlotRef.current === 0 && !event.currentTarget.ended) {
            updatePlaying(false);
          }
        }}
        onError={() => {
          if (activeSlotRef.current === 0) {
            updatePlaying(false);
            setInfoText('Unable to load audio track');
          }
        }}
      />

      {/* Background preloader / alternate player */}
      <audio
        ref={audioBRef}
        preload="auto"
        onEnded={() => handleTrackEnd(1)}
        onPlay={() => {
          if (activeSlotRef.current === 1) {
            updatePlaying(true);
          }
        }}
        onPause={(event) => {
          if (activeSlotRef.current === 1 && !event.currentTarget.ended) {
            updatePlaying(false);
          }
        }}
        onError={() => {
          if (activeSlotRef.current === 1) {
            updatePlaying(false);
            setInfoText('Unable to load audio track');
          }
        }}
      />

      <button
        type="button"
        onClick={handleClick}
        onPointerDown={handlePointerDown}
        onPointerEnter={() => {
          isActiveAreaRef.current = true;
        }}
        onPointerLeave={() => {
          isActiveAreaRef.current = false;
        }}
        style={{
          background: 'linear-gradient(135deg, #00d4ff, #3b82f6, #7c3aed)',

          boxShadow: isPlaying
            ? '0 0 22px rgba(0, 212, 255, 0.55), 0 0 36px rgba(124, 58, 237, 0.35)'
            : '0 0 16px rgba(0, 212, 255, 0.3)',

          touchAction: 'manipulation',
        }}
        className="flex h-12 w-12 transform items-center justify-center rounded-full border border-white/20 text-white transition-all duration-300 hover:scale-110 active:scale-95 sm:h-13 sm:w-13"
        aria-label={isPlaying ? 'Pause music' : 'Play music'}
        title="Single click to play/pause, double click to change song"
      >
        {isPlaying ? (
          <FaPause size={17} />
        ) : (
          <FaPlay size={17} className="ml-0.5" />
        )}
      </button>
    </div>
  );
};

export default MusicPlayer;
