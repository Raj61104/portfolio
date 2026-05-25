import { FaGithub } from "react-icons/fa";
import "../CSS/ProjectCard.css";
import { FiExternalLink } from "react-icons/fi";

type ProjectCardProps = {
  title: string;
  image: string;
  description: string;
  github: string;
  live: string;
};

export default function ProjectCard({
  title,
  image,
  description,
  github,
  live,
}: ProjectCardProps) {
  return (
    <div className="project-card">

      <img
        src={image}
        alt={title}
        className="project-image"
      />

      <div className="project-content">

        <h2 className="project-title">
          {title}
        </h2>

        <p className="project-description">
          {description}
        </p>

        <div className="project-buttons">

          <a
            href={live}
            target="_blank"
          >
            <button className="project-btn">
              <FiExternalLink />
            </button>
          </a>

          <a
            href={github}
            target="_blank"
          >
            <button className="project-btn">
              <FaGithub />
            </button>
          </a>

        </div>

      </div>

    </div>
  );
}