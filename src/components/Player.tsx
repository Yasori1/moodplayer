import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import type { MusicTrack } from "../types/deezer";

interface Props {
  track: MusicTrack | null;
  color: string;
  moodLabel: string;
  onPrev: () => void;
  onNext: () => void;
  hasPrev: boolean;
  hasNext: boolean;
}

export default function Player({ track, color, moodLabel, onPrev, onNext, hasPrev, hasNext }: Props) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (audioRef.current && track) {
      audioRef.current.src = track.previewUrl;
      audioRef.current.play();
      setPlaying(true);
      setProgress(0);
    }
  }, [track]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (playing) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setPlaying(!playing);
  };

  const handleTimeUpdate = () => {
    if (!audioRef.current) return;
    const pct = (audioRef.current.currentTime / audioRef.current.duration) * 100;
    setProgress(pct);
  };

  if (!track) {
    return (
      <div className="player-empty">
        <p>🎵</p>
        <p>Bir şarkı seç</p>
      </div>
    );
  }

  return (
    <motion.div className="player" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} key={track.id}>
      <audio ref={audioRef} onTimeUpdate={handleTimeUpdate} onEnded={() => setPlaying(false)} />
      <motion.img
        src={track.coverUrl}
        alt={track.album}
        className="player-cover"
        animate={{ rotate: playing ? 360 : 0 }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        style={{ borderColor: color }}
      />
      <h3 className="player-title">{track.title}</h3>
      <p className="player-artist">{track.artist}</p>
      <p className="player-album">{track.album}</p>
      <p className="player-genre">{track.genre}</p>
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%`, background: color }} />
      </div>
      <div className="player-controls">
        <motion.button
          className="nav-btn"
          style={{ borderColor: color, color }}
          onClick={onPrev}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          disabled={!hasPrev}
        >
          ⏮️
        </motion.button>
        <motion.button className="play-btn" style={{ background: color }} onClick={togglePlay} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
          {playing ? "⏸" : "▶️"}
        </motion.button>
        <motion.button
          className="nav-btn"
          style={{ borderColor: color, color }}
          onClick={onNext}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          disabled={!hasNext}
        >
          ⏭️
        </motion.button>
      </div>
      <a href={track.link} target="_blank" rel="noreferrer noopener" className="action-btn" style={{ borderColor: color, color }}>
        iTunes'da Aç 🎵
      </a>
      <a
        href={`https://www.youtube.com/results?search_query=${encodeURIComponent(`${track.artist} ${track.title}`)}`}
        target="_blank"
        rel="noreferrer noopener"
        className="action-btn"
        style={{ borderColor: color, color }}
      >
        YouTube'da Dinle ▶
      </a>
      <p className="mood-badge" style={{ background: color + "30", color }}>{moodLabel}</p>
    </motion.div>
  );
}