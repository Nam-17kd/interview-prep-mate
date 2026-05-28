import { useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useInterview } from "../context/InterviewContext";
import ScoreCircle from "../components/ScoreCircle";
import FeedbackCard from "../components/FeedbackCard";
import {
  RotateCcw,
  ArrowRight,
  Trophy,
  TrendingUp,
  TrendingDown,
} from "lucide-react";

export default function Results() {
  const navigate = useNavigate();
  const {
    interviewResults,
    selectedRole,
    getRoleInfo,
    retryInterview,
    resetInterview,
  } = useInterview();

  useEffect(() => {
    if (!interviewResults) {
      navigate("/roles");
    }
  }, [interviewResults, navigate]);

  if (!interviewResults) return null;

  const roleInfo = getRoleInfo(selectedRole);
  const { results, totalScore, overallFeedback, strengths, weaknesses } =
    interviewResults;

  const handleRetry = () => {
    retryInterview();
    navigate("/interview");
  };

  const handleNewRole = () => {
    resetInterview();
    navigate("/roles");
  };

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
            <Trophy className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium text-text-secondary">
              Interview Complete — {roleInfo?.title}
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold mb-2">
            Your <span className="gradient-text">results</span>
          </h1>
        </div>

        <div className="glass rounded-3xl p-8 sm:p-10 text-center mb-8 animate-scale-in relative overflow-hidden">
          <div className="relative">
            <ScoreCircle score={totalScore} />
            <p className="text-lg font-medium text-primary mt-6 mb-2">
              {overallFeedback}
            </p>
            <p className="text-sm text-text-muted">
              Based on keyword analysis across {results.length} questions
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          <div
            className="glass rounded-2xl p-6 animate-fade-in-up"
            style={{ animationDelay: "0.2s" }}
          >
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 text-success" />
              <h3 className="font-semibold text-success">Strengths</h3>
            </div>
            {strengths.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {strengths.map((s) => (
                  <span
                    key={s}
                    className="px-3 py-1 rounded-full bg-success/10 text-success text-xs font-medium"
                  >
                    {s}
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-sm text-text-muted">
                Keep practicing to build strengths!
              </p>
            )}
          </div>

          <div
            className="glass rounded-2xl p-6 animate-fade-in-up"
            style={{ animationDelay: "0.3s" }}
          >
            <div className="flex items-center gap-2 mb-4">
              <TrendingDown className="w-5 h-5 text-danger" />
              <h3 className="font-semibold text-danger">Needs Work</h3>
            </div>
            {weaknesses.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {weaknesses.map((w) => (
                  <span
                    key={w}
                    className="px-3 py-1 rounded-full bg-danger/10 text-danger text-xs font-medium"
                  >
                    {w}
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-sm text-text-muted">
                Great job — no major weaknesses!
              </p>
            )}
          </div>
        </div>

        <div className="mb-8">
          <h2 className="text-xl font-bold mb-4">Question Breakdown</h2>
          <div className="space-y-3 stagger-children">
            {results.map((result, index) => (
              <FeedbackCard key={index} result={result} index={index} />
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <button
            onClick={handleRetry}
            className="inline-flex items-center gap-2 px-6 py-3 glass rounded-xl font-semibold text-sm transition-all duration-300 hover:bg-white/95 hover:scale-105 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Try again
          </button>
          <button
            onClick={handleNewRole}
            className="group inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-xl font-semibold text-sm transition-all duration-300 hover:bg-primary-dark hover:scale-105 cursor-pointer"
          >
            Choose another role
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </div>
  );
}
