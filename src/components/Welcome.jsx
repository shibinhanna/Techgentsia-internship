import { useState, useEffect } from "react";

function Welcome() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (!show) return null;

  return (
    <div className="welcome-screen">
      <h1>Hanna's Diary ♡</h1>
      <p>Loading little moments of happiness...</p>
      <span>🌸 ✨ 🌷</span>
    </div>
  );
}

export default Welcome;