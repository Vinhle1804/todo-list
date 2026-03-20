import React from "react"; // 1. Phải import React để dùng memo
import {
  CalendarOutlined,
  CheckOutlined,
  DeleteOutlined,
  FireOutlined,
  WarningOutlined,
  JavaOutlined,
} from "@ant-design/icons";
import { Button, Badge, Popconfirm, Empty, Tooltip } from "antd";
import dayjs from "dayjs";
import { PRIORITY, STATUS } from "../../utils/constants";

// 2. Bọc toàn bộ component trong React.memo
const TaskList = React.memo(({ 
  tasks, 
  onOpenView, 
  onRemoveTask, 
  onCompleteTask 
}) => {
  // Thêm log này để ông tự kiểm chứng: 
  // Nếu gõ search mà không thấy dòng này hiện ra -> Ông đã thành công!
  console.log("💎 TaskList Rendered"); 

  if (tasks.length === 0) {
    return (
      <Empty
        description="No tasks found matching your filters"
        className="py-20 bg-gray-50 rounded-xl border-2 border-dashed border-gray-200"
      />
    );
  }

  return (
    <div className="flex flex-col gap-4 mb-10">
      {tasks.map((item) => {
        const isDone = item.status === STATUS.DONE.value; 
        const isInProgress = item.status === STATUS.IN_PROGRESS.value;
        const isTodo = item.status === STATUS.TODO.value;
        
        const isOverdue = 
          item.deadline && 
          dayjs(item.deadline).isBefore(dayjs()) && 
          !isDone;

        const priorityInfo = Object.values(PRIORITY).find(
          (p) => p.value === item.priority
        ) || { color: "#ccc", label: "None" };

        return (
          <div
            key={item.id}
            className={`group relative transition-all duration-300 ${
              isOverdue ? "scale-[1.01]" : "hover:translate-x-1"
            }`}
            onClick={() => onOpenView(item)}
          >
            <Badge.Ribbon
              text={isOverdue ? "OVERDUE" : ""}
              color={isOverdue ? "#ff4d4f" : priorityInfo.color}
              className={`!w-24 !h-8 !leading-8 !p-0 transition-all duration-200 
                ${isOverdue ? "animate-pulse" : "group-hover:opacity-0 group-hover:invisible"}`}
            >
              <div
                className={`flex items-center gap-3 py-4 px-3 cursor-pointer rounded-lg border-b-2 transition-all min-h-[85px] 
                ${isDone 
                  ? "bg-gray-100 border-gray-300 opacity-70" 
                  : isOverdue 
                    ? "bg-red-50 border-red-500 shadow-md shadow-red-100" 
                    : "bg-yellow-200 border-yellow-300 hover:bg-yellow-100 shadow-sm"
                }`}
              >
                <Tooltip title={isDone ? STATUS.DONE.label : "Mark as done"}>
                  <Button
                    shape="circle"
                    className={`flex items-center justify-center !w-6 !h-6 !min-w-[24px] border-2 transition-all
                      ${isDone 
                        ? "!border-green-500 !bg-green-500 text-white" 
                        : isOverdue 
                          ? "border-red-400 hover:!border-green-500 hover:!bg-green-500" 
                          : "border-gray-400 hover:!border-green-500 hover:!bg-green-500"
                      }`}
                    icon={<CheckOutlined className={`${isDone ? "block" : "hidden group-hover:block"} text-[12px]`} />}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (!isDone) onCompleteTask(item.id);
                    }}
                  />
                </Tooltip>

                <div className="flex-1 min-w-0 flex flex-col pr-8 gap-y-1">
                  <div className="flex items-center justify-between">
                    <div className="flex flex-col items-start text-start min-w-0 w-full">
                      <span className={`text-[16px] font-bold truncate w-full block transition-all
                        ${isDone ? "line-through text-gray-400" : isOverdue ? "text-red-700" : "text-black"}`}>
                        {isOverdue && <WarningOutlined className="mr-2 animate-bounce text-red-500" />}
                        {item.title}
                      </span>
                    </div>

                    <div className="opacity-0 group-hover:opacity-100 transition-opacity" onClick={(e) => e.stopPropagation()}>
                      <Popconfirm 
                        title="Delete Task" 
                        onConfirm={() => onRemoveTask(item.id)} 
                        okText="Delete" 
                        cancelText="Cancel" 
                        okButtonProps={{ danger: true }}
                      >
                        <button className="p-1.5 rounded-full text-gray-400 hover:bg-red-50 hover:text-red-500">
                          <DeleteOutlined className="text-[18px]" />
                        </button>
                      </Popconfirm>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-1">
                    <div className={`flex items-center gap-1.5 text-[11px] font-bold
                      ${isDone ? "text-gray-300" : isOverdue ? "text-red-600" : "text-blue-600"}`}>
                      <CalendarOutlined />
                      <span>{item.deadline ? dayjs(item.deadline).format("HH:mm - DD/MM/YYYY") : "No deadline"}</span>
                    </div>

                    <div className="flex gap-2 text-[14px]">
                      {isTodo && <JavaOutlined  className="text-blue-500" />}
                      {isInProgress && <FireOutlined className="text-orange-500 animate-pulse" />}
                      {isDone && <CheckOutlined className="text-green-500 font-bold" />}
                    </div>
                  </div>
                </div>
              </div>
            </Badge.Ribbon>
          </div>
        );
      })}
    </div>
  );
});

export default TaskList;