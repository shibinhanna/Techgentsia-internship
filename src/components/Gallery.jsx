
const photos = [
  { image: "image1.jpeg", caption: "Beautiful moments ♡" },
  { image: "image9.jpeg", caption: "Little happiness ✨" },
  { image: "image3.jpeg", caption: "Memories to keep 🌸" },
  { image: "image4.jpeg", caption: "A special day 💗" },
  { image: "image5.jpeg", caption: "My favourite moments" },
  { image: "image8.jpeg", caption: "Smiles and sunshine ☀️" },
  { image: "image7.jpeg", caption: "Forever memories ♡" },
  { image: "image10.jpeg", caption: "Life lately 🌷" },
  { image: "image2.jpeg", caption: "A little joy" },
  { image: "image6.jpeg", caption: "Moments I cherish ✨" },
];

function Gallery() {
  return (
    <section className="section gallery" id="gallery">
      <p className="section-label">♡ MY LITTLE MEMORIES ♡</p>
      <h2>Moments Captured</h2>
      <p className="section-description">
        A collection of little moments close to my heart.
      </p>

      <div className="gallery-grid">
        {photos.map((photo, index) => (
          <div className="gallery-card" key={photo.image}>
            <div className="gallery-tape"></div>

            <img
              src={`/images/${photo.image}`}
              alt={`Memory ${index + 1}`}
            />

            <p>{photo.caption}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Gallery;
