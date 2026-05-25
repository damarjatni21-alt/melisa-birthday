import Confetti from "react-confetti";

export default function Ending() {
  const replay = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <section className="ending">
      <Confetti />

      <img
        src="/images/nailong.png"
        className="ending-nailong"
      />

      <h1>I Love You ❤️</h1>

      <p>
        Nailong approved this love 🦖💖
      </p>

      <button onClick={replay}>
        Replay Memories 📸
      </button>
    </section>
  );
}