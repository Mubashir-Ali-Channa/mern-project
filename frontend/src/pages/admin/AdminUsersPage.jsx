import { useEffect, useState } from "react";
import { getUsersApi, updateUserRoleApi } from "../../api/adminApi";
import AdminLayout from "../../components/admin/AdminLayout";
import toast from "react-hot-toast";

const AdminUsersPage = () => {
  const [users, setUsers] = useState([]);

  const loadUsers = async () => {
    const { data } = await getUsersApi();
    setUsers(data);
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const changeRole = async (id, role) => {
    await updateUserRoleApi(id, { role });
    await loadUsers();
    toast.success("User role updated");
  };

  return (
    <AdminLayout title="Manage Users" subtitle="Review user accounts and role permissions.">
      <div>
        <div className="grid gap-3">
          {users.map((user) => (
            <div className="card" key={user._id}>
              <h4 className="font-semibold">{user.name}</h4>
              <p className="text-sm text-slate-500 dark:text-slate-400">{user.email}</p>
              <select
                className="input mt-2 max-w-xs"
                value={user.role}
                onChange={(e) => changeRole(user._id, e.target.value)}
              >
                <option value="user">user</option>
                <option value="admin">admin</option>
              </select>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminUsersPage;
