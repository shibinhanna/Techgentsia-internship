
import { useState } from "react";
import "./SecretLoveDiary.css";

function SecretLoveDiary() {
  const [isLocked, setIsLocked] = useState(true);

  return (
    <section className="secret-diary">
      <div className="diary-card">
        <div className="diary-heart">♡</div>

        {isLocked ? (
          <>
            <p className="diary-label">A LITTLE SECRET PLACE</p>
            <h2>My Secret Love Diary</h2>
            <p className="diary-description">
              Some feelings are too precious
              to be shared with the world...
            </p>

            <div className="diary-lock">🔒</div>

            <button
              className="diary-button"
              onClick={() => setIsLocked(false)}
            >
              Open My Diary ♡
            </button>
          </>
        ) : (
          <>
            <p className="diary-label">WELCOME TO YOUR LITTLE WORLD</p>
            <h2>Dear Heart... 💗</h2>
            <p className="diary-description">
              Your little secret world is waiting.
            </p>

            <button
              className="diary-button"
              onClick={() => setIsLocked(true)}
            >
              Lock My Diary 🔒
            </button>
          </>
        )}
      </div>
    </section>
  );
}

export default SecretLoveDiary;
