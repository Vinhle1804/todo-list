// src/component/dashboard/QuickSearch.jsx
import React, { useMemo, useState, useEffect } from "react"; 
import { Select, Tag } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import { PRIORITY } from "../../utils/constants";

const QuickSearch = React.memo(({ tasks, onSelectTask }) => {
  const [tempKey, setTempKey] = useState(""); 
  const [searchKey, setSearchKey] = useState(""); 

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchKey(tempKey);
    }, 300); 

    return () => clearTimeout(timer); 
  }, [tempKey]);

  const searchOptions = useMemo(() => {
    if (!searchKey) return [];
    
    return tasks
      .filter((t) => t.title.toLowerCase().includes(searchKey.toLowerCase()))
      .map((t) => {
        const priorityInfo = Object.values(PRIORITY).find(p => p.value === t.priority);
        
        return {
          value: t.id,
          label: (
            <div className="flex justify-between items-center py-1 px-1">
              <span className="truncate mr-4">{t.title}</span>
              <Tag color={priorityInfo?.color} className="mr-0 border-none">
                {priorityInfo?.label}
              </Tag>
            </div>
          ),
        };
      });
  }, [tasks, searchKey]);

  return (
    <div className="mb-4">
      <Select
        showSearch
        searchValue={tempKey}
        onSearch={(val) => setTempKey(val)}
        filterOption={false}
        placeholder="🔍 Search all tasks..."
        className="w-full h-11 shadow-sm rounded-lg overflow-hidden border-none"
        suffixIcon={<SearchOutlined className="text-gray-400" />}
        value={null}
        onSelect={(id) => { 
          onSelectTask(id); 
          setTempKey(""); 
          setSearchKey(""); 
        }}
        options={searchOptions}
        allowClear
        notFoundContent={searchKey ? "No results found" : null}
      />
    </div>
  );
});

export default QuickSearch;