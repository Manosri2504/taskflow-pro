import { Link } from "react-router-dom";

const ProjectCard = ({
  project,
  onDelete,
  onEdit
}) => {
  return (
    <div className="project-card">
      <h3>{project.name}</h3>

      <p>{project.description}</p>

      <div className="card-buttons">
        <Link to={`/projects/${project.id}`}>
          View Details
        </Link>

        <button
          onClick={() => onEdit(project)}
        >
          Edit
        </button>

        <button
          onClick={() => onDelete(project.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default ProjectCard;