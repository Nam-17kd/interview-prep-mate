import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useInterview } from "../context/InterviewContext";
import QuestionCard from "../components/QuestionCard";
import ProgressBar from "../components/ProgressBar";
import { Send, ChevronLeft, ChevronRight } from "lucide-react";

export default function Interview() {
  const navigate = useNavigate();
  const {
    questions,
    currentQuestionIndex,
    answers,
    isInterviewActive,
    interviewResults,
    selectedRole,
    submitAnswer,
    nextQuestion,
    prevQuestion,
    finishInterview,
    getRoleInfo,
  } = useInterview();

  const [currentAnswer, setCurrentAnswer] = useState("");

  // Redirect if no active interview and no results to show
  useEffect(() => {
    if (!isInterviewActive && !interviewResults && questions.length === 0) {
      navigate("/roles");
    }
  }, [isInterviewActive, interviewResults, questions, navigate]);

  // Sync textarea with stored answer when navigating between questions
  useEffect(() => {
    setCurrentAnswer(answers[currentQuestionIndex] || "");
  }, [currentQuestionIndex, answers]);

  if (!isInterviewActive || questions.length === 0) return null;

  const currentQuestion = questions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === questions.length - 1;
  const isFirstQuestion = currentQuestionIndex === 0;
  const roleInfo = getRoleInfo(selectedRole);

  const handleNext = () => {
    submitAnswer(currentAnswer);
    if (isLastQuestion) {
      // Build final answers array with current answer included
      const finalAnswers = [...answers];
      finalAnswers[currentQuestionIndex] = currentAnswer;
      finishInterview(finalAnswers);
      navigate("/results");
    } else {
      nextQuestion();
    }
  };

  const handlePrev = () => {
    submitAnswer(currentAnswer);
    prevQuestion();
  };

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-center mb-6 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass">
            <div className="w-2.5 h-2.5 rounded-full bg-primary" />
            <span className="text-sm font-medium text-text-secondary">
              {roleInfo?.title || "Interview"}
            </span>
          </div>
        </div>

        <div className="mb-8">
          <ProgressBar
            current={currentQuestionIndex}
            total={questions.length}
          />
        </div>

        <div className="mb-6" key={currentQuestionIndex}>
          <QuestionCard
            question={currentQuestion}
            questionNumber={currentQuestionIndex + 1}
            totalQuestions={questions.length}
          />
        </div>

        <div className="glass rounded-2xl p-6 mb-6 animate-fade-in">
          <label className="block text-sm font-medium text-text-secondary mb-3">
            Your Answer
          </label>
          <textarea
            value={currentAnswer}
            onChange={(e) => setCurrentAnswer(e.target.value)}
            placeholder="Type your answer here in your own words."
            rows={6}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-text-primary placeholder-text-muted resize-none focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all text-sm leading-relaxed"
          />
          <div className="flex justify-end mt-2">
            <span className="text-xs text-text-muted">
              {currentAnswer.length} characters
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4">
          <button
            onClick={handlePrev}
            disabled={isFirstQuestion}
            className="inline-flex items-center gap-2 px-5 py-3 glass rounded-xl font-medium text-sm transition-all duration-300 hover:bg-white/95 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            Previous
          </button>

          <button
            onClick={handleNext}
            className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-white transition-all duration-300 hover:scale-105 hover:shadow-lg cursor-pointer ${
              isLastQuestion
                ? "bg-success hover:bg-emerald-700 hover:shadow-success/30"
                : "bg-primary hover:bg-primary-dark hover:shadow-primary/30"
            }`}
          >
            {isLastQuestion ? (
              <>
                Submit Interview
                <Send className="w-4 h-4" />
              </>
            ) : (
              <>
                Next
                <ChevronRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
