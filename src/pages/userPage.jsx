import { useEffect, useState } from "react";
import { Button } from "antd";
import { Input } from "antd";
import { useUserStore } from "../store/userStore";
import UserTable from "../components/userTable";
import UserModal from "../components/UserModal";

const UsersPage = () => {
  const { users, fetchUsers, addUser, updateUser, deleteUser, loading } = useUserStore();

  const [open, setOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleCreate = () => {
    setEditingUser(null);
    setOpen(true);
  };

  const handleEdit = (user) => {
    setEditingUser(user);
    setOpen(true);
  };

  const handleDelete = (id) => {
    deleteUser(id);
  };

  const handleSubmit = (values) => {
    if (editingUser) {
      updateUser({ ...editingUser, ...values });
    } else {
      addUser(values);
    }
    setOpen(false);
  };

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: 20 }}>
      <h2>Gestión de Usuarios</h2>

      <Button type="primary" onClick={handleCreate}>
        Crear Usuario
      </Button>

      <Input
        placeholder="Buscar usuario..."
        style={{ width: 300, marginBottom: 10 }}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <UserTable
        users={filteredUsers}
        onEdit={handleEdit}
        onDelete={handleDelete}
        loading={loading}
      />

      <UserModal
        open={open}
        onCancel={() => setOpen(false)}
        onSubmit={handleSubmit}
        initialValues={editingUser}
      />
    </div>
  );
};

export default UsersPage;