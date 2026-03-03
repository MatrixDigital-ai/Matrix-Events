export default function Logo({ className = "w-24", light = false }: { className?: string, light?: boolean }) {
  const textColor = light ? "text-white" : "text-[#1B2B4B]";
  
  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      <svg viewBox="0 0 200 200" className="w-12 h-12 mb-1.5">
        <defs>
          <clipPath id="circleClip">
            <circle cx="100" cy="100" r="100" />
          </clipPath>
        </defs>
        <g clipPath="url(#circleClip)">
          {/* Background circle */}
          <circle cx="100" cy="100" r="100" fill={light ? "#ffffff" : "#1B2B4B"} />
          {/* Cyan "m" shape */}
          <path
            d="M 30 200 L 30 90 Q 30 40 65 40 Q 100 40 100 90 L 100 200 M 100 200 L 100 90 Q 100 40 135 40 Q 170 40 170 90 L 170 200"
            stroke={light ? "#1B2B4B" : "#3FC1D3"}
            strokeWidth="36"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </svg>
      <div className="flex flex-col items-center leading-none">
        <span className={`${textColor} font-semibold text-xl tracking-[0.15em] uppercase`}>Matrix</span>
        <span className={`${textColor} font-light text-[0.6rem] tracking-[0.3em] uppercase mt-1`}>Direct</span>
      </div>
    </div>
  );
}
