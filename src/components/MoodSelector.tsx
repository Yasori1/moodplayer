import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export const MOOD_CATEGORIES = [
  {
    id: "happy",
    label: "Mutlu",
    emoji: "😊",
    color: "#f59e0b",
    subMoods: [
      { id: "cheerful", label: "Neşeli", emoji: "☀️", query: "happy cheerful pop" },
      { id: "dance", label: "Dans", emoji: "💃", query: "dance party pop hits" },
      { id: "peaceful", label: "Huzurlu", emoji: "🌸", query: "peaceful calm happy" },
      { id: "celebration", label: "Kutlama", emoji: "🎉", query: "celebration party music" },
    ],
  },
  {
    id: "melancholic",
    label: "Melankolik",
    emoji: "😢",
    color: "#3b82f6",
    subMoods: [
      { id: "efkar", label: "Efkar", emoji: "💔", query: "melancholic jazz" },
      { id: "sad", label: "Hüzün", emoji: "🌧️", query: "sad jazz" },
      { id: "longing", label: "Özlem", emoji: "🌙", query: "moody jazz" },
      { id: "lonely", label: "Yalnızlık", emoji: "😔", query: "dark jazz" },
    ],
  },
  {
    id: "energetic",
    label: "Enerjik",
    emoji: "⚡",
    color: "#10b981",
    subMoods: [
      { id: "workout", label: "Antrenman", emoji: "🏋️", query: "workout gym motivation" },
      { id: "road", label: "Yol Müziği", emoji: "🚗", query: "road trip driving music" },
      { id: "motivation", label: "Motivasyon", emoji: "🔥", query: "motivation success energy" },
      { id: "rock", label: "Rock/Metal", emoji: "🎸", query: "rock metal energetic music" },
    ],
  },
  {
    id: "chill",
    label: "Rahat",
    emoji: "😌",
    color: "#8b5cf6",
    subMoods: [
      { id: "coffee", label: "Kahve Keyfi", emoji: "☕", query: "coffee morning chill music" },
      { id: "study", label: "Çalışma", emoji: "📚", query: "study focus concentration lofi" },
      { id: "evening", label: "Akşam Keyfi", emoji: "🌅", query: "evening relax sunset music" },
      { id: "rest", label: "Dinlenme", emoji: "🛁", query: "relaxing sleep calm music" },
    ],
  },
  {
    id: "romantic",
    label: "Romantik",
    emoji: "❤️",
    color: "#ef4444",
    subMoods: [
      { id: "love", label: "Aşk", emoji: "💑", query: "love romantic music turkish" },
      { id: "longing2", label: "Özlem", emoji: "💌", query: "romantic longing miss you" },
      { id: "flirt", label: "Flört", emoji: "🌹", query: "flirt fun romantic pop" },
      { id: "passion", label: "Tutku", emoji: "😍", query: "passion intense romantic music" },
    ],
  },
];

interface SubMood {
  id: string;
  label: string;
  emoji: string;
  query: string;
}

interface Props {
  onSelect: (query: string, label: string, color: string) => void;
}

export default function MoodSelector({ onSelect }: Props) {
  const [activeMood, setActiveMood] = useState<string | null>(null);

  const activeCategory = MOOD_CATEGORIES.find((m) => m.id === activeMood);

  const handleRandom = () => {
    const allSubMoods = MOOD_CATEGORIES.flatMap((cat) =>
      cat.subMoods.map((sub) => ({ ...sub, color: cat.color }))
    );
    const random = allSubMoods[Math.floor(Math.random() * allSubMoods.length)];
    onSelect(random.query, random.label, random.color);
  };

  const handleSubMood = (sub: SubMood, color: string) => {
    onSelect(sub.query, sub.label, color);
  };

  return (
    <div className="mood-section">
      <div className="mood-header">
        <h2 className="mood-title">Bugün nasıl hissediyorsun?</h2>
        <motion.button
          className="random-btn"
          onClick={handleRandom}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          title="Rastgele seç"
        >
          🎲 Rastgele
        </motion.button>
      </div>

      <div className="mood-grid">
        {MOOD_CATEGORIES.map((mood) => (
          <motion.button
            key={mood.id}
            className={`mood-card ${activeMood === mood.id ? "active" : ""}`}
            style={{
              borderColor: activeMood === mood.id ? mood.color : "transparent",
              boxShadow: activeMood === mood.id ? `0 0 20px ${mood.color}40` : "none",
            }}
            onClick={() => setActiveMood(activeMood === mood.id ? null : mood.id)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="mood-emoji">{mood.emoji}</span>
            <span className="mood-label">{mood.label}</span>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {activeCategory && (
          <motion.div
            className="submood-grid"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
          >
            {activeCategory.subMoods.map((sub) => (
              <motion.button
                key={sub.id}
                className="submood-card"
                style={{ borderColor: activeCategory.color }}
                onClick={() => handleSubMood(sub, activeCategory.color)}
                whileHover={{ scale: 1.05, backgroundColor: activeCategory.color + "20" }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <span>{sub.emoji}</span>
                <span>{sub.label}</span>
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}