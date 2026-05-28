import { useNavigate } from "react-router-dom";
import { useInterview } from "../context/InterviewContext";
import RoleCard from "../components/RoleCard";

export default function RoleSelect() {
  const navigate = useNavigate();
  const { roles, startInterview } = useInterview();

  const handleRoleSelect = (roleId) => {
    startInterview(roleId);
    navigate("/interview");
  };

  return (
    <div className="min-h-screen  pt-24 pb-16  ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 animate-fade-in-up">
          <h1 className="text-3xl sm:text-4xl font-bold mb-4">
            Choose a <span className="gradient-text">role</span>
          </h1>
          <p className="text-text-secondary max-w-lg mx-auto">
            Pick the track you want to practice. Each run gives you a small set
            of questions.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto stagger-children">
          {roles.map((role) => (
            <RoleCard key={role.id} role={role} onClick={handleRoleSelect} />
          ))}
        </div>
      </div>
    </div>
  );
}
