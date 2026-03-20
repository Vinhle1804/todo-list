import { Modal, Form, Input, DatePicker, Segmented, Divider, Button, Select, Popconfirm } from "antd";
import { DeleteOutlined, SaveOutlined, CloseOutlined } from "@ant-design/icons"; 
import dayjs from "dayjs";
import { useEffect } from "react";
import { PRIORITY, STATUS } from "../../utils/constants";

export default function ViewTask({ isOpen, data, onClose, onUpdate, onRemove }) {
  const [form] = Form.useForm();

  useEffect(() => {
    if (data && isOpen) {
      form.setFieldsValue({
        ...data,
        deadline: data.deadline ? dayjs(data.deadline) : null,
      });
    }
  }, [data, isOpen, form]);

  const handleFinish = (values) => {
    const updatedTask = {
      ...data,
      ...values,
      updatedAt: dayjs().toISOString(),
      deadline: values.deadline ? values.deadline.toISOString() : null,
    };
    onUpdate(updatedTask);
  };

  const handleDelete = () => {
    onRemove(data.id); 
    onClose(); 
  };

  if (!data) return null;

  return (
    <Modal
      title={<span className="text-xl font-bold"> View task</span>}
      open={isOpen}
      onCancel={onClose}
      centered
    destroyOnHidden
      footer={[
        <Popconfirm
          key="delete"
          title="Xóa công việc"
          description="Bạn có chắc chắn muốn xóa task này không?"
          onConfirm={handleDelete}
          okText="Xóa luôn"
          cancelText="Hủy"
          okButtonProps={{ danger: true }}
          placement="bottomLeft"
        >
          <Button 
            danger 
            type="text" 
            icon={<DeleteOutlined />} 
            className="float-left hover:bg-red-50"
          >
            Delete Task
          </Button>
        </Popconfirm>,
        
        <Button key="back" icon={<CloseOutlined />} onClick={onClose}>
          Close
        </Button>,
        <Button 
          key="submit" 
          type="primary" 
          className="bg-blue-600 hover:bg-blue-500"
          icon={<SaveOutlined />} 
          onClick={() => form.submit()}
        >
         Save
        </Button>,
      ]}
      width={600}
    >
      <Form form={form} layout="vertical" onFinish={handleFinish} requiredMark={false} className="mt-4">
        
        <Form.Item name="title" label={<span className="font-semibold text-gray-600">Tiêu đề</span>} rules={[{ required: true, message: "Tiêu đề là bắt buộc!" }]}>
          <Input placeholder="Tên công việc..." maxLength={30} showCount className="rounded-md h-10" />
        </Form.Item>

        <Form.Item name="description" label={<span className="font-semibold text-gray-600">Mô tả</span>}>
          <Input.TextArea rows={2} placeholder="Ghi chú..." autoSize={{ minRows: 2, maxRows: 4 }} className="rounded-md" />
        </Form.Item>

        <Form.Item 
          name="status" 
          label={<span className="font-semibold text-gray-600 uppercase text-[11px] tracking-wider">Trạng thái</span>}
          className="mb-6"
        >
          <Segmented
            block
            size="large"
            options={Object.values(STATUS).map((s) => ({
              label: (
                <div className="flex items-center justify-center py-1">
                  <span className="text-sm font-medium">{s.label}</span>
                </div>
              ),
              value: s.value,
            }))}
          />
        </Form.Item>

        <div className="grid grid-cols-2 gap-x-4">
          <Form.Item name="deadline" label={<span className="font-semibold text-gray-600">Deadline</span>}>
            <DatePicker showTime className="w-full rounded-md h-10" format="HH:mm DD/MM/YYYY" />
          </Form.Item>
          <Form.Item name="priority" label={<span className="font-semibold text-gray-600">Priority</span>}>
            <Select
              className="w-full h-10"
              options={Object.values(PRIORITY).map((p) => ({
                label: (
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }} />
                    <span>{p.label}</span>
                  </div>
                ),
                value: p.value,
              }))}
            />
          </Form.Item>
        </div>

        <Divider className="my-4" />

        <div className="flex justify-between items-center opacity-50 text-[10px] italic px-1">
          <span>Tạo: {dayjs(data.createdAt).format("HH:mm DD/MM/YYYY")}</span>
          <span className="text-blue-600 font-medium">Cập nhật: {dayjs(data.updatedAt).format("HH:mm DD/MM/YYYY")}</span>
        </div>
      </Form>
    </Modal>
  );
}