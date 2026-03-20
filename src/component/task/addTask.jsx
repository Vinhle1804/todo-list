import { Modal, Form, Input, DatePicker, Select } from "antd";
import { v4 as uuidv4 } from "uuid"; 
import dayjs from "dayjs";
import { PRIORITY, STATUS } from "../../utils/constants";

const { TextArea } = Input;

export default function AddTask({ isOpen, onSubmit, onClose}) {
  const [form] = Form.useForm();

  const onFinish = (values) => {
    const now = dayjs().toISOString();
    const fullData = {
      ...values,
      id: uuidv4(), 
      status: STATUS.TODO.value,
      createdAt: now, 
      updatedAt: now,
    };

    onSubmit(fullData);
    form.resetFields();
  };

  return (
    <Modal
      title={<span className="text-xl font-bold"> Add new task</span>}
      open={isOpen}
      onOk={() => form.submit()}
      onCancel={onClose}
      width={600}
      centered
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        initialValues={{ priority: PRIORITY.LOW.value }}
      >
        <Form.Item
          label="Title of task"
          name="title"
          validateTrigger="onBlur"
          rules={[{ required: true, message: "Title is require" }, { max: 30, message: "Max 30 character" }]}
          
        > 
          <Input placeholder="Task name..." size="large"   maxLength={30} showCount />
        </Form.Item>

        <Form.Item label="Description" name="description">
          <TextArea rows={3} placeholder="Description..." />
        </Form.Item>

        <div className="grid grid-cols-2 gap-4">
          <Form.Item label="Deadlin" name="deadline">
            <DatePicker
              showTime
              className="w-full"
              format="YYYY-MM-DD HH:mm"
              placeholder="Chọn thời gian"
            />
          </Form.Item>
          <Form.Item label="Priority" name="priority">
            <Select>
              {Object.values(PRIORITY).map((p) => (
                <Select key={p.value} value={p.value}>
                  <span style={{ color: p.color }}>●</span> {p.label}
                </Select>
              ))}
            </Select>
          </Form.Item>
        </div>
      </Form>
    </Modal>
  );
}
