import { forwardRef } from "react";

/**
 * The closing ring, the same paths as the app's own mark (web/components/brand/Mark.tsx):
 * an open ring that warms from blue to amber to ember, closed at the top by a dot.
 */
const Mark = forwardRef(function Mark({ size = 40, tone = "light", className }, ref) {
  const dot = tone === "dark" ? "#F2F4F8" : "#1B2238";
  const blue = tone === "dark" ? "#6F8FF0" : "#3E64D8";
  return (
    <svg ref={ref} width={size} height={size} viewBox="60 60 80 80" aria-hidden="true" focusable="false" className={className}>
      <g fill="none" strokeWidth="8">
        <path d="M108.8 67.16 A34 34 0 0 1 129.44 117" stroke={blue} />
        <path d="M129.44 117 A34 34 0 0 1 73.95 121.86" stroke="#E5A23A" />
        <path d="M73.95 121.86 A34 34 0 0 1 83 70.56" stroke="#D9482B" />
      </g>
      <circle cx="100" cy="66" r="5" fill={dot} />
    </svg>
  );
});

export default Mark;
