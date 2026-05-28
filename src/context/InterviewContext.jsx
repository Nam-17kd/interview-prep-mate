import { createContext, useContext, useState, useCallback } from "react";
import questionsData from "../data/questions.json";
import {
  getRandomQuestions,
  calculateOverallResults,
} from "../utils/evaluator";

const InterviewContext = createContext();

const ROLES = [
  {
    id: "frontend",
    title: "Frontend Developer",
    description: "React, JavaScript, CSS, and modern web development",
    icon: "Monitor",
    color: "#4f8cc9",
  },
  {
    id: "backend",
    title: "Backend Developer",
    description: "APIs, databases, server-side logic, and architecture",
    icon: "Server",
    color: "#3f8c6b",
  },
  {
    id: "fullstack",
    title: "Full-Stack Developer",
    description: "End-to-end web development, deployment, and integration",
    icon: "Layers",
    color: "#7c6ae6",
  },
  {
    id: "datascience",
    title: "Data Science",
    description: "Machine learning, statistics, and data analysis",
    icon: "BarChart3",
    color: "#d58b2b",
  },
  {
    id: "devops",
    title: "DevOps Engineer",
    description: "CI/CD, containers, cloud infrastructure, and automation",
    icon: "Settings",
    color: "#c26a5a",
  },
  {
    id: "uiux",
    title: "UI/UX Designer",
    description: "Design thinking, usability, accessibility, and prototyping",
    icon: "Palette",
    color: "#4b8f8c",
  },
];

export function InterviewProvider({ children }) {
  const [selectedRole, setSelectedRole] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [interviewResults, setInterviewResults] = useState(null);
  const [isInterviewActive, setIsInterviewActive] = useState(false);

  const startInterview = useCallback((roleId) => {
    const roleQuestions = questionsData[roleId] || [];
    const selectedQuestions = getRandomQuestions(roleQuestions, 5);
    setSelectedRole(roleId);
    setQuestions(selectedQuestions);
    setCurrentQuestionIndex(0);
    setAnswers(new Array(selectedQuestions.length).fill(""));
    setInterviewResults(null);
    setIsInterviewActive(true);
  }, []);

  const submitAnswer = useCallback(
    (answer) => {
      setAnswers((prev) => {
        const updated = [...prev];
        updated[currentQuestionIndex] = answer;
        return updated;
      });
    },
    [currentQuestionIndex],
  );

  const nextQuestion = useCallback(() => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    }
  }, [currentQuestionIndex, questions.length]);

  const prevQuestion = useCallback(() => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1);
    }
  }, [currentQuestionIndex]);

  const finishInterview = useCallback(
    (finalAnswers) => {
      const answersToEvaluate = finalAnswers || answers;
      const results = calculateOverallResults(answersToEvaluate, questions);
      setInterviewResults(results);
      setIsInterviewActive(false);
    },
    [answers, questions],
  );

  const resetInterview = useCallback(() => {
    setSelectedRole(null);
    setQuestions([]);
    setCurrentQuestionIndex(0);
    setAnswers([]);
    setInterviewResults(null);
    setIsInterviewActive(false);
  }, []);

  const retryInterview = useCallback(() => {
    if (selectedRole) {
      startInterview(selectedRole);
    }
  }, [selectedRole, startInterview]);

  const getRoleInfo = useCallback((roleId) => {
    return ROLES.find((r) => r.id === roleId);
  }, []);

  return (
    <InterviewContext.Provider
      value={{
        // State
        selectedRole,
        questions,
        currentQuestionIndex,
        answers,
        interviewResults,
        isInterviewActive,
        roles: ROLES,
        // Actions
        startInterview,
        submitAnswer,
        nextQuestion,
        prevQuestion,
        finishInterview,
        resetInterview,
        retryInterview,
        getRoleInfo,
      }}
    >
      {children}
    </InterviewContext.Provider>
  );
}

export function useInterview() {
  const context = useContext(InterviewContext);
  if (!context) {
    throw new Error("useInterview must be used within an InterviewProvider");
  }
  return context;
}
