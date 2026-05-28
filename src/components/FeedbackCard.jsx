import {
  CheckCircle,
  AlertTriangle,
  XCircle,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { useState } from "react";

export default function FeedbackCard({ result, index }) {
  const [isExpanded, setIsExpanded] = useState(false);

  const getScoreIndicator = (score) => {
    if (score >= 70)
      return {
        icon: CheckCircle,
        color: "text-success",
        bg: "bg-success/10",
        label: "Strong",
      };
    if (score >= 40)
      return {
        icon: AlertTriangle,
        color: "text-warning",
        bg: "bg-warning/10",
        label: "Fair",
      };
    return {
      icon: XCircle,
      color: "text-danger",
      bg: "bg-danger/10",
      label: "Weak",
    };
  };

  const {
    icon: StatusIcon,
    color,
    bg,
    label,
  } = getScoreIndicator(result.score);

  return (
    <div className="glass rounded-xl overflow-hidden transition-all duration-300 border border-black/5">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center gap-4 p-4 text-left cursor-pointer"
      >
        <div
          className={`shrink-0 w-10 h-10 rounded-lg ${bg} flex items-center justify-center`}
        >
          <StatusIcon className={`w-5 h-5 ${color}`} />
        </div>

        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-text-primary truncate">
            Q{index + 1}: {result.question}
          </p>
          <div className="flex items-center gap-2 mt-1">
            <span className={`text-xs font-medium ${color}`}>
              {result.score}%
            </span>
            <span className="text-xs text-text-muted">·</span>
            <span className="text-xs text-text-muted">{result.topic}</span>
            <span className="text-xs text-text-muted">·</span>
            <span className={`text-xs font-medium ${color}`}>{label}</span>
          </div>
        </div>

        {isExpanded ? (
          <ChevronUp className="w-5 h-5 text-text-muted shrink-0" />
        ) : (
          <ChevronDown className="w-5 h-5 text-text-muted shrink-0" />
        )}
      </button>

      {isExpanded && (
        <div className="px-4 pb-4 pt-0 space-y-3 animate-fade-in">
          <div className="h-px bg-black/5" />

          <div>
            <p className="text-xs font-medium text-text-muted mb-1">
              Your Answer:
            </p>
            <p className="text-sm text-text-secondary bg-white/5 rounded-lg p-3 leading-relaxed">
              {result.userAnswer || (
                <em className="text-text-muted">No answer provided</em>
              )}
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-text-muted mb-1">
              Feedback:
            </p>
            <p className={`text-sm ${color} leading-relaxed`}>
              {result.feedback}
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-text-muted mb-2">
              Key Concepts:
            </p>
            <div className="flex flex-wrap gap-1.5">
              {result.matchedKeywords.map((kw) => (
                <span
                  key={kw}
                  className="px-2 py-0.5 text-xs rounded-full bg-success/10 text-success"
                >
                  {kw}
                </span>
              ))}
              {result.missedKeywords.map((kw) => (
                <span
                  key={kw}
                  className="px-2 py-0.5 text-xs rounded-full bg-danger/10 text-danger"
                >
                  {kw}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
