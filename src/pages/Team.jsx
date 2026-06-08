import useFetch from "../hooks/useFetch";

const Team = () => {

  const {
    data: users,
    loading
  } = useFetch(
    "https://jsonplaceholder.typicode.com/users"
  );

  if (loading) {
    return <h3>Loading Team...</h3>;
  }

  return (
    <div>

      <h2>Project Team</h2>

      {users.slice(0, 5).map((user) => (
        <div
          key={user.id}
          className="team-card"
        >
          <h4>{user.name}</h4>

          <p>{user.email}</p>
        </div>
      ))}

    </div>
  );
};

export default Team;