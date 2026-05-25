import { useRef, useState } from "react";
import PasswordScreen from "./components/PasswordScreen";
import Opening from "./components/Opening";
import BirthdaySection from "./components/BirthdaySection";
import Timeline from "./components/Timeline";
import Gallery from "./components/Gallery";
import Letter from "./components/Letter";
import Ending from "./components/Ending";

export default function App() {
  const [unlocked, setUnlocked] = useState(false);
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);

  const audioRef = useRef(null);

  const toggleMusic = () => {
    if (!audioRef.current) return;

    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      audioRef.current.play();
      setPlaying(true);
    }
  };

  const handleUnlock = () => {
    setUnlocked(true);

    setTimeout(() => {
      if (audioRef.current) {
        audioRef.current.play();
        setPlaying(true);
      }
    }, 300);
  };

  return (
    <>
      <audio ref={audioRef} loop>
        <source src="/music/myluve.mp3" type="audio/mp3" />
      </audio>

      {!unlocked ? (
        <PasswordScreen onUnlock={handleUnlock} />
      ) : (
        <>
          <button
            className="music-button"
            onClick={toggleMusic}
          >
            {playing ? "🎵 Pause Music" : "🎵 Play Music"}
          </button>

          <div className="floating-hearts">
            ❤️ 💕 💖 💗 💞
          </div>

          <img
            src="/images/nailong.png"
            className="floating-nailong"
          />

          {!started ? (
            <Opening
              onStart={() => setStarted(true)}
            />
          ) : (
            <>
              <BirthdaySection />
              <Timeline />
              <Gallery />
              <Letter />
              <Ending />
            </>
          )}
        </>
      )}
    </>
  );
}