interface FanSpinnerProps {
  isOn: boolean;
  isDecelerating?: boolean;
  size?: number;
}

export default function FanSpinner({ isOn, isDecelerating = false, size = 128 }: FanSpinnerProps) {
  const animationClass = isOn 
    ? "animate-spin-fast" 
    : isDecelerating 
    ? "animate-spin-decelerate" 
    : "";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 128 128"
      className={animationClass}
    >
      {/* Centro do ventilador */}
      <circle cx="64" cy="64" r="12" fill="currentColor" className="text-slate-300" />

      {/* Pá 1 */}
      <ellipse
        cx="64"
        cy="32"
        rx="16"
        ry="28"
        fill="currentColor"
        className="text-slate-200"
        opacity="0.9"
      />

      {/* Pá 2 - rotacionada 120 graus */}
      <g transform="rotate(120 64 64)">
        <ellipse
          cx="64"
          cy="32"
          rx="16"
          ry="28"
          fill="currentColor"
          className="text-slate-200"
          opacity="0.9"
        />
      </g>

      {/* Pá 3 - rotacionada 240 graus */}
      <g transform="rotate(240 64 64)">
        <ellipse
          cx="64"
          cy="32"
          rx="16"
          ry="28"
          fill="currentColor"
          className="text-slate-200"
          opacity="0.9"
        />
      </g>

      {/* Anel externo decorativo */}
      <circle
        cx="64"
        cy="64"
        r="58"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="text-slate-300"
        opacity="0.5"
      />

      {/* Anel interno decorativo */}
      <circle
        cx="64"
        cy="64"
        r="20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="text-slate-300"
        opacity="0.3"
      />
    </svg>
  );
}
