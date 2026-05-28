import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import {
  ArrowRight,
  BookOpen,
  Target,
  MessageSquare,
  RotateCcw,
  CheckCircle2,
  Clock3,
} from "lucide-react";

export default function Home() {
  const location = useLocation();

  useEffect(() => {
    if (location && location.pathname === "/features") {
      const el = document.getElementById("features");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  }, [location]);
  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
          <div className="text-center max-w-4xl mx-auto animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8">
              <BookOpen className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-text-secondary">
                Simple interview practice for beginners
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold leading-tight mb-6">
              Practice for your
              <br />
              <span className="gradient-text">next interview</span>
            </h1>

            <p className="text-lg sm:text-xl text-text-secondary max-w-2xl mx-auto mb-10 leading-relaxed">
              Pick a role, answer a few questions, and review straightforward
              feedback at the end.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/roles"
                className="group inline-flex items-center gap-2 px-8 py-4 bg-primary text-white font-semibold rounded-xl transition-all duration-300 hover:bg-primary-dark hover:shadow-md"
              >
                Start Interview
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/features"
                className="inline-flex items-center gap-2 px-8 py-4 glass glass-hover text-text-primary font-semibold rounded-xl transition-all duration-300"
              >
                Learn More
              </Link>
            </div>
          </div>

          <div
            className="grid grid-cols-3 gap-4 sm:gap-8 max-w-2xl mx-auto mt-16 animate-fade-in-up"
            style={{ animationDelay: "0.3s" }}
          >
            {[
              { value: "6+", label: "Roles" },
              { value: "90+", label: "Questions" },
              { value: "Fresh", label: "Each run" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl sm:text-3xl font-bold gradient-text">
                  {stat.value}
                </div>
                <div className="text-sm text-text-muted mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Why use <span className="gradient-text">PrepMate</span>?
            </h2>
            <p className="text-text-secondary max-w-xl mx-auto">
              A small practice app with clear screens, simple scoring, and no
              clutter.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 stagger-children">
            {[
              {
                icon: Target,
                title: "Role-based questions",
                description:
                  "Pick a role and get a short set of questions for that path.",
                color: "#4f8cc9",
              },
              {
                icon: MessageSquare,
                title: "Plain feedback",
                description:
                  "The score is based on keywords, so the feedback stays easy to follow.",
                color: "#7b8794",
              },
              {
                icon: RotateCcw,
                title: "Try again anytime",
                description:
                  "Restart with a new question set whenever you want another round.",
                color: "#d58b2b",
              },
              {
                icon: Clock3,
                title: "Fast practice",
                description:
                  "Sessions are short, so it is easy to fit practice into a free hour.",
                color: "#3f8c6b",
              },
              {
                icon: CheckCircle2,
                title: "Quick score summary",
                description:
                  "See the overall score and the question-by-question breakdown at the end.",
                color: "#c26a5a",
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="glass rounded-2xl p-6 transition-all duration-300 hover:-translate-y-0.5"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                  style={{ backgroundColor: feature.color }}
                >
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-text-primary mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="glass rounded-3xl p-10 sm:p-16 relative overflow-hidden">
            <div className="relative">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                Ready to practice?
              </h2>
              <p className="text-text-secondary mb-8 max-w-lg mx-auto">
                Choose a role, answer the questions, and see where you can
                improve.
              </p>
              <Link
                to="/roles"
                className="group inline-flex items-center gap-2 px-8 py-4 bg-primary text-white font-semibold rounded-xl transition-all duration-300 hover:bg-primary-dark hover:shadow-md"
              >
                Choose Your Role
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/5 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm text-text-muted">
            © 2026{" "}
            <span className="gradient-text font-medium">
              PrepMate By Naman Khandelwal
            </span>
            . all right reserved
          </p>
        </div>
      </footer>
    </div>
  );
}
