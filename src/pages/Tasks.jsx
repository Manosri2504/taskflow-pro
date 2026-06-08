import { useReducer, useState } from "react";
import { taskReducer } from "../reducer/taskReducer";

const Tasks = () => {

  const [taskName, setTaskName] =
    useState("");

  const [tasks, dispatch] =
    useReducer(taskReducer, [
      {
        id: 1,
        title: "Design Homepage"
      }
    ]);

  const addTask = () => {

    if (!taskName.trim()) {
      return;
    }

    dispatch({
      type: "ADD_TASK",
      payload: {
        id: Date.now(),
        title: taskName
      }
    });

    setTaskName("");
  };

  const deleteTask = (id) => {

    dispatch({
      type: "DELETE_TASK",
      payload: id
    });

  };

  return (
    <div>

      <h2>Project Tasks</h2>

      <div className="task-form">

        <input
          type="text"
          placeholder="Enter Task"
          value={taskName}
          onChange={(e) =>
            setTaskName(e.target.value)
          }
        />

        <button onClick={addTask}>
          Add Task
        </button>

      </div>

      {tasks.map((task) => (

        <div
          className="task-card"
          key={task.id}
        >
          <span>{task.title}</span>

          <button
            onClick={() =>
              deleteTask(task.id)
            }
          >
            Delete
          </button>
        </div>

      ))}

    </div>
  );
};

export default Tasks;