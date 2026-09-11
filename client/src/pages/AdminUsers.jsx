import React, { useEffect, useState } from 'react';
import UserTable from '../components/admin/UserTable';
import { getUsers, updateUser, suspendUser } from '../api/admin';
import { toast } from '../utils/toast';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchUsers = async () => {
    try {
      const response = await getUsers();
      setUsers(response.data.users || []);
      setUsers(response.data.data || []);
    } catch (error) {
      toast.error('Failed to load users');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleSuspend = async (id) => {
    try {
      await suspendUser(id);
      toast.success('User status updated');
      fetchUsers();
    } catch (error) {
      toast.error('Failed to update user status');
    }
  };

  const handleChangeRole = async (id, role) => {
    try {
      await updateUser(id, { role });
      toast.success('User role updated');
      fetchUsers();
    } catch (error) {
      toast.error('Failed to update user role');
    }
  };

  return (
    <div className="space-y-6">
      <div><p className="eyebrow text-coral-600 mb-2">People in the ecosystem</p><h1 className="display-font text-3xl font-bold text-ink">Manage users</h1><p className="text-slate-500 mt-2">Keep the community healthy and moving.</p></div>
      <UserTable 
        users={users} 
        onSuspend={handleSuspend} 
        onChangeRole={handleChangeRole} 
        isLoading={isLoading} 
      />
    </div>
  );
};

export default AdminUsers;
