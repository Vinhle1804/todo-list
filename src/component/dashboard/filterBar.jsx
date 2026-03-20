// src/component/dashboard/FilterBar.jsx
import React from "react"; // 1. Import React
import { Select, Space, Button } from "antd";
import { FilterOutlined, ClearOutlined } from "@ant-design/icons";
import { PRIORITY, STATUS } from "../../utils/constants";

// 2. Bọc React.memo
const FilterBar = React.memo(({ 
  priority, 
  status, 
  activeTab, 
  onChangePriority, 
  onChangeStatus, 
  onClear 
}) => {
  // Console log để check: Nếu gõ search mà dòng này KHÔNG hiện -> Đã tối ưu xong!
  console.log("🎨 FilterBar Rendered");

  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-6 bg-gray-50 p-3 rounded-xl border border-gray-100">
      <Space className="text-gray-500 text-sm">
        <FilterOutlined /> <b>Filter:</b>
      </Space>
      
      <div className="flex flex-1 gap-2">
        <Select
          placeholder="Priority"
          className="flex-1"
          value={priority}
          onChange={onChangePriority}
          allowClear
          // Tối ưu nhẹ: Chuyển map options ra ngoài nếu constants không đổi, 
          // nhưng để đây vẫn ổn vì memo đã chặn render rồi.
          options={Object.values(PRIORITY).map((p) => ({ label: p.label, value: p.value }))}
        />
        
        {activeTab === "1" && (
          <Select
            placeholder="Status"
            className="flex-1"
            value={status}
            onChange={onChangeStatus}
            allowClear
            options={Object.values(STATUS)
              .filter(s => s.value !== STATUS.DONE.value)
              .map((s) => ({ label: s.label, value: s.value }))}
          />
        )}
      </div>

      {(priority || status) && (
        <Button type="text" danger icon={<ClearOutlined />} onClick={onClear}>
          Clear
        </Button>
      )}
    </div>
  );
});

export default FilterBar;