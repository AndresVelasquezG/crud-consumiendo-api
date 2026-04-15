import { Table, Button, Space } from "antd";
import { Popconfirm } from "antd";

const UserTable = ({ users, onEdit, onDelete, loading }) => {
  const columns = [
    {
      title: "Nombre",
      dataIndex: "name",
    },
    {
      title: "Correo",
      dataIndex: "email",
    },
    {
      title: "Acciones",
      render: (_, record) => (
        <Space>
          <Button onClick={() => onEdit(record)}>Editar</Button>
          <Popconfirm
            title="¿Seguro que quieres eliminar este usuario?"
            onConfirm={() => onDelete(record.id)}
          >
            <Button danger>Eliminar</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return <Table columns={columns} dataSource={users} rowKey="id" loading={loading} />;
};

export default UserTable;