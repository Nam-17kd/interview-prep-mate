import { BookOpen } from "lucide-react";

export default function QuestionCard({
  question,
  questionNumber,
  totalQuestions,
}) {
  return (
    <div className="glass rounded-2xl p-6 sm:p-8 animate-scale-in">
      <div className="flex items-center gap-2 mb-4">
        <span className="px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-medium">
          {question.topic}
        </span>
        <span className="text-text-muted text-xs">
          Question {questionNumber} of {totalQuestions}
        </span>
      </div>

      <div className="flex gap-3">
        <div className="shrink-0 w-8 h-8 rounded-lg bg-primary flex items-center justify-center mt-0.5">
          <BookOpen className="w-4 h-4 text-white" />
        </div>
        <h2 className="text-lg sm:text-xl font-semibold text-text-primary leading-relaxed">
          {question.question}
        </h2>
      </div>
    </div>
  );
}
