import {
  Monitor,
  Server,
  Layers,
  BarChart3,
  Settings,
  Palette,
} from "lucide-react";

const iconMap = {
  Monitor,
  Server,
  Layers,
  BarChart3,
  Settings,
  Palette,
};

export default function RoleCard({ role, onClick }) {
  const IconComponent = iconMap[role.icon] || Monitor;

  return (
    <button
      onClick={() => onClick(role.id)}
      className="group relative w-full text-left glass rounded-2xl p-6 transition-all duration-300 hover:-translate-y-0.5 cursor-pointer border border-black/5"
    >
      <div className="relative z-10  ">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110"
          style={{ backgroundColor: role.color }}
        >
          <IconComponent className="w-6 h-6 text-white" />
        </div>

        <h3 className="text-lg font-semibold text-text-primary mb-2">
          {role.title}
        </h3>

        <p className="text-sm text-text-secondary leading-relaxed">
          {role.description}
        </p>

        <div className="mt-4 flex items-center gap-1 text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-0 group-hover:translate-x-1">
          Start practice
          <span className="text-lg">→</span>
        </div>
      </div>
    </button>
  );
}
