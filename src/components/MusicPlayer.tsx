import { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Disc3 } from 'lucide-react';
import { motion } from 'motion/react';

const TRACKS = [
  { id: 1, title: 'Neon Drive (AI Procedural)', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
  { id: 2, title: 'Cyberpunk City (AI Procedural)', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' },
  { id: 3, title: 'Synthwave Nights (AI Procedural)', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' },
];

export function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const track = TRACKS[currentTrackIndex];

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.play().catch((e) => console.log('Audio play error:', e));
    } else {
      audio.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
  };

  return (
    <div className="w-full max-w-sm sm:max-w-md mx-auto relative z-10">
      <div className="absolute inset-0 bg-fuchsia-600/10 blur-xl rounded-full pointer-events-none"></div>
      <div className="relative bg-slate-900 border border-fuchsia-500/40 rounded-2xl p-4 shadow-[0_0_30px_rgba(217,70,239,0.2)] backdrop-blur-md flex flex-col gap-4">

        {/* Hidden Audio Element */}
        <audio
          ref={audioRef}
          src={track.url}
          onEnded={handleNext}
          preload="auto"
        />

        {/* Track Info */}
        <div className="flex items-center gap-4">
          <motion.div
            animate={{ rotate: isPlaying ? 360 : 0 }}
            transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
            className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center border-2 border-fuchsia-400 shadow-[0_0_15px_rgba(217,70,239,0.4)] flex-shrink-0 relative overflow-hidden"
          >
            <Disc3 className="text-fuchsia-400 w-6 h-6 z-10" />
            <div className="absolute inset-0 bg-fuchsia-400/20 mix-blend-overlay"></div>
          </motion.div>

          <div className="flex-1 overflow-hidden">
            <p className="text-[10px] text-fuchsia-400 font-bold tracking-[0.2em] mb-1 uppercase drop-shadow-[0_0_5px_rgba(217,70,239,0.8)]">
              Now Playing
            </p>
            <div className="truncate text-slate-200 font-medium text-sm sm:text-base">
              {track.title}
            </div>
          </div>

          {isPlaying && (
            <div className="flex gap-1 h-6 items-end">
              {[1, 2, 3, 4].map((i) => (
                <motion.div
                  key={i}
                  className="w-1.5 bg-fuchsia-500 rounded-t-sm shadow-[0_0_8px_rgba(217,70,239,0.8)]"
                  animate={{ height: ['20%', '100%', '30%', '80%', '20%'] }}
                  transition={{ repeat: Infinity, duration: 0.8 + (i * 0.2), ease: 'easeInOut' }}
                />
              ))}
            </div>
          )}
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between pt-3 border-t border-fuchsia-500/20">
          <div className="flex items-center justify-center gap-6 flex-1">
            <button 
              onClick={handlePrev} 
              className="p-2 text-slate-400 hover:text-fuchsia-400 transition-colors focus:outline-none hover:drop-shadow-[0_0_8px_rgba(217,70,239,0.8)]"
            >
              <SkipBack className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
            <button
              onClick={handlePlayPause}
              className="w-12 h-12 flex items-center justify-center bg-fuchsia-500 text-slate-900 rounded-full hover:bg-fuchsia-400 hover:shadow-[0_0_20px_rgba(217,70,239,0.8)] transition-all focus:outline-none"
            >
              {isPlaying ? (
                 <Pause className="w-6 h-6 fill-current" />
              ) : (
                 <Play className="w-6 h-6 fill-current ml-1" />
              )}
            </button>
            <button 
              onClick={handleNext} 
              className="p-2 text-slate-400 hover:text-fuchsia-400 transition-colors focus:outline-none hover:drop-shadow-[0_0_8px_rgba(217,70,239,0.8)]"
            >
              <SkipForward className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
