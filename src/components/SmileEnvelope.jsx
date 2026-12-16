
import { useState } from "react";

function SmileEnvelope() {
  const messages = [
    "Heyyy! Don't forget how special you are. 💗",
    "Stop overthinking! Not every little thing needs a meeting in your brain. 😂",
    "You are doing better than you think. Keep going! 🌷",
    "Go eat something yummy. Happiness starts with food! 🍗",
    "One day, all your dreams will become your reality. ✨",
    "Take a deep breath. You've got this, superstar! 🦋",
    "Reminder: You deserve all the happiness in the world. 💕"
  ];

  const [message, setMessage] = useState("");

  function openEnvelope() {
    const randomIndex = Math.floor(
      Math.random() * messages.length
    );
    setMessage(messages[randomIndex]);
  }

  return (
    <section className="smile-envelope section" id="smile">
      <p className="section-label">♡ A LITTLE HAPPINESS ♡</p>

      <h2>Open when you need a smile 💌</h2>

      <p>
        Having a bad day? Need a little happiness?
        I've got a tiny surprise for you!
      </p>

      <div className="envelope-card">
        <div className="envelope-icon">💌</div>

        <h3>A little note for you!</h3>

        <button onClick={openEnvelope}>
          Open my little letter ♡
        </button>

        {message && (
          <div className="smile-message">
            {message}
          </div>
        )}
      </div>
    </section>
  );
}

export default SmileEnvelope;
