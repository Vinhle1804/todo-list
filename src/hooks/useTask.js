import { useLocalStorage } from "./useLocalStorage";
import dayjs from "dayjs";
import { useCallback } from "react";
import { STATUS } from "../utils/constants"; // Import để tránh magic string

export function useTasks() {
  const [tasks, setTasks] = useLocalStorage("todo_list", []);
  
    const addTask = useCallback(
    (task) => {
      const newTask = {
        ...task,
        id: crypto.randomUUID(),
        createdAt: dayjs().toISOString(),
        updatedAt: dayjs().toISOString(),
      };
      setTasks((prev) => [newTask, ...prev]);
    },
    [setTasks],
  );


    const getTaskById = useCallback(
    (id) => {
      return tasks.find((t) => t.id === id) || null;
    },
    [tasks],
  );

  // Tối ưu hàm cập nhật chung (Internal helper)
  const updateTaskInList = useCallback(
    (id, updates) => {
      setTasks((prev) =>
        prev.map((t) =>
          t.id === id
            ? { ...t, ...updates, updatedAt: dayjs().toISOString() }
            : t,
        ),
      );
    },
    [setTasks],
  );


  const updateTask = useCallback(
    (updatedTask) => {
      // Chỉ truyền phần data thay đổi, ID giữ nguyên
      updateTaskInList(updatedTask.id, updatedTask);
    },
    [updateTaskInList],
  );

  const removeTask = useCallback(
    (id) => {
      setTasks((prev) => prev.filter((t) => t.id !== id));
    },
    [setTasks],
  );

  const completeTask = useCallback(
    (id) => {
      updateTaskInList(id, { status: STATUS.DONE.value });
    },
    [updateTaskInList],
  );


  return {
    tasks,
    addTask,
    updateTask,
    removeTask,
    getTaskById,
    completeTask,
  };
}
