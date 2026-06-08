import { useState, useRef ,useEffect } from "react";
import { v4 as uuidv4 } from "uuid";
import ProjectCard from "../components/ProjectCard";
import { useSearchParams } from "react-router-dom";
const Projects = () => {

  const inputRef = useRef();

  const [projectName, setProjectName] = useState("");
  const [searchParams, setSearchParams] =
  useSearchParams();

const search =
  searchParams.get("search") || "";

  const [error, setError] = useState("");
  const [editId, setEditId] = useState(null);

  const [projects, setProjects] = useState(() => {

  const savedProjects =
    localStorage.getItem("projects");

  return savedProjects
    ? JSON.parse(savedProjects)
    : [
        {
          id: 1,
          name: "Website Redesign",
          description: "Improve UI and UX"
        },
        {
          id: 2,
          name: "Mobile App",
          description: "React Native Project"
        }
      ];
});
useEffect(() => {

  localStorage.setItem(
    "projects",
    JSON.stringify(projects)
  );

}, [projects]);

  const addProject = () => {

    if (projectName.trim().length < 3) {
      setError("Project name must be at least 3 characters");
      return;
    }

    if (editId) {

  setProjects(
    projects.map((project) =>
      project.id === editId
        ? {
            ...project,
            name: projectName
          }
        : project
    )
  );

  setEditId(null);

} else {

  const newProject = {
    id: uuidv4(),
    name: projectName,
    description: "New Project"
  };

  setProjects([
    ...projects,
    newProject
  ]);
}
    setProjects([...projects, newProject]);

    setProjectName("");
    setError("");

    inputRef.current.focus();
  };

  const deleteProject = (id) => {
    setProjects(
      projects.filter(
        (project) => project.id !== id
      )
    );
  };
const editProject = (project) => {

  setProjectName(project.name);

  setEditId(project.id);

  inputRef.current.focus();
};

  return (
    <div className="container">

      <h1>Projects</h1>

<div className="search-box">
  <input
    type="text"
    placeholder="Search Projects..."
    value={search}
    onChange={(e) =>
      setSearchParams({
        search: e.target.value
      })
    }
  />
</div>

<div className="project-form">

        <input
          ref={inputRef}
          type="text"
          placeholder="Enter Project Name"
          value={projectName}
          onChange={(e) =>
            setProjectName(e.target.value)
          }
        />

        <button onClick={addProject}>
          Add Project
        </button>

      </div>

      {error && (
        <p className="error">
          {error}
        </p>
      )}

      <div className="projects-grid">
         {projects
        .filter((project) =>
        project.name
        .toLowerCase()
         .includes(search.toLowerCase())
  )
  .map((project) => (
    
          <ProjectCard
            key={project.id}
            project={project}
            onDelete={deleteProject}
            onEdit={editProject}
          />
        ))}

      </div>

    </div>
  );
};

export default Projects;