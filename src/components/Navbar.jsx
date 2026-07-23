import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toggleTheme } from '../redux/slices/themeSlice';
import { markAsRead, markAllAsRead } from '../redux/slices/notificationsSlice';
import { logoutUser } from '../redux/slices/authSlice';
import { 
  IoNotificationsOutline, 
  IoSunnyOutline, 
  IoMoonOutline, 
  IoSearchOutline, 
  IoChevronDownOutline,
  IoLogOutOutline,
  IoSettingsOutline,
  IoPersonOutline,
  IoShieldCheckmarkOutline
} from 'react-icons/io5';

const Navbar = ({ onMenuToggle }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const theme = useSelector((state) => state.theme.mode);
  const { user } = useSelector((state) => state.auth);
  const { items: notifications } = useSelector((state) => state.notifications);
  
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  
  const unreadNotifications = notifications.filter(n => !n.read);

  const handleLogout = async () => {
    await dispatch(logoutUser());
    navigate('/auth');
  };

  return (
    <header className="sticky top-0 z-40 w-full glassmorphism border-b border-zinc-200/50 dark:border-zinc-800/40 px-4 md:px-8 py-3 flex items-center justify-between">
      {/* Left Search Bar (Desktop) */}
      <div className="hidden md:flex items-center space-x-2 bg-zinc-100 dark:bg-zinc-800/50 border border-zinc-200/30 dark:border-zinc-700/30 rounded-xl px-3 py-1.5 w-80 focus-within:border-emerald-500 focus-within:ring-2 focus-within:ring-emerald-500/10 transition-all duration-300">
        <IoSearchOutline className="text-zinc-400 text-lg" />
        <input 
          type="text" 
          placeholder="Search items, recipes, NGOs..." 
          className="bg-transparent border-none outline-none text-sm text-zinc-700 dark:text-zinc-200 placeholder-zinc-400 w-full"
        />
      </div>

      {/* Brand logo (Mobile layout only) */}
      <div className="flex md:hidden items-center space-x-2">
        <button 
          onClick={onMenuToggle}
          className="p-2 -ml-2 rounded-lg text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800"
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <span className="font-bold bg-gradient-to-r from-emerald-500 to-teal-400 bg-clip-text text-transparent text-lg">
          ZeroWaste.AI
        </span>
      </div>

      {/* Right Controls */}
      <div className="flex items-center space-x-3 md:space-x-4">
        {/* Dark Mode Toggle */}
        <button
          onClick={() => dispatch(toggleTheme())}
          className="p-2 rounded-xl text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800/60 border border-zinc-200/30 dark:border-zinc-800/50 transition-all duration-300"
          title="Toggle light/dark mode"
        >
          {theme === 'dark' ? <IoSunnyOutline className="text-xl text-amber-400" /> : <IoMoonOutline className="text-xl text-zinc-600" />}
        </button>

        {/* Notifications Icon with Badge */}
        <div className="relative">
          <button
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowProfileMenu(false);
            }}
            className="p-2 rounded-xl text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800/60 border border-zinc-200/30 dark:border-zinc-800/50 transition-all duration-300"
          >
            <IoNotificationsOutline className="text-xl" />
            {unreadNotifications.length > 0 && (
              <span className="absolute top-0.5 right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-orange-500 text-[10px] font-bold text-white ring-2 ring-white dark:ring-zinc-900 animate-pulse">
                {unreadNotifications.length}
              </span>
            )}
          </button>

          {/* Notifications Dropdown Panel */}
          {showNotifications && (
            <div className="absolute right-0 mt-3 w-80 md:w-96 rounded-2xl glassmorphism border border-zinc-200/50 dark:border-zinc-800/60 shadow-2xl overflow-hidden py-2 text-left z-50">
              <div className="flex items-center justify-between px-4 py-2 border-b border-zinc-200/50 dark:border-zinc-800/40">
                <span className="font-bold text-sm text-zinc-950 dark:text-white">Notifications</span>
                {unreadNotifications.length > 0 && (
                  <button 
                    onClick={() => dispatch(markAllAsRead())}
                    className="text-xs text-emerald-500 hover:text-emerald-600 dark:hover:text-emerald-400 font-medium transition-colors"
                  >
                    Mark all read
                  </button>
                )}
              </div>
              <div className="max-h-[300px] overflow-y-auto divide-y divide-zinc-100 dark:divide-zinc-800/30">
                {notifications.length === 0 ? (
                  <div className="py-8 text-center text-sm text-zinc-400">No notifications</div>
                ) : (
                  notifications.map((notif) => (
                    <div 
                      key={notif.id}
                      onClick={() => {
                        dispatch(markAsRead(notif.id));
                        if(notif.type === 'expiry') navigate('/inventory');
                        if(notif.type === 'donation') navigate('/donations');
                        setShowNotifications(false);
                      }}
                      className={`p-4 hover:bg-zinc-50/50 dark:hover:bg-zinc-800/30 transition-colors cursor-pointer flex gap-3 ${!notif.read ? 'bg-emerald-500/5 dark:bg-emerald-500/5' : ''}`}
                    >
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center justify-between">
                          <span className={`text-xs font-bold ${
                            notif.urgency === 'high' ? 'text-red-500' : 
                            notif.urgency === 'medium' ? 'text-amber-500' : 'text-zinc-500'
                          }`}>
                            {notif.title}
                          </span>
                          <span className="text-[10px] text-zinc-400">{notif.timestamp}</span>
                        </div>
                        <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-normal">{notif.message}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Profile Dropdown */}
        <div className="relative">
          <button
            onClick={() => {
              setShowProfileMenu(!showProfileMenu);
              setShowNotifications(false);
            }}
            className="flex items-center space-x-2 p-1.5 md:p-2 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800/60 border border-zinc-200/20 dark:border-zinc-800/40 transition-all duration-300"
          >
            <img
              src={user?.photoURL || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80'}
              alt={user?.displayName || 'User profile'}
              className="h-7 w-7 md:h-8 md:w-8 rounded-full border border-emerald-500/20 shadow-inner object-cover"
            />
            <span className="hidden md:block text-xs font-medium text-zinc-700 dark:text-zinc-200">
              {user?.displayName || 'Eco Warrior'}
            </span>
            <IoChevronDownOutline className="hidden md:block text-zinc-400 text-sm" />
          </button>

          {/* User Profile Menu */}
          {showProfileMenu && (
            <div className="absolute right-0 mt-3 w-56 rounded-2xl glassmorphism border border-zinc-200/50 dark:border-zinc-800/60 shadow-2xl overflow-hidden py-1.5 z-50 text-left">
              <div className="px-4 py-2.5 border-b border-zinc-200/50 dark:border-zinc-800/40">
                <p className="text-sm font-bold text-zinc-950 dark:text-white truncate">{user?.displayName}</p>
                <p className="text-xs text-zinc-400 truncate">{user?.email}</p>
                {user?.role === 'admin' && (
                  <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium text-emerald-500">
                    <IoShieldCheckmarkOutline /> Admin
                  </span>
                )}
              </div>
              
              <button
                onClick={() => { navigate('/settings'); setShowProfileMenu(false); }}
                className="w-full flex items-center space-x-2 px-4 py-2 text-sm text-zinc-700 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors"
              >
                <IoPersonOutline className="text-zinc-400" />
                <span>My Profile</span>
              </button>
              <button
                onClick={() => { navigate('/settings'); setShowProfileMenu(false); }}
                className="w-full flex items-center space-x-2 px-4 py-2 text-sm text-zinc-700 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors"
              >
                <IoSettingsOutline className="text-zinc-400" />
                <span>Preferences</span>
              </button>
              
              <div className="border-t border-zinc-100 dark:border-zinc-800/50 my-1"></div>
              
              <button
                onClick={handleLogout}
                className="w-full flex items-center space-x-2 px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/20 transition-colors"
              >
                <IoLogOutOutline />
                <span>Sign Out</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
