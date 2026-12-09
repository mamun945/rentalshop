import UsersTable from "@/app/components/dashboard/admin/UsersTable";
import { getAllusers } from "@/app/lib/action/admin";


const AdminUserPage = async () => {
  const users = await getAllusers();

  return (
    <div className="space-y-6 p-4 md:p-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">
          Manage Users
        </h1>
        <p className="text-sm text-slate-500">
          Manage all registered users and their roles.
        </p>
      </div>

      <UsersTable users={users} />
    </div>
  );
};

export default AdminUserPage;