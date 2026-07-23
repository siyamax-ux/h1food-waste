import React from 'react';
import { NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { 
  IoGridOutline, 
  IoScanOutline, 
  IoReceiptOutline, 
  IoHeartOutline, 
  IoMapOutline, 
  IoAnalyticsOutline, 
  IoRestaurantOutline, 
  IoTrophyOutline, 
  IoSettingsOutline, 
  IoShieldOutline, 
  IoChevronBackOutline,
  IoChevronForwardOutline,
  IoLeafOutline
} from 'react-icons/io5';

const Sidebar = ({ isCollapsed, onToggle }) => {
  const { user } = useSelector((state) => state.auth);

  const menuItems = [
    { path: '/dashboard', name: 'Dashboard', icon: IoGridOutline },
    { path: '/scanner', name: 'AI Scanner', icon: IoScanOutline },
    { path: '/inventory', name: 'Inventory', icon: IoReceiptOutline },
    { path: '/donations', name: 'Donations', icon: IoHeartOutline },
    { path: '/map', name: 'Eco Map', icon: IoMapOutline },
    { path: '/analytics', name: 'AI Analytics', icon: IoAnalyticsOutline },
    { path: '/recipes', name: 'Recipes', icon: IoRestaurantOutline },
    { path: '/leaderboard', name: 'Leaderboard', icon: IoTrophyOutline },
    { path: '/settings', name: 'Settings', icon: IoSettingsOutline },
  ];

  // Insert Admin panel if user is admin
  if (user?.role === 'admin') {
    menuItems.push({ path: '/admin', name: 'Admin Control', icon: IoShieldOutline });
  }

  return (
    <aside 
      className={`fixed top-0 left-0 bottom-0 z-50 md:relative md:z-10 h-full glassmorphism border-r border-zinc-200/50 dark:border-zinc-800/40 flex flex-col justify-between transition-all duration-300 ${
        isCollapsed ? 'w-20' : 'w-64'
      }`}
    >
      <div>
        {/* Top Header */}
        <div className="h-16 flex items-center justify-between px-5 border-b border-zinc-200/50 dark:border-zinc-800/40">
          <div className="flex items-center space-x-2.5 overflow-hidden">
            <div className="flex-shrink-0 bg-emerald-500 rounded-xl p-2 text-white glow-emerald">
              <IoLeafOutline className="text-xl" />
            </div>
            {!isCollapsed && (
              <span className="font-bold text-lg bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-400 bg-clip-text text-transparent truncate tracking-wide">
                ZeroWaste.AI
              </span>
            )}
          </div>
          
          {/* Collapse button (Desktop only) */}
          <button 
            onClick={onToggle}
            className="hidden md:flex p-1.5 rounded-lg text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
          >
            {isCollapsed ? <IoChevronForwardOutline /> : <IoChevronBackOutline />}
          </button>
        </div>

        {/* Sidebar Links */}
        <nav className="p-3 space-y-1.5">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) => `
                  flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300
                  ${isActive 
                    ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20' 
                    : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800/60 hover:text-zinc-950 dark:hover:text-white'
                  }
                `}
              >
                <Icon className="text-lg flex-shrink-0" />
                {!isCollapsed && <span className="truncate">{item.name}</span>}
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Sustainability Level Info at Bottom */}
      {!isCollapsed && user && (
        <div className="p-4 m-3 rounded-2xl bg-gradient-to-br from-emerald-500/10 via-teal-500/5 to-transparent border border-emerald-500/10 space-y-2.5">
          <div className="flex justify-between items-center text-xs">
            <span className="font-bold text-zinc-500 dark:text-zinc-400">Green Level {user.level || 1}</span>
            <span className="font-medium text-emerald-500">{user.points || 0} pts</span>
          </div>
          <div className="w-full bg-zinc-200 dark:bg-zinc-800 rounded-full h-1.5 overflow-hidden">
            <div 
              className="bg-emerald-500 h-1.5 rounded-full transition-all duration-500" 
              style={{ width: `${(user.points % 250) / 2.5}%` }}
            />
          </div>
          <p className="text-[10px] text-zinc-400 leading-normal">
            Next level in {250 - (user.points % 250)} points
          </p>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;
