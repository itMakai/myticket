import React from 'react';
import Button from '../ui/Button';
import { formatDate, getRoleBadgeColor, getStatusColor } from '../../utils/formatters';

const UserTable = ({ users, onSuspend, onChangeRole, isLoading }) => {
  if (isLoading) return <div className="p-8 text-center text-slate-500">Loading users...</div>;

  return (
    <div className="overflow-x-auto bg-white rounded-xl shadow-sm border border-slate-200">
      <table className="min-w-full divide-y divide-slate-200">
        <thead className="bg-slate-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">User</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Role</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Status</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Joined</th>
            <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase">Actions</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-slate-200">
          {users?.map((user) => (
            <tr key={user.id}>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm font-medium text-slate-900">{user.name}</div>
                <div className="text-sm text-slate-500">{user.email}</div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <select 
                  value={user.role} 
                  onChange={(e) => onChangeRole(user.id, e.target.value)}
                  className={`text-xs font-semibold rounded-full px-2 py-1 border-0 focus:ring-2 focus:ring-primary-500 ${getRoleBadgeColor(user.role)}`}
                >
                  <option value="attendee">Attendee</option>
                  <option value="organizer">Organizer</option>
                  <option value="admin">Admin</option>
                </select>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(user.status || (user.isActive ? 'active' : 'suspended'))}`}>
                  {user.isActive !== false ? 'Active' : 'Suspended'}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                {formatDate(user.createdAt)}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                <Button 
                  variant={user.isActive !== false ? "danger" : "outline"} 
                  size="sm"
                  onClick={() => onSuspend(user.id)}
                >
                  {user.isActive !== false ? 'Suspend' : 'Activate'}
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserTable;
