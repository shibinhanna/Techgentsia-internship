
import { useState } from "react";
import "./SecretLetter.css";

function SecretLetter() {
  const [opened, setOpened] = useState(false);

  return (
    <section className="secret-letter section" id="secret-letter">
      <p className="section-label">♡ A LITTLE SECRET ♡</p>
      <h2>You've got a secret letter! 💌</h2>
      <p className="letter-intro">
        A little piece of my heart, just for you...
      </p>

      <div className="letter-container">
        <div className="envelope">
          <div className="envelope-flap"></div>
          <div className="envelope-heart">♡</div>
          <span>For you, with love</span>
        </div>

        <button
          className="letter-button"
          onClick={() => setOpened(!opened)}
        >
          {opened ? "Close your letter ♡" : "Open your letter 💗"}
        </button>

        {opened && (
          <div className="love-letter">
            <p className="letter-date">
              A little piece of my heart ♡
            </p>

            <h3>Dear You,</h3>

            <p>
              If you're reading this, I hope life has
              been gentle with you lately. And if it
              hasn't, I hope you know that it's okay
              to pause, breathe and begin again.
            </p>

            <p>
              Never feel small for having big dreams.
              Never feel silly for caring too much.
              And never think that being emotional
              makes you weak. A heart that feels
              deeply is a beautiful thing.
            </p>

            <p>
              Celebrate your little victories.
              Forgive yourself for your mistakes.
              You don't have to have everything
              figured out right now.
            </p>

            <p>
              I hope you find people who feel like
              home, moments that make you smile
              without a reason, and a life that makes
              you proud of how far you've come.
            </p>

            <p>
              Most importantly, never give up on
              the person you're becoming. Your
              dreams are worth the wait. ❤️
            </p>

            <p className="letter-signature">
              With love and a little hope,
              <br />
              Hanna ♡
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

export default SecretLetter;
