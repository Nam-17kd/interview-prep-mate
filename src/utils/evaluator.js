/**
 * Evaluates a user's answer against expected keywords.
 * Returns a score (0-100) and feedback string.
 */
export function evaluateAnswer(userAnswer, keywords) {
  if (!userAnswer || !userAnswer.trim()) {
    return {
      score: 0,
      feedback: "No answer provided. Write a short explanation next time.",
      matchedKeywords: [],
      missedKeywords: keywords,
    };
  }

  const normalizedAnswer = userAnswer.toLowerCase().trim();
  const matchedKeywords = [];
  const missedKeywords = [];

  keywords.forEach((keyword) => {
    if (normalizedAnswer.includes(keyword.toLowerCase())) {
      matchedKeywords.push(keyword);
    } else {
      missedKeywords.push(keyword);
    }
  });

  const score = Math.round((matchedKeywords.length / keywords.length) * 100);

  let feedback = "";
  if (score >= 80) {
    feedback =
      "Excellent! You demonstrated a strong understanding of this topic.";
  } else if (score >= 50) {
    feedback = `Good effort! You covered the basics but missed some key concepts: ${missedKeywords.slice(0, 3).join(", ")}.`;
  } else if (score > 0) {
    feedback = `Needs improvement. Review these important concepts: ${missedKeywords.slice(0, 4).join(", ")}.`;
  } else {
    feedback =
      "Your answer missed the key concepts. Try to mention the main terms more clearly.";
  }

  return { score, feedback, matchedKeywords, missedKeywords };
}

/**
 * Calculates overall interview results from individual question evaluations.
 */
export function calculateOverallResults(answers, questions) {
  const results = questions.map((q, index) => {
    const evaluation = evaluateAnswer(answers[index] || "", q.keywords);
    return {
      question: q.question,
      topic: q.topic,
      userAnswer: answers[index] || "",
      ...evaluation,
    };
  });

  const totalScore = Math.round(
    results.reduce((sum, r) => sum + r.score, 0) / results.length,
  );

  let overallFeedback = "";
  if (totalScore >= 80) {
    overallFeedback =
      "Outstanding performance! You're well-prepared for this role.";
  } else if (totalScore >= 60) {
    overallFeedback = "Good job! With a bit more preparation, you'll be ready.";
  } else if (totalScore >= 40) {
    overallFeedback = "Decent attempt. Focus on the topics you struggled with.";
  } else {
    overallFeedback = "Keep practicing! Review the fundamentals and try again.";
  }

  // Identify strengths and weaknesses
  const strengths = results.filter((r) => r.score >= 70).map((r) => r.topic);
  const weaknesses = results.filter((r) => r.score < 50).map((r) => r.topic);

  return {
    results,
    totalScore,
    overallFeedback,
    strengths: [...new Set(strengths)],
    weaknesses: [...new Set(weaknesses)],
  };
}

/**
 * Randomly selects and shuffles questions from a pool.
 */
export function getRandomQuestions(pool, count = 5) {
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, pool.length));
}
