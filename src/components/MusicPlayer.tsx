import React, { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

interface MusicPlayerProps {
  playRequested: boolean;
}

export default function MusicPlayer({ playRequested }: MusicPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Elegant royalty-free soft wedding piano & strings track
    const audioUrl = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3";
    const audio = new Audio(audioUrl);
    audio.loop = true;
    audio.volume = 0.35; // Soft volume
    audioRef.current = audio;

    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (playRequested && audioRef.current && !isPlaying) {
      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch((err) => {
          console.log("Autoplay blocked by browser, user needs to click play", err);
        });
    }
  }, [playRequested]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch((err) => {
          console.error("Failed to play audio", err);
        });
    }
  };

  return (
    <button
      id="music-toggle-btn"
      onClick={togglePlay}
      className="fixed bottom-6 right-6 z-50 w-12 h-12 bg-ivory border border-gold/40 rounded-full flex items-center justify-center card-shadow transition-all duration-300 hover:scale-105 group"
      title={isPlaying ? "Mute Music" : "Play Music"}
    >
      {isPlaying ? (
        <div className="relative flex items-center justify-center">
          <Volume2 className="w-5 h-5 text-burgundy group-hover:scale-110 transition-transform" />
          <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-gold"></span>
          </span>
        </div>
      ) : (
        <VolumeX className="w-5 h-5 text-gold group-hover:scale-110 transition-transform" />
      )}
    </button>
  );
}
