import { useEffect, useState } from "react";

function Tasks() {
  const [tasks, setTasks] = useState([]);

  // useEffect(() => {
  //   api.get('/tasks')
  //     .then(res => setTasks(res.data))
  //     .catch(err => console.error(err));
  // }, []);
  const task = [
    {
      id: 1,
      title: "a",
      isDone: false,
    },
    {
      id: 2,
      title: "a",
      isDone: false,
    },
    {
      id: 3,
      title: "a",
      isDone: false,
    },
  ];
  return (
    <div className="mt-10">
      <h2 className=" font-medium text-lg">Tasks</h2>
      <div className="shadow p-5">
        <ul>
          {task.map((task) => (
            <li key={task.id}>
              {task.title} {task.isDone ? "✅" : "❌"}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Tasks;
