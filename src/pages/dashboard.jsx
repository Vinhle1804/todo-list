import { Pagination, Tabs, Badge, Button } from "antd";
import { useState, useMemo } from "react";
import dayjs from "dayjs";
import AddTask from "../component/task/addTask";
import ViewTask from "../component/task/viewTask";
import TaskList from "../component/task/taskList";
import FilterBar from "../component/dashboard/filterBar";
import QuickSearch from "../component/dashboard/quickSearch";
import { useTasks } from "../hooks/useTask";
import { STATUS } from "../utils/constants";

export default function Dashboard() {
  const { tasks, addTask, updateTask, removeTask, getTaskById, completeTask } =
    useTasks();

  const [isOpenAddTask, setIsOpenAddTask] = useState(false);
  const [isOpenViewTask, setIsOpenViewTask] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [activeTab, setActiveTab] = useState("1");
  const [filterPriority, setFilterPriority] = useState(null);
  const [filterStatus, setFilterStatus] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 5;

  const filteredTasks = useMemo(() => {
    return tasks
      .filter((item) => {
        const tabMatch =
          activeTab === "1"
            ? item.status !== STATUS.DONE.value
            : item.status === STATUS.DONE.value;
        const matchPriority = filterPriority
          ? item.priority === filterPriority
          : true;
        const matchStatus = filterStatus ? item.status === filterStatus : true;
        return tabMatch && matchPriority && matchStatus;
      })
      .sort(
        (a, b) => dayjs(b.createdAt).valueOf() - dayjs(a.createdAt).valueOf(),
      );
  }, [tasks, activeTab, filterPriority, filterStatus]);

  const displayTasks = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return filteredTasks.slice(startIndex, startIndex + pageSize);
  }, [filteredTasks, currentPage]);

  const handleTabChange = (key) => {
    setActiveTab(key);
    setCurrentPage(1);
    setFilterStatus(null);
  };

  return (
    <div className="container font-sans mx-auto max-w-3xl px-4 pb-20">
      <div className="flex justify-start text-[24px] font-bold pt-5 pb-2">
        Task list
      </div>

      <QuickSearch
        tasks={tasks}
        onSelectTask={(id) => {
          const task = getTaskById(id);
          if (task) {
            setSelectedTask(task);
            setIsOpenViewTask(true);
          }
        }}
      />

      <Tabs
        activeKey={activeTab}
        onChange={handleTabChange}
        className="mb-4"
        items={[
          {
            key: "1",
            label: (
              <span>
                Active{" "}
                <Badge
                  count={
                    tasks.filter((t) => t.status !== STATUS.DONE.value).length
                  }
                  offset={[10, -2]}
                  size="small"
                  color="#1890ff"
                />
              </span>
            ),
          },
          {
            key: "2",
            label: (
              <span>
                Completed{" "}
                <Badge
                  count={
                    tasks.filter((t) => t.status === STATUS.DONE.value).length
                  }
                  offset={[10, -2]}
                  size="small"
                  color="#52c41a"
                />
              </span>
            ),
          },
        ]}
      />

      <FilterBar
        priority={filterPriority}
        status={filterStatus}
        activeTab={activeTab}
        onChangePriority={(v) => {
          setFilterPriority(v);
          setCurrentPage(1);
        }}
        onChangeStatus={(v) => {
          setFilterStatus(v);
          setCurrentPage(1);
        }}
        onClear={() => {
          setFilterPriority(null);
          setFilterStatus(null);
        }}
      />

      <div className="flex justify-between items-center mb-4">
        <Button
          type="primary"
          className="bg-black border-none px-6 h-10 font-medium"
          onClick={() => setIsOpenAddTask(true)}
        >
          + Add Task
        </Button>
        <div className="text-gray-400 text-xs italic">
          Total: {filteredTasks.length} tasks
        </div>
      </div>

      <TaskList
        tasks={displayTasks}
        onOpenView={(task) => {
          setSelectedTask(task);
          setIsOpenViewTask(true);
        }}
        onRemoveTask={removeTask}
        onCompleteTask={completeTask}
      />

      {filteredTasks.length > pageSize && (
        <div className="flex justify-center mt-6">
          <Pagination
            current={currentPage}
            total={filteredTasks.length}
            pageSize={pageSize}
            onChange={setCurrentPage}
            showSizeChanger={false}
          />
        </div>
      )}

      <AddTask
        isOpen={isOpenAddTask}
        onSubmit={(v) => {
          addTask(v);
          setIsOpenAddTask(false);
        }}
        onClose={() => setIsOpenAddTask(false)}
      />
      {selectedTask && (
        <ViewTask
          isOpen={isOpenViewTask}
          data={selectedTask}
          onRemove={removeTask}
          onClose={() => {
            setIsOpenViewTask(false);
            setSelectedTask(null);
          }}
          onUpdate={(v) => {
            updateTask(v);
            setIsOpenViewTask(false);
          }}
        />
      )}
    </div>
  );
}
