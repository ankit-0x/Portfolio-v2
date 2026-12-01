import React, { useRef, useState, useEffect, useCallback } from "react";
import { FaPlay, FaPause } from "react-icons/fa";

const PLAYLIST = [
  "/iwasneverthere.mp3",
  "/escapism.mp3",
  "/blue.mp3",
  "/YAD.mp3",
  "/stars.mp3",
];

function createShuffledQueue(excludeIndex = -1) {
  const indices = PLAYLIST.map((_, idx) => idx).filter(
    (idx) => idx !== excludeIndex
  );

  for (let i = indices.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }

  return indices;
}

const MusicPlayer = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [infoText, setInfoText] = useState("Wanna play music while scrolling?");

  const audioRef = useRef(null);
  const canPlayCleanupRef = useRef(null);
  const clickTimeoutRef = useRef(null);
  const lastTouchTimeRef = useRef(0);
  const skipNextClickRef = useRef(false);
  const currentIndexRef = useRef(0);
  const isPlayingRef = useRef(false);
  const isActiveAreaRef = useRef(false);
  const shuffleQueueRef = useRef(createShuffledQueue(0));

  useEffect(() => {
    currentIndexRef.current = currentTrackIndex;
  }, [currentTrackIndex]);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  const clearPendingCanPlay = useCallback(() => {
    if (canPlayCleanupRef.current) {
      canPlayCleanupRef.current();
      canPlayCleanupRef.current = null;
    }
  }, []);

  const clearPendingClick = useCallback(() => {
    if (clickTimeoutRef.current) {
      clearTimeout(clickTimeoutRef.current);
      clickTimeoutRef.current = null;
    }
  }, []);

  const safePlay = useCallback(async (audio) => {
    try {
      await audio.play();
      setIsPlaying(true);
      setInfoText("Double tap to change the music");
    } catch {
      setIsPlaying(false);
      setInfoText("Wanna play music while scrolling?");
    }
  }, []);

  const playTrackAtIndex = useCallback(
    (index, shouldPlay) => {
      const audio = audioRef.current;
      if (!audio) return;

      const targetSrc = PLAYLIST[index];
      clearPendingCanPlay();

      const alreadyLoadedSameSrc =
        audio.getAttribute("src") === targetSrc && audio.readyState >= 1;

      if (!alreadyLoadedSameSrc) {
        audio.src = targetSrc;
        audio.load();
      }

      audio.muted = false;
      if (!audio.volume) {
        audio.volume = 0.6;
      }

      if (!shouldPlay) {
        setIsPlaying(false);
        setInfoText("Wanna play music while scrolling?");
        return;
      }

      if (audio.readyState >= 3) {
        safePlay(audio);
        return;
      }

      const onCanPlay = () => {
        clearPendingCanPlay();
        safePlay(audio);
      };

      audio.addEventListener("canplay", onCanPlay);
      canPlayCleanupRef.current = () => {
        audio.removeEventListener("canplay", onCanPlay);
      };
    },
    [clearPendingCanPlay, safePlay]
  );

  const togglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const currentlyPlaying = isPlayingRef.current || !audio.paused;

    if (currentlyPlaying) {
      clearPendingCanPlay();
      audio.pause();
      setIsPlaying(false);
      setInfoText("Wanna play music while scrolling?");
    } else {
      playTrackAtIndex(currentIndexRef.current, true);
    }
  }, [clearPendingCanPlay, playTrackAtIndex]);

  const getNextNonRepeatingIndex = useCallback(() => {
    if (PLAYLIST.length <= 1) return 0;

    if (shuffleQueueRef.current.length === 0) {
      shuffleQueueRef.current = createShuffledQueue(currentIndexRef.current);
    }

    const nextIndex = shuffleQueueRef.current.shift();
    return nextIndex !== undefined ? nextIndex : 0;
  }, []);

  const shuffleNextTrack = useCallback(() => {
    const audio = audioRef.current;
    const wasPlaying = isPlayingRef.current || (audio ? !audio.paused : false);
    const nextIndex = getNextNonRepeatingIndex();

    currentIndexRef.current = nextIndex;
    setCurrentTrackIndex(nextIndex);
    playTrackAtIndex(nextIndex, wasPlaying);
  }, [getNextNonRepeatingIndex, playTrackAtIndex]);

  const handleTrackEnd = useCallback(() => {
    shuffleNextTrack();
  }, [shuffleNextTrack]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.preload = "auto";
    audio.volume = 0.6;
    audio.muted = false;

    const onPlay = () => setIsPlaying(true);
    const onPause = () => {
      if (!audio.ended) {
        setIsPlaying(false);
      }
    };
    const onError = () => {
      setIsPlaying(false);
      setInfoText("Unable to load audio track");
    };

    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("error", onError);

    return () => {
      clearPendingCanPlay();
      clearPendingClick();
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("error", onError);
    };
  }, [clearPendingCanPlay, clearPendingClick]);

  // Adjust volume with ArrowUp / ArrowDown only when hovering or focused on the player
  useEffect(() => {
    const handleVolumeKeys = (e) => {
      if (!isActiveAreaRef.current) return;
      const audio = audioRef.current;
      if (!audio) return;

      if (e.key === "ArrowUp") {
        e.preventDefault();
        audio.volume = Math.min(
          1,
          Math.round((audio.volume + 0.05) * 100) / 100
        );
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        audio.volume = Math.max(
          0,
          Math.round((audio.volume - 0.05) * 100) / 100
        );
      }
    };

    window.addEventListener("keydown", handleVolumeKeys, { passive: false });
    return () => window.removeEventListener("keydown", handleVolumeKeys);
  }, []);

  const handleTouchStart = () => {
    isActiveAreaRef.current = true;
    const now = Date.now();

    if (now - lastTouchTimeRef.current < 360) {
      clearPendingClick();
      lastTouchTimeRef.current = 0;
      skipNextClickRef.current = true;
      shuffleNextTrack();
      return;
    }

    lastTouchTimeRef.current = now;
  };

  const handleClick = (e) => {
    if (skipNextClickRef.current) {
      skipNextClickRef.current = false;
      clearPendingClick();
      return;
    }

    if (e.detail === 0) {
      togglePlay();
      return;
    }

    if (clickTimeoutRef.current) {
      clearPendingClick();
      shuffleNextTrack();
    } else {
      clickTimeoutRef.current = setTimeout(() => {
        clickTimeoutRef.current = null;
        togglePlay();
      }, 240);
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
      <p className="rounded-full border border-white/10 bg-[#080d1b]/90 px-3 py-1 text-[11px] italic text-gray-300 shadow-md backdrop-blur-md">
        {infoText}
      </p>

      <audio
        ref={audioRef}
        src={PLAYLIST[0]}
        onEnded={handleTrackEnd}
        preload="auto"
      />

      <button
        type="button"
        onClick={handleClick}
        onTouchStart={handleTouchStart}
        style={{
          background: "linear-gradient(135deg, #00d4ff, #3b82f6, #7c3aed)",
          boxShadow: isPlaying
            ? "0 0 22px rgba(0, 212, 255, 0.55), 0 0 36px rgba(124, 58, 237, 0.35)"
            : "0 0 16px rgba(0, 212, 255, 0.3)",
        }}
        className="flex h-12 w-12 transform items-center justify-center rounded-full border border-white/20 text-white transition-all duration-300 hover:scale-110 active:scale-95 sm:h-13 sm:w-13"
        aria-label={isPlaying ? "Pause music" : "Play music"}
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