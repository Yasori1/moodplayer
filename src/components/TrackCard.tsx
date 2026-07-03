import { motion } from "framer-motion";
import type { MusicTrack } from "../types/deezer";

interface Props {
  track: MusicTrack;
  isActive: boolean;
  color: string;
  onClick: (track: MusicTrack) => void;
}

export default function TrackCard({ track, isActive, color, onClick }: Props) {
  const stars = Math.round((track.duration / 60000) % 5) + 1;

  return (
    <motion.div
      className={`track-card ${isActive ? "active" : ""}`}
      style={{
        borderColor: isActive ? color : "transparent",
        boxShadow: isActive ? `0 0 15px ${color}60` : "none",
      }}
      onClick={() => onClick(track)}
      whileHover={{ scale: 1.02, x: 4 }}
      whileTap={{ scale: 0.98 }}
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
    >
      <img
        src={track.coverUrl}
        alt={track.album}
        className="track-thumb"
      />
      <div className="track-info">
        <p className="track-title">{track.title}</p>
        <p className="track-artist">{track.artist}</p>
        <p className="track-album">{track.album}</p>
        <div className="track-stars">
          {Array.from({ length: 5 }).map((_, i) => (
            <span key={i} style={{ color: i < stars ? color : "#334155" }}>★</span>
          ))}
        </div>
      </div>
      {isActive && <span className="track-playing">▶</span>}
    </motion.div>
  );
}