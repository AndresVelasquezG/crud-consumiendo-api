import { Modal, Form, Input } from "antd";
import { useEffect } from "react";

const UserModal = ({ open, onCancel, onSubmit, initialValues }) => {
  const [form] = Form.useForm();

  useEffect(() => {
    form.setFieldsValue(initialValues || { name: "", email: "" });
  }, [initialValues]);

  const handleOk = () => {
    form.validateFields().then((values) => {
      onSubmit(values);
      form.resetFields();
    });
  };

  return (
    <Modal
      title={initialValues ? "Editar Usuario" : "Crear Usuario"}
      open={open}
      onCancel={onCancel}
      onOk={handleOk}
      okText="Guardar"
    >
      <Form form={form} layout="vertical">
        <Form.Item
          name="name"
          label="Nombre"
          rules={[{ required: true, message: "Ingrese el nombre" }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          name="email"
          label="Correo"
          rules={[{ required: true, message: "Ingrese el correo" }]}
        >
          <Input />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default UserModal;