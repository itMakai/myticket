import React, { useState } from 'react';
import useAuthStore from '../store/authStore';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { updateMe } from '../api/auth';
import { toast } from '../utils/toast';
import { IoPersonCircleOutline, IoMailOutline, IoShieldCheckmarkOutline, IoCheckmarkCircleOutline } from 'react-icons/io5';

const ROLE_COLORS = {
  admin: 'bg-coral-100 text-coral-700',
  organizer: 'bg-mint-100 text-mint-700',
  attendee: 'bg-[#e4e8f8] text-[#48558d]',
};

const Profile = () => {
  const { user, loadUser } = useAuthStore();
  const [formData, setFormData] = useState({
    name: user?.name || '',
    password: '',
    newPassword: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setSaved(false);
    try {
      const dataToUpdate = { name: formData.name };
      if (formData.password && formData.newPassword) {
        dataToUpdate.password = formData.password;
        dataToUpdate.newPassword = formData.newPassword;
      }
      await updateMe(dataToUpdate);
      toast.success('Profile updated successfully');
      setSaved(true);
      setFormData(prev => ({ ...prev, password: '', newPassword: '' }));
      await loadUser();
      setTimeout(() => setSaved(false), 3000);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update profile');
    } finally {
      setIsLoading(false);
    }
  };

  const roleColor = ROLE_COLORS[user?.role] || ROLE_COLORS.attendee;

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="mb-10 animate-fade-in-up">
        <p className="eyebrow text-coral-600 mb-3">Your space</p>
        <h1 className="display-font text-4xl font-bold text-ink">Profile settings.</h1>
        <p className="text-slate-400 mt-2">Keep your details current and your account secure.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
        {/* Left sidebar – user info */}
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-3xl shadow-card border border-ink/8 text-center">
            {/* Avatar */}
            <div className="h-24 w-24 rounded-3xl bg-gradient-to-br from-coral-400 to-coral-600 flex items-center justify-center text-white font-bold text-4xl mx-auto mb-4 shadow-glow-coral">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <h2 className="display-font text-xl font-bold text-ink">{user?.name}</h2>
            <p className="text-slate-400 text-sm mt-1">{user?.email}</p>
            <span className={`inline-block mt-3 px-3 py-1 rounded-full text-xs font-bold capitalize ${roleColor}`}>
              {user?.role}
            </span>

            <div className="mt-6 pt-6 border-t border-ink/8 space-y-3 text-left">
              <div className="flex items-center gap-3 text-sm">
                <IoMailOutline className="w-4 h-4 text-slate-400" />
                <span className="text-slate-500 truncate">{user?.email}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <IoShieldCheckmarkOutline className="w-4 h-4 text-mint-500" />
                <span className="text-slate-500 capitalize">{user?.role} account</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <IoPersonCircleOutline className="w-4 h-4 text-slate-400" />
                <span className="text-slate-500">{user?.name}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right – form */}
        <div className="lg:col-span-2">
          <div className="bg-white p-8 rounded-3xl shadow-card border border-ink/8">
            <h3 className="display-font text-xl font-bold text-ink mb-6 pb-4 border-b border-ink/8">
              Personal information
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              <Input
                label="Email Address"
                value={user?.email}
                disabled
                helperText="Email cannot be changed"
                iconLeft={<IoMailOutline />}
              />
              <Input
                label="Full Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                iconLeft={<IoPersonCircleOutline />}
              />

              <div className="pt-6 border-t border-ink/8">
                <h4 className="display-font text-lg font-bold text-ink mb-4">Change password</h4>
                <div className="space-y-4">
                  <Input
                    label="Current Password"
                    name="password"
                    type="password"
                    value={formData.password}
                    onChange={handleChange}
                  />
                  <Input
                    label="New Password"
                    name="newPassword"
                    type="password"
                    value={formData.newPassword}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="flex items-center gap-4 pt-2">
                <Button type="submit" isLoading={isLoading} className="flex-shrink-0">
                  Save changes
                </Button>
                {saved && (
                  <div className="flex items-center gap-2 text-mint-700 text-sm font-medium animate-fade-in">
                    <IoCheckmarkCircleOutline className="w-5 h-5" />
                    Saved!
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
