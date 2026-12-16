
function Home() {
  return (
    <section className="home" id="home">

      <div className="home-content">
        <p className="welcome">✿ WELCOME TO MY LITTLE WORLD ✿</p>

        <h1>
          Hello, I'm
          <br />
          <span>Shibin Hanna!</span>
        </h1>

        <p className="intro">
          An MCA student, a creative soul and a girl
          with big dreams. This little space is all
          about my journey, passions and memories.
        </p>

        <a href="#about" className="home-btn">
          Explore My Story ♡
        </a>

        <p className="handwriting">
          Collecting little moments ✨
        </p>
      </div>
      <div className="reminder-card">
      <span>🌷</span>
      <h3>A little reminder...</h3>
      <p>You are capable of beautiful things!</p>
      <small>Believe in yourself ♡</small>
      </div>
   <button
  className="surprise-btn"
  onClick={() => alert("Keep smiling! Your dreams are waiting for you. 💗")}
>
  Click for a little surprise ✨
   </button>
      <div className="polaroid">
        <div className="tape"></div>
        <img src="/images/image3.jpeg" alt="My photo" />
        <p>That's me! ♡</p>
      </div>

      <span className="flower flower-one">🌸</span>
      <span className="flower flower-two">✿</span>

    </section>
  );
}

export default Home;
