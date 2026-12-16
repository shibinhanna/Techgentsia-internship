
import "./FlowerBackground.css";

function FlowerSprig() {
  return (
    <svg
      viewBox="0 0 180 220"
      className="vintage-sprig"
      aria-hidden="true"
    >
      {/* Curved stems */}
      <path
        d="M15 210 Q55 150 85 100 Q115 55 155 15"
        fill="none"
        stroke="#829477"
        strokeWidth="2"
      />

      {/* Leaves */}
      <g fill="#a5b394" stroke="#788d70" strokeWidth="1">
        <path d="M43 165 Q5 135 13 115 Q48 125 43 165Z" />
        <path d="M67 132 Q91 140 99 119 Q79 105 67 132Z" />
        <path d="M94 88 Q65 65 73 47 Q104 60 94 88Z" />
        <path d="M122 53 Q150 64 163 43 Q140 28 122 53Z" />
        <path d="M27 188 Q5 177 3 158 Q28 159 27 188Z" />
      </g>

      {/* Leaf details */}
      <g fill="none" stroke="#788d70" strokeWidth="0.8">
        <path d="M15 117 Q30 137 43 165" />
        <path d="M98 119 L67 132" />
        <path d="M73 48 L94 88" />
        <path d="M163 43 L122 53" />
      </g>

      {/* Large blooming flower */}
      <g className="bloom bloom-one">
        <g fill="#d9a0a5" stroke="#b77e88" strokeWidth="1">
          <ellipse cx="155" cy="18" rx="7" ry="13" />
          <ellipse cx="155" cy="18" rx="7" ry="13" transform="rotate(72 155 18)" />
          <ellipse cx="155" cy="18" rx="7" ry="13" transform="rotate(144 155 18)" />
          <ellipse cx="155" cy="18" rx="7" ry="13" transform="rotate(216 155 18)" />
          <ellipse cx="155" cy="18" rx="7" ry="13" transform="rotate(288 155 18)" />
        </g>
        <circle cx="155" cy="18" r="5" fill="#d5ad69" />
      </g>

      {/* Smaller flower */}
      <g className="bloom bloom-two">
        <g fill="#e8c3bd" stroke="#bd9290" strokeWidth="0.8">
          <ellipse cx="91" cy="91" rx="5" ry="9" />
          <ellipse cx="91" cy="91" rx="5" ry="9" transform="rotate(72 91 91)" />
          <ellipse cx="91" cy="91" rx="5" ry="9" transform="rotate(144 91 91)" />
          <ellipse cx="91" cy="91" rx="5" ry="9" transform="rotate(216 91 91)" />
          <ellipse cx="91" cy="91" rx="5" ry="9" transform="rotate(288 91 91)" />
        </g>
        <circle cx="91" cy="91" r="3.5" fill="#d5ad69" />
      </g>

      {/* Tiny flower */}
      <g className="bloom bloom-three">
        <g fill="#d6b1c2" stroke="#aa8499" strokeWidth="0.8">
          <ellipse cx="40" cy="168" rx="4" ry="7" />
          <ellipse cx="40" cy="168" rx="4" ry="7" transform="rotate(72 40 168)" />
          <ellipse cx="40" cy="168" rx="4" ry="7" transform="rotate(144 40 168)" />
          <ellipse cx="40" cy="168" rx="4" ry="7" transform="rotate(216 40 168)" />
          <ellipse cx="40" cy="168" rx="4" ry="7" transform="rotate(288 40 168)" />
        </g>
        <circle cx="40" cy="168" r="3" fill="#d5ad69" />
      </g>
    </svg>
  );
}

function FlowerBackground() {
  return (
    <div className="flower-background" aria-hidden="true">
      <div className="floral-corner top-left">
        <FlowerSprig />
      </div>

      <div className="floral-corner top-right">
        <FlowerSprig />
      </div>

      <div className="floral-corner bottom-left">
        <FlowerSprig />
      </div>

      <div className="floral-corner bottom-right">
        <FlowerSprig />
      </div>
    </div>
  );
}

export default FlowerBackground;
