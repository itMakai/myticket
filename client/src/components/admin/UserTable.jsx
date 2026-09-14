import React from 'react';
import { IoTrashOutline } from 'react-icons/io5';
import Button from '../ui/Button';
import { formatDate } from '../../utils/formatters';

const ROLE_STYLES = {
  ADMIN: 'bg-coral-100 text-coral-700',
  ORGANIZER: 'bg-[#e4e8f8] text-[#48558d]',
  ATTENDEE: 'bg-cream text-slate-600',
};

const UserTable = ({ users, onSuspend, onChangeRole, onDelete, isLoading }) => {
  if (isLoading) {
    return (
      <div className="bg-white rounded-3xl border border-ink/8 p-8 space-y-4">
        {[1, 2, 3, 4].map(i => <div key={i} className="h-14 shimmer-bg rounded-xl" />)}
      </div>
    );
  }

  return (
    <div className="overflow-x-auto bg-white rounded-3xl border border-ink/8 shadow-premium">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-ink/8 bg-cream/50">
            <th className="p-5 text-xs font-bold text-slate-400 uppercase tracking-wider">User</th>
            <th className="p-5 text-xs font-bold text-slate-400 uppercase tracking-wider">Role</th>
            <th className="p-5 text-xs font-bold text-slate-400 uppercase tracking-wider">Status</th>
            <th className="p-5 text-xs font-bold text-slate-400 uppercase tracking-wider">Joined</th>
            <th className="p-5 text-xs font-bold text-slate-400 uppercase tracking-wider text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-ink/8">
          {users?.length === 0 && (
            <tr><td colSpan={5} className="p-10 text-center text-slate-400">No users found.</td></tr>
          )}
          {users?.map((user) => (
            <tr key={user.id} className="hover:bg-cream/30 transition-colors group">
              <td className="p-5">
                <div className="font-bold text-ink text-sm">{user.name}</div>
                <div className="text-xs text-slate-500">{user.email}</div>
              </td>
              <td className="p-5">
                <select
                  value={user.role}
                  onChange={(e) => onChangeRole(user.id, e.target.value)}
                  className={`text-xs font-bold rounded-full px-3 py-1.5 border-0 cursor-pointer focus:ring-2 focus:ring-coral-400 ${ROLE_STYLES[user.role] || ROLE_STYLES.ATTENDEE}`}
                >
                  <option value="ATTENDEE">Attendee</option>
                  <option value="ORGANIZER">Organizer</option>
                  <option value="ADMIN">Admin</option>
                </select>
              </td>
              <td className="p-5">
                <span className={`px-2.5 py-1 text-[11px] font-bold rounded-full ${user.isActive !== false ? 'bg-mint-100 text-mint-700' : 'bg-red-100 text-red-600'}`}>
                  {user.isActive !== false ? 'Active' : 'Suspended'}
                </span>
              </td>
              <td className="p-5 text-sm text-slate-500">{formatDate(user.createdAt)}</td>
              <td className="p-5">
                <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button
                    variant={user.isActive !== false ? 'outline' : 'primary'}
                    size="sm"
                    onClick={() => onSuspend(user.id)}
                  >
                    {user.isActive !== false ? 'Suspend' : 'Activate'}
                  </Button>
                  <button
                    onClick={() => onDelete(user.id)}
                    className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title="Delete user"
                  >
                    <IoTrashOutline className="w-4 h-4" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserTable;
