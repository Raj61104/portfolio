type SkillCardProps = {
  icon: React.ReactNode;
  name: string;
};
import "../CSS/Skill.css";

export default function SkillCard({
  icon,
  name,
}: SkillCardProps) {
  return (
    <div className="skill-card">

      <div className="skill-icon">
        {icon}
      </div>

      <p className="skill-name">
        {name}
      </p>

    </div>
  );
}