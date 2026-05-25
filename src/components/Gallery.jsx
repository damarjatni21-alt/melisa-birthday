export default function Gallery() {
  const images = [
    "foto8.jpeg",
    "foto9.jpeg",
    "foto10.jpeg",
    "foto11.jpeg",
    "foto12.jpeg",
    "foto13.jpeg",
    "foto14.jpeg",
    "foto15.jpeg",
  ];

  return (
    <section className="gallery">
      <h1>Little Memories 💗</h1>

      <div className="gallery-grid">
        {images.map((img, i) => (
          <div
            className="gallery-polaroid"
            key={i}
          >
            <img
              src={`/images/${img}`}
            />
          </div>
        ))}
      </div>
    </section>
  );
}