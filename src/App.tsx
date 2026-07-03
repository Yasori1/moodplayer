import { useState, useCallback, type KeyboardEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import MoodSelector from "./components/MoodSelector";
import TrackList from "./components/TrackList";
import Player from "./components/Player";
import { useMusic } from "./hooks/useDeezer";
import type { MusicTrack } from "./types/deezer";
import "./index.css";

function App() {
  const { tracks, loading, error, searchTracks } = useMusic();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [activeColor, setActiveColor] = useState("#7c3aed");
  const [activeMoodLabel, setActiveMoodLabel] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const activeTrack = activeIndex !== null ? tracks[activeIndex] ?? null : null;

  const handleMoodSelect = useCallback((query: string, label: string, color: string) => {
    setActiveColor(color);
    setActiveMoodLabel(label);
    setActiveIndex(null);
    searchTracks(query);
  }, [searchTracks]);

  const handleTrackSelect = useCallback((track: MusicTrack) => {
    const index = tracks.findIndex((item) => item.id === track.id);
    if (index !== -1) {
      setActiveIndex(index);
    }
  }, [tracks]);

  const handlePrev = useCallback(() => {
    setActiveIndex((current) => {
      if (current === null || current <= 0) return current;
      return current - 1;
    });
  }, []);

  const handleNext = useCallback(() => {
    setActiveIndex((current) => {
      if (current === null || current >= tracks.length - 1) return current;
      return current + 1;
    });
  }, [tracks.length]);

  const handleSearch = useCallback(() => {
    const trimmed = searchQuery.trim();
    if (!trimmed) return;
    setActiveMoodLabel(trimmed);
    setActiveIndex(null);
    searchTracks(trimmed);
  }, [searchQuery, searchTracks]);

  const handleSearchKeyDown = useCallback((event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      handleSearch();
    }
  }, [handleSearch]);

  return (
    <motion.div
      className="app"
      animate={{
        background: `radial-gradient(ellipse at top, ${activeColor}22 0%, #0f172a 60%)`,
      }}
      transition={{ duration: 1 }}
    >
      {/* RGB arka plan efekti */}
      <motion.div
        className="rgb-bg"
        animate={{
          background: `linear-gradient(135deg, ${activeColor}15, transparent 50%, ${activeColor}10)`,
        }}
        transition={{ duration: 1 }}
      />

      <header className="app-header">
        <h1 style={{ color: activeColor }}>🎵 MoodPlayer</h1>
        <p>Ruh haline göre müzik</p>
      </header>

      <div className="search-row">
        <input
          className="search-input"
          type="text"
          placeholder="Ne dinlemek istersin?"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyDown={handleSearchKeyDown}
        />
        <button type="button" className="search-btn" onClick={handleSearch}>
          Ara
        </button>
      </div>

      {/* Ana içerik */}
      <div className="main-layout">
        {/* Sol şarkı listesi */}
        <div className="side-list">
          {loading && <div className="loading-list">Yükleniyor...</div>}
          {!loading && tracks.length > 0 && (
            <TrackList
              tracks={tracks}
              activeTrack={activeTrack}
              color={activeColor}
              onSelect={handleTrackSelect}
              side="left"
            />
          )}
        </div>

        {/* Ortadaki player */}
        <div className="center-player">
          <AnimatePresence mode="wait">
            {error ? (
              <motion.div
                className="error-box"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                ❌ {error}
              </motion.div>
            ) : (
              <Player
              track={activeTrack}
              color={activeColor}
              moodLabel={activeMoodLabel}
              onPrev={handlePrev}
              onNext={handleNext}
              hasPrev={activeIndex !== null && activeIndex > 0}
              hasNext={activeIndex !== null && activeIndex < tracks.length - 1}
            />
            )}
          </AnimatePresence>
        </div>

        {/* Sağ şarkı listesi */}
        <div className="side-list">
          {!loading && tracks.length > 0 && (
            <TrackList
              tracks={tracks}
              activeTrack={activeTrack}
              color={activeColor}
              onSelect={handleTrackSelect}
              side="right"
            />
          )}
        </div>
      </div>

      {/* Alt mood seçici */}
      <div className="bottom-section">
        <MoodSelector onSelect={handleMoodSelect} />
      </div>
    </motion.div>
  );
}

export default App;