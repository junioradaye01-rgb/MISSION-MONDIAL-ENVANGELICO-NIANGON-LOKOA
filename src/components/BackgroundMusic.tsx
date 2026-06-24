import React, { useState, useEffect, useRef } from 'react';
import { Music, Play, Pause, SkipForward, SkipBack, Volume2, VolumeX, Sparkles, X } from 'lucide-react';

interface Track {
  title: string;
  artist: string;
  url: string;
}

const TRACKS: Track[] = [
  {
    title: "Mélodie Céleste",
    artist: "Fondation Jokeirrocher • Piano & Pad",
    url: "https://assets.mixkit.co/music/preview/mixkit-beautiful-dream-493.mp3"
  },
  {
    title: "Paix Intérieure",
    artist: "Fondation Jokeirrocher • Ambiance Sereine",
    url: "https://assets.mixkit.co/music/preview/mixkit-serene-view-1188.mp3"
  },
  {
    title: "Fleuve de Vie",
    artist: "Fondation Jokeirrocher • Synthé Doux",
    url: "https://assets.mixkit.co/music/preview/mixkit-dreaming-big-1085.mp3"
  }
];

export default function BackgroundMusic() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [userVolume, setUserVolume] = useState(0.2); // Default volume (20% is perfect for background)
  const [isMuted, setIsMuted] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [showTooltip, setShowTooltip] = useState(true);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Initialize Audio element
  useEffect(() => {
    const audio = new Audio();
    audio.loop = true;
    audio.preload = "auto";
    audio.crossOrigin = "anonymous";
    audio.src = TRACKS[currentTrackIndex].url;
    audio.volume = 0; // Starts at 0 for fade-in
    audioRef.current = audio;

    // Save playing state to handle potential pauses by browser
    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);

    // Dynamic auto-dismiss tooltip after 8 seconds
    const tooltipTimer = setTimeout(() => {
      setShowTooltip(false);
    }, 8000);

    return () => {
      clearTimeout(tooltipTimer);
      if (fadeIntervalRef.current) clearInterval(fadeIntervalRef.current);
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  // Update track source when index changes
  const changeTrack = async (newIndex: number) => {
    if (!audioRef.current) return;

    // Smooth fade out current track
    await fadeVolume(0, 400);
    audioRef.current.pause();

    // Change source
    setCurrentTrackIndex(newIndex);
    audioRef.current.src = TRACKS[newIndex].url;
    audioRef.current.load();

    if (isPlaying) {
      try {
        await audioRef.current.play();
        // Smooth fade in new track to the user's selected volume
        await fadeVolume(isMuted ? 0 : userVolume, 600);
      } catch (err) {
        console.warn("Autoplay blocked or stream issue:", err);
        setIsPlaying(false);
      }
    } else {
      audioRef.current.volume = 0;
    }
  };

  // Helper function to fade audio volume smoothly (le "son en doux")
  const fadeVolume = (targetVolume: number, durationMs: number): Promise<void> => {
    return new Promise((resolve) => {
      if (!audioRef.current) {
        resolve();
        return;
      }

      if (fadeIntervalRef.current) {
        clearInterval(fadeIntervalRef.current);
      }

      const startVolume = audioRef.current.volume;
      const step = (targetVolume - startVolume) / (durationMs / 30);
      let currentVol = startVolume;

      fadeIntervalRef.current = setInterval(() => {
        if (!audioRef.current) {
          if (fadeIntervalRef.current) clearInterval(fadeIntervalRef.current);
          resolve();
          return;
        }

        currentVol += step;
        
        // Boundaries safety checks
        if (step > 0 && currentVol >= targetVolume) {
          audioRef.current.volume = targetVolume;
          clearInterval(fadeIntervalRef.current!);
          resolve();
        } else if (step < 0 && currentVol <= targetVolume) {
          audioRef.current.volume = targetVolume;
          clearInterval(fadeIntervalRef.current!);
          resolve();
        } else if (currentVol < 0) {
          audioRef.current.volume = 0;
          clearInterval(fadeIntervalRef.current!);
          resolve();
        } else if (currentVol > 1) {
          audioRef.current.volume = 1;
          clearInterval(fadeIntervalRef.current!);
          resolve();
        } else {
          audioRef.current.volume = currentVol;
        }
      }, 30);
    });
  };

  // Handle Play/Pause toggle
  const togglePlay = async () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      // Smooth fade out, then pause
      setShowTooltip(false);
      await fadeVolume(0, 500);
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      // Start at 0 volume and play, then smooth fade in
      setShowTooltip(false);
      audioRef.current.volume = 0;
      try {
        await audioRef.current.play();
        setIsPlaying(true);
        await fadeVolume(isMuted ? 0 : userVolume, 800);
      } catch (err) {
        console.warn("Lecture bloquée par le navigateur. Interaction utilisateur requise.", err);
        // Fallback alert is not needed, we just open the panel so they know what it is
        setIsExpanded(true);
      }
    }
  };

  // Handle Volume Slider changes
  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setUserVolume(val);
    if (val > 0) {
      setIsMuted(false);
    }
    if (audioRef.current && !isMuted) {
      audioRef.current.volume = val;
    }
  };

  // Handle Mute/Unmute
  const toggleMute = () => {
    if (!audioRef.current) return;
    const nextMuteState = !isMuted;
    setIsMuted(nextMuteState);
    
    if (nextMuteState) {
      // Smooth mute
      fadeVolume(0, 200);
    } else {
      // Smooth unmute
      fadeVolume(userVolume, 300);
    }
  };

  const handleNext = () => {
    const nextIndex = (currentTrackIndex + 1) % TRACKS.length;
    changeTrack(nextIndex);
  };

  const handlePrev = () => {
    const prevIndex = (currentTrackIndex - 1 + TRACKS.length) % TRACKS.length;
    changeTrack(prevIndex);
  };

  const currentTrack = TRACKS[currentTrackIndex];

  return (
    <div id="ambient-audio-player" className="relative flex flex-col items-end">
      {/* Styles for dynamic custom visual equalizer */}
      <style>{`
        @keyframes eq-bounce {
          0%, 100% { height: 4px; }
          50% { height: 18px; }
        }
        .eq-bar {
          width: 3px;
          background-color: #10b981;
          border-radius: 9999px;
          transition: height 0.15s ease-out;
        }
        .eq-bar-active {
          animation: eq-bounce 0.8s ease-in-out infinite;
        }
        .eq-1 { animation-delay: 0.1s; }
        .eq-2 { animation-delay: 0.3s; }
        .eq-3 { animation-delay: 0s; }
        .eq-4 { animation-delay: 0.5s; }
        .eq-5 { animation-delay: 0.2s; }
      `}</style>

      {/* Floating interactive tooltip hint */}
      {showTooltip && !isPlaying && !isExpanded && (
        <div className="absolute bottom-14 right-0 mb-2 w-64 bg-slate-900/95 backdrop-blur-md border border-emerald-500/30 text-white rounded-xl px-4 py-3 shadow-2xl flex items-start gap-3 z-50 animate-bounce">
          <div className="bg-emerald-950/50 p-2 rounded-lg border border-emerald-500/20 text-emerald-400 mt-0.5">
            <Music className="h-4 w-4" />
          </div>
          <div className="flex-1 text-xs">
            <p className="font-bold text-emerald-400">Fondation Jokeirrocher</p>
            <p className="text-slate-300 mt-0.5 leading-relaxed">Atmosphère de prière &amp; fond musical doux.</p>
          </div>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              setShowTooltip(false);
            }}
            className="text-slate-400 hover:text-white cursor-pointer mt-0.5"
          >
            <X className="h-3 w-3" />
          </button>
        </div>
      )}

      {/* Main Expanded Player Panel */}
      {isExpanded ? (
        <div className="mb-3 w-72 sm:w-80 bg-slate-950/95 backdrop-blur-md border border-purple-900/40 rounded-2xl p-4 shadow-2xl flex flex-col gap-3.5 z-40 animate-in fade-in slide-in-from-bottom-4 duration-300">
          
          {/* Header of player */}
          <div className="flex items-center justify-between border-b border-slate-900 pb-2.5">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-emerald-400 animate-pulse" />
              <span className="text-[11px] font-mono uppercase tracking-widest text-emerald-400 font-bold">
                Fondation Jokeirrocher • Son
              </span>
            </div>
            <button
              onClick={() => setIsExpanded(false)}
              className="text-slate-400 hover:text-white hover:bg-slate-900 p-1 rounded-lg transition-all cursor-pointer"
              title="Réduire"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Current track info & equalizer */}
          <div className="flex items-center gap-3.5 bg-slate-900/40 p-3 rounded-xl border border-slate-900">
            <div className="relative h-12 w-12 rounded-lg bg-gradient-to-tr from-purple-900/40 to-emerald-950/50 flex items-center justify-center border border-purple-800/20 overflow-hidden group">
              {isPlaying ? (
                // Dancing Equalizer Bars when playing
                <div className="flex items-end justify-center gap-0.5 h-6 w-8">
                  <div className="eq-bar eq-bar-active eq-1" />
                  <div className="eq-bar eq-bar-active eq-2" />
                  <div className="eq-bar eq-bar-active eq-3" />
                  <div className="eq-bar eq-bar-active eq-4" />
                  <div className="eq-bar eq-bar-active eq-5" />
                </div>
              ) : (
                <Music className="h-5 w-5 text-slate-500" />
              )}
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-white truncate">{currentTrack.title}</p>
              <p className="text-[10px] text-slate-400 truncate mt-0.5">{currentTrack.artist}</p>
            </div>
          </div>

          {/* Player controls */}
          <div className="flex items-center justify-center gap-5 my-1">
            <button
              onClick={handlePrev}
              className="p-2 text-slate-400 hover:text-white hover:bg-slate-900 rounded-full transition-all cursor-pointer"
              title="Morceau précédent"
            >
              <SkipBack className="h-4 w-4" />
            </button>

            <button
              onClick={togglePlay}
              className={`p-3.5 rounded-full shadow-lg transition-all duration-300 transform active:scale-95 cursor-pointer ${
                isPlaying 
                  ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-950/50' 
                  : 'bg-white hover:bg-slate-100 text-slate-950 shadow-white/10'
              }`}
              title={isPlaying ? "Mettre en pause" : "Écouter la mélodie"}
            >
              {isPlaying ? <Pause className="h-5 w-5 fill-current" /> : <Play className="h-5 w-5 fill-current ml-0.5" />}
            </button>

            <button
              onClick={handleNext}
              className="p-2 text-slate-400 hover:text-white hover:bg-slate-900 rounded-full transition-all cursor-pointer"
              title="Morceau suivant"
            >
              <SkipForward className="h-4 w-4" />
            </button>
          </div>

          {/* Volume and track indicators */}
          <div className="flex items-center gap-3 border-t border-slate-900 pt-3">
            <button
              onClick={toggleMute}
              className="text-slate-400 hover:text-white transition-all cursor-pointer"
              title={isMuted ? "Activer le son" : "Couper le son"}
            >
              {isMuted || userVolume === 0 ? (
                <VolumeX className="h-4 w-4 text-red-400" />
              ) : (
                <Volume2 className="h-4 w-4 text-emerald-400" />
              )}
            </button>

            <input
              type="range"
              min="0"
              max="0.5" // Max out at 50% so background music remains soft and gentle
              step="0.01"
              value={isMuted ? 0 : userVolume}
              onChange={handleVolumeChange}
              className="flex-1 h-1 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-emerald-500 focus:outline-none"
              title="Contrôle de volume"
            />
            
            <span className="text-[10px] font-mono text-slate-500 select-none min-w-[20px] text-right">
              {Math.round((isMuted ? 0 : userVolume) * 200)}%
            </span>
          </div>

          {/* Track indicators pagination */}
          <div className="flex justify-center gap-1.5 mt-0.5">
            {TRACKS.map((_, i) => (
              <button
                key={i}
                onClick={() => changeTrack(i)}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  i === currentTrackIndex ? 'w-4 bg-emerald-500' : 'w-1.5 bg-slate-800 hover:bg-slate-700'
                }`}
                title={`Aller à la piste ${i + 1}`}
              />
            ))}
          </div>

        </div>
      ) : (
        /* Floating Round Trigger Button next to settings button */
        <button
          onClick={() => setIsExpanded(true)}
          className={`h-12 w-12 rounded-full border shadow-xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all cursor-pointer group relative ${
            isPlaying 
              ? 'bg-emerald-950/80 text-emerald-400 border-emerald-500/40 shadow-emerald-950/30' 
              : 'bg-slate-900 text-slate-400 border-slate-800 shadow-slate-950/50 hover:text-white'
          }`}
          title="Musique douce d'ambiance"
        >
          {isPlaying ? (
            // Equalizer animation instead of static icon when active
            <div className="flex items-end justify-center gap-[1.5px] h-4 w-5">
              <div className="eq-bar eq-bar-active eq-1 !bg-emerald-400" />
              <div className="eq-bar eq-bar-active eq-2 !bg-emerald-400" />
              <div className="eq-bar eq-bar-active eq-3 !bg-emerald-400" />
            </div>
          ) : (
            <Music className="h-5 w-5 group-hover:rotate-12 transition-all" />
          )}

          {/* Gentle pulse animation when playing */}
          {isPlaying && (
            <span className="absolute -inset-0.5 rounded-full border border-emerald-500/30 animate-ping opacity-60 pointer-events-none" />
          )}
        </button>
      )}
    </div>
  );
}
