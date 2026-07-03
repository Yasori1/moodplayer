import type { MusicTrack } from "../types/deezer";
import TrackCard from "./TrackCard";

interface Props {
  tracks: MusicTrack[];
  activeTrack: MusicTrack | null;
  color: string;
  onSelect: (track: MusicTrack) => void;
  side: "left" | "right";
}

export default function TrackList({ tracks, activeTrack, color, onSelect, side }: Props) {
  const half = Math.ceil(tracks.length / 2);
  const list = side === "left" ? tracks.slice(0, half) : tracks.slice(half);

  if (list.length === 0) return null;

  return (
    <div className="track-list">
      {list.map((track) => (
        <TrackCard
          key={track.id}
          track={track}
          isActive={activeTrack?.id === track.id}
          color={color}
          onClick={onSelect}
        />
      ))}
    </div>
  );
}