/**
 * Signature motif: a scalloped edge referencing the rim of a steel thali.
 * Used between sections throughout the site instead of a plain straight line.
 */
export default function ThaliDivider({ flip = false, color }) {
  return (
    <div
      className={`thali-divider${flip ? " thali-divider--flip" : ""}`}
      style={color ? { color } : undefined}
      aria-hidden="true"
    >
      <svg viewBox="0 0 400 20" preserveAspectRatio="none">
        <path
          d="M0,0 
             C 8,20 17,20 25,0 
             C 33,20 42,20 50,0 
             C 58,20 67,20 75,0 
             C 83,20 92,20 100,0 
             L 100,0 
             C 108,20 117,20 125,0 
             C 133,20 142,20 150,0 
             C 158,20 167,20 175,0 
             C 183,20 192,20 200,0
             C 208,20 217,20 225,0
             C 233,20 242,20 250,0
             C 258,20 267,20 275,0
             C 283,20 292,20 300,0
             C 308,20 317,20 325,0
             C 333,20 342,20 350,0
             C 358,20 367,20 375,0
             C 383,20 392,20 400,0
             L 400,0 L 0,0 Z"
          fill="currentColor"
        />
      </svg>
    </div>
  );
}
