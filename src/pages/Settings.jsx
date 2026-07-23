import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { updateProfile } from '../redux/slices/authSlice';
import { toggleTheme, setTheme } from '../redux/slices/themeSlice';
import { addNotification } from '../redux/slices/notificationsSlice';
import { 
  IoPersonOutline, 
  IoNotificationsOutline, 
  IoSunnyOutline, 
  IoMoonOutline,
  IoShieldCheckmarkOutline, 
  IoSparklesOutline,
  IoCheckmarkCircleOutline
} from 'react-icons/io5';

const Settings = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const theme = useSelector((state) => state.theme.mode);

  // Profile forms state
  const [displayName, setDisplayName] = useState(user?.displayName || '');
  const [photoURL, setPhotoURL] = useState(user?.photoURL || '');
  const [email, setEmail] = useState(user?.email || '');

  // Notifications preferences
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [smsAlerts, setSmsAlerts] = useState(false);
  const [pushAlerts, setPushAlerts] = useState(true);
  const [alertDays, setAlertDays] = useState(3); // alert 3 days prior

  // Security forms
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSaveProfile = (e) => {
    e.preventDefault();
    dispatch(updateProfile({ displayName, photoURL }));
    dispatch(addNotification({
      title: 'Profile Updated ⚙️',
      message: 'Account profile details saved successfully.',
      type: 'system',
      urgency: 'low'
    }));
    alert('Profile changes saved!');
  };

  const handleSaveSecurity = (e) => {
    e.preventDefault();
    if(password !== confirmPassword) {
      alert('Passwords do not match!');
      return;
    }
    alert('Security key updated! (Mockup execution)');
    setPassword('');
    setConfirmPassword('');
  };

  return (
    <div className="space-y-8 text-left max-w-4xl mx-auto">
      {/* Page Header */}
      <div className="space-y-1">
        <h2 className="text-2xl md:text-3xl font-extrabold text-zinc-950 dark:text-white">
          Account Configurations
        </h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Manage your circular economy profile, configure expiration alert thresholds, choose visual themes, and audit password security.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        
        {/* Profile Card & Theme Selector (Col 1) */}
        <div className="space-y-6">
          <h3 className="text-sm font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-widest">My Identity</h3>
          
          <div className="glassmorphism rounded-3xl border border-zinc-200/50 dark:border-zinc-800/40 p-5 shadow-xl flex flex-col items-center justify-center text-center space-y-4">
            <img 
              src={photoURL || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80'} 
              alt={displayName} 
              className="w-20 h-20 rounded-full border-2 border-emerald-500 object-cover shadow-md"
            />
            <div>
              <span className="font-extrabold text-sm text-zinc-950 dark:text-white block">{displayName}</span>
              <span className="text-[10px] text-zinc-400 font-semibold block mt-0.5">{email}</span>
            </div>
            
            <div className="w-full border-t border-zinc-200/10 dark:border-zinc-800/30 pt-3 flex justify-between text-xs font-semibold">
              <span className="text-zinc-400">Sustainability Level:</span>
              <span className="text-emerald-500 font-bold">Level {user?.level || 1}</span>
            </div>
          </div>

          {/* Theme card */}
          <div className="glassmorphism rounded-3xl border border-zinc-200/50 dark:border-zinc-800/40 p-5 shadow-xl space-y-3">
            <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest block">Display Mode</span>
            <div className="grid grid-cols-2 gap-2 text-xs font-bold">
              <button
                onClick={() => dispatch(setTheme('light'))}
                className={`py-2 px-3 rounded-xl border flex items-center justify-center gap-1.5 transition-colors ${
                  theme === 'light' 
                    ? 'bg-emerald-500 text-white border-emerald-500' 
                    : 'bg-transparent border-zinc-200/20 dark:border-zinc-800/20 text-zinc-500'
                }`}
              >
                <IoSunnyOutline /> Light
              </button>
              <button
                onClick={() => dispatch(setTheme('dark'))}
                className={`py-2 px-3 rounded-xl border flex items-center justify-center gap-1.5 transition-colors ${
                  theme === 'dark' 
                    ? 'bg-emerald-500 text-white border-emerald-500' 
                    : 'bg-transparent border-zinc-200/20 dark:border-zinc-800/20 text-zinc-500'
                }`}
              >
                <IoMoonOutline /> Dark
              </button>
            </div>
          </div>
        </div>

        {/* Configurations form (Col 2 & 3) */}
        <div className="md:col-span-2 space-y-6">
          <h3 className="text-sm font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-widest">Settings Modules</h3>

          {/* Edit Profile Form */}
          <div className="glassmorphism rounded-3xl border border-zinc-200/50 dark:border-zinc-800/40 p-6 md:p-8 shadow-xl space-y-6">
            <h4 className="text-sm font-bold text-zinc-950 dark:text-white flex items-center gap-1.5">
              <IoPersonOutline /> Profile Details
            </h4>
            <form onSubmit={handleSaveProfile} className="space-y-4 text-xs font-semibold">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-zinc-400 block pl-0.5">Display Username</label>
                  <input
                    type="text"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    className="w-full bg-zinc-100 dark:bg-zinc-800/40 border border-zinc-200/30 dark:border-zinc-700/30 rounded-xl px-3 py-2.5 text-sm text-zinc-700 dark:text-zinc-200 outline-none"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-zinc-400 block pl-0.5">Avatar Image URL</label>
                  <input
                    type="text"
                    value={photoURL}
                    onChange={(e) => setPhotoURL(e.target.value)}
                    className="w-full bg-zinc-100 dark:bg-zinc-800/40 border border-zinc-200/30 dark:border-zinc-700/30 rounded-xl px-3 py-2.5 text-sm text-zinc-700 dark:text-zinc-200 outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-zinc-400 block pl-0.5">Registered Email (Read-Only)</label>
                <input
                  type="email"
                  value={email}
                  disabled
                  className="w-full bg-zinc-100/50 dark:bg-zinc-800/20 border border-zinc-200/10 dark:border-zinc-700/10 rounded-xl px-3 py-2.5 text-sm text-zinc-400 outline-none cursor-not-allowed"
                />
              </div>

              <button
                type="submit"
                className="bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold px-6 py-2.5 rounded-xl shadow-lg shadow-emerald-500/10 self-start transition-all"
              >
                Save Profile changes
              </button>
            </form>
          </div>

          {/* Expiration alert preferences */}
          <div className="glassmorphism rounded-3xl border border-zinc-200/50 dark:border-zinc-800/40 p-6 md:p-8 shadow-xl space-y-6">
            <h4 className="text-sm font-bold text-zinc-950 dark:text-white flex items-center gap-1.5">
              <IoNotificationsOutline /> Smart Expiry Alerts
            </h4>
            
            <div className="space-y-6 text-xs font-semibold">
              {/* Expiry threshold slider */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-zinc-400 font-bold block uppercase pl-0.5">Expiry Threshold</span>
                  <span className="text-emerald-500 font-bold">Alert {alertDays} Days Prior</span>
                </div>
                <input 
                  type="range" 
                  min="1" 
                  max="7" 
                  value={alertDays} 
                  onChange={(e) => setAlertDays(Number(e.target.value))}
                  className="w-full accent-emerald-500 h-1.5 bg-zinc-200 dark:bg-zinc-800 rounded-lg cursor-pointer"
                />
              </div>

              {/* Checkboxes */}
              <div className="space-y-3">
                <span className="text-zinc-400 font-bold block uppercase pl-0.5">Notification Channels</span>
                
                <label className="flex items-center gap-3 cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={pushAlerts}
                    onChange={(e) => setPushAlerts(e.target.checked)}
                    className="accent-emerald-500 w-4 h-4"
                  />
                  <div>
                    <span className="text-zinc-800 dark:text-zinc-200 font-bold block">Push Alerts (In-App Browser)</span>
                    <span className="text-[10px] text-zinc-400 font-medium block mt-0.5">Receive real-time banners inside the app</span>
                  </div>
                </label>

                <label className="flex items-center gap-3 cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={emailAlerts}
                    onChange={(e) => setEmailAlerts(e.target.checked)}
                    className="accent-emerald-500 w-4 h-4"
                  />
                  <div>
                    <span className="text-zinc-800 dark:text-zinc-200 font-bold block">Email Warnings Digest</span>
                    <span className="text-[10px] text-zinc-400 font-medium block mt-0.5">Get daily summary reports of expiring items</span>
                  </div>
                </label>

                <label className="flex items-center gap-3 cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={smsAlerts}
                    onChange={(e) => setSmsAlerts(e.target.checked)}
                    className="accent-emerald-500 w-4 h-4"
                  />
                  <div>
                    <span className="text-zinc-800 dark:text-zinc-200 font-bold block">SMS Alerts (Mobile)</span>
                    <span className="text-[10px] text-zinc-400 font-medium block mt-0.5">Receive priority text notifications of expiring goods</span>
                  </div>
                </label>
              </div>

              <button
                onClick={() => {
                  alert('Notification thresholds saved! System updated.');
                  dispatch(addNotification({
                    title: 'Alert Settings Updated',
                    message: `Threshold configured to ${alertDays} days prior to expiration.`,
                    type: 'system',
                    urgency: 'low'
                  }));
                }}
                className="bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold px-6 py-2.5 rounded-xl shadow-lg shadow-emerald-500/10 transition-all"
              >
                Save preferences
              </button>
            </div>
          </div>

          {/* Account security */}
          <div className="glassmorphism rounded-3xl border border-zinc-200/50 dark:border-zinc-800/40 p-6 md:p-8 shadow-xl space-y-6">
            <h4 className="text-sm font-bold text-zinc-950 dark:text-white flex items-center gap-1.5">
              <IoShieldCheckmarkOutline /> Credentials Security
            </h4>
            
            <form onSubmit={handleSaveSecurity} className="space-y-4 text-xs font-semibold">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-zinc-400 block pl-0.5">New Security Key</label>
                  <input
                    type="password"
                    placeholder="Min 6 characters"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-zinc-100 dark:bg-zinc-800/40 border border-zinc-200/30 dark:border-zinc-700/30 rounded-xl px-3 py-2.5 text-sm text-zinc-700 dark:text-zinc-200 outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-zinc-400 block pl-0.5">Verify Security Key</label>
                  <input
                    type="password"
                    placeholder="Verify key match"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full bg-zinc-100 dark:bg-zinc-800/40 border border-zinc-200/30 dark:border-zinc-700/30 rounded-xl px-3 py-2.5 text-sm text-zinc-700 dark:text-zinc-200 outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold px-6 py-2.5 rounded-xl shadow-lg shadow-emerald-500/10 transition-all"
              >
                Change password
              </button>
            </form>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Settings;
