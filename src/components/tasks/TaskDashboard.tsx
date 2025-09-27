import { useState } from "react";
import TaskForm from "./TaskForm";
import TaskList from "./TaskList";
import { sampleTasks, Task } from "@/data/sampleData";

const TaskDashboard = () => {
  const [tasks, setTasks] = useState<Task[]>(sampleTasks);

  const addTask = (newTask: Omit<Task, "id" | "createdAt">) => {
    const task: Task = {
      ...newTask,
      id: Date.now().toString(),
      createdAt: new Date().toISOString().split('T')[0],
    };
    setTasks([task, ...tasks]);
  };

  const updateTaskStatus = (taskId: string, status: Task["status"]) => {
    setTasks(tasks.map(task =>
      task.id === taskId ? { ...task, status } : task
    ));
  };

  return (
    <div className="space-y-8">
      <TaskForm onSubmit={addTask} />
      <TaskList 
        tasks={tasks} 
        onUpdateStatus={updateTaskStatus}
      />
    </div>
  );
};

export default TaskDashboard;