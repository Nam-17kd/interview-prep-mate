import { useEffect, useState } from "react";

export default function ScoreCircle({ score, size = 180 }) {
  const [animatedScore, setAnimatedScore] = useState(0);

  const radius = (size - 20) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset =
    circumference - (animatedScore / 100) * circumference;

  const getScoreColor = (s) => {
    if (s >= 80) return { stroke: "#2f855a", text: "text-success" };
    if (s >= 60) return { stroke: "#b7791f", text: "text-warning" };
    if (s >= 40) return { stroke: "#c2410c", text: "text-orange-600" };
    return { stroke: "#c2410c", text: "text-danger" };
  };

  const { stroke, text } = getScoreColor(score);

  useEffect(() => {
    const duration = 1500;
    const startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setAnimatedScore(Math.round(eased * score));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [score]);

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width={size} height={size} className="-rotate-90">
        {/* Background Circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(31,41,55,0.08)"
          strokeWidth="10"
        />
        {/* Score Arc */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={stroke}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          className="transition-all duration-100"
          style={{
            filter: `drop-shadow(0 0 4px ${stroke}33)`,
          }}
        />
      </svg>
      {/* Center Text */}
      <div className="absolute flex flex-col items-center">
        <span className={`text-4xl font-bold ${text}`}>{animatedScore}%</span>
        <span className="text-sm text-text-muted mt-1">Score</span>
      </div>
    </div>
  );
}
