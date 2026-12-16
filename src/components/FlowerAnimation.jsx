
import "./FlowerAnimation.css";

function FlowerAnimation() {
  return (
    <div className="flower-animation">
      <svg
        viewBox="0 0 220 400"
        className="flower-scene"
      >
        <path
          d="M110 20 C20 90 200 150 110 340"
          fill="none"
          stroke="#b88c75"
          strokeWidth="2"
          strokeDasharray="5 4"
        />

        <path
          d="M65 330 L155 330 L140 385 Q110 400 80 385 Z"
          fill="#d99eaa"
          stroke="#a66f7d"
          strokeWidth="2"
        />

        <path
          d="M60 326 L160 326 L160 338 L60 338 Z"
          fill="#bd8290"
        />
      </svg>

      <div className="moving-flower">🌸</div>
    </div>
  );
}

export default FlowerAnimation;
