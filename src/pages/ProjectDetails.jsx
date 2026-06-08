import {
  Link,
  Outlet,
  useParams
} from "react-router-dom";

const ProjectDetails = () => {

  const { id } = useParams();

  return (
    <div className="container">

      <h1>Project #{id}</h1>

      <div className="sub-nav">

        <Link to="tasks">
          Tasks
        </Link>

        <Link to="team">
          Team
        </Link>

        <Link to="reports">
          Reports
        </Link>

      </div>

      <Outlet />

    </div>
  );
};

export default ProjectDetails;