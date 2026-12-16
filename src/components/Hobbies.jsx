
function Hobbies() {
  return (
    <section className="section hobbies" id="hobbies">
      <p className="section-label">✿ THINGS I LOVE ✿</p>
      <h2>My Creative World</h2>
      <p className="section-description">
        Little things that bring happiness to my heart.
      </p>

      <div className="hobby-grid">
        <div className="hobby-card">
          <span>🍳</span>
          <h3>Cooking</h3>
          <p>Creating delicious memories in the kitchen.</p>
        </div>

        <div className="hobby-card">
          <span>🧵</span>
          <h3>Stitching</h3>
          <p>Turning simple ideas into something beautiful.</p>
        </div>

        <div className="hobby-card">
          <span>🌸</span>
          <h3>Embroidery</h3>
          <p>Adding little artistic details with love.</p>
        </div>

        <div className="hobby-card">
          <span>💗</span>
          <h3>Being a good listener</h3>
          <p>I love listening and being there for people.</p>
        </div>
      </div>
    </section>
  );
}

export default Hobbies;
