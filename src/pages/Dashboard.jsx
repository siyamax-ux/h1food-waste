import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  IoLeafOutline, 
  IoTrendingDownOutline, 
  IoPulseOutline, 
  IoCashOutline, 
  IoTrophyOutline,
  IoCameraOutline,
  IoAddCircleOutline,
  IoHeartCircleOutline,
  IoRestaurantOutline,
  IoSparklesOutline,
  IoCheckmarkCircleOutline
} from 'react-icons/io5';

const Dashboard = () => {
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const { items: inventory } = useSelector((state) => state.inventory);
  const { donations } = useSelector((state) => state.donations);

  // Derive some stats
  const expiringSoonCount = inventory.filter(item => item.status === 'expired-near').length;
  const expiredCount = inventory.filter(item => item.status === 'expired').length;

  const statCards = [
    {
      title: 'Total Food Saved',
      value: `${user?.savedFoodKg?.toFixed(1) || '0.0'} kg`,
      desc: 'Food waste avoided',
      color: 'text-emerald-500',
      icon: IoLeafOutline,
      bg: 'bg-emerald-500/10'
    },
    {
      title: 'Waste Reduction',
      value: '84%',
      desc: 'vs. national average',
      color: 'text-teal-400',
      icon: IoTrendingDownOutline,
      bg: 'bg-teal-500/10'
    },
    {
      title: 'Carbon Saved',
      value: `${user?.carbonReducedKg?.toFixed(1) || '0.0'} kg`,
      desc: 'CO2 emissions offset',
      color: 'text-orange-500',
      icon: IoPulseOutline,
      bg: 'bg-orange-500/10'
    },
    {
      title: 'Money Saved',
      value: `$${user?.moneySaved?.toFixed(2) || '0.00'}`,
      desc: 'Grocery spend preserved',
      color: 'text-amber-500',
      icon: IoCashOutline,
      bg: 'bg-amber-500/10'
    },
    {
      title: 'Eco Score',
      value: `${user?.sustainabilityScore || '80'}/100`,
      desc: 'Sustainability rank: Top 5%',
      color: 'text-emerald-600',
      icon: IoTrophyOutline,
      bg: 'bg-emerald-500/15'
    }
  ];

  const quickActions = [
    { label: 'AI Scan Food', desc: 'Identify food freshness', icon: IoCameraOutline, action: () => navigate('/scanner'), color: 'from-emerald-500 to-emerald-600', glow: 'glow-emerald' },
    { label: 'Add Expiry Item', desc: 'Track pantry element', icon: IoAddCircleOutline, action: () => navigate('/inventory'), color: 'from-teal-500 to-teal-600', glow: 'glow-emerald' },
    { label: 'Donate Surplus', desc: 'Share food with shelter', icon: IoHeartCircleOutline, action: () => navigate('/donations'), color: 'from-orange-500 to-orange-600', glow: 'glow-orange' },
    { label: 'AI Recipes', desc: 'Suggest expiring dishes', icon: IoRestaurantOutline, action: () => navigate('/recipes'), color: 'from-amber-500 to-amber-600', glow: 'glow-orange' }
  ];

  const recentActivities = [
    { id: '1', msg: 'Scanned Organic Spinach: Expiry in 1 Day', time: '10 mins ago', type: 'scanner' },
    { id: '2', msg: 'Listed Catering Buffet Sandwiches for donation', time: '2 hours ago', type: 'donation' },
    { id: '3', msg: 'Marked Greek Yogurt 500g as consumed (saved $4.50)', time: 'Yesterday', type: 'inventory' },
    { id: '4', msg: 'Earned 50 points: "Leftover Legend" challenge', time: '2 days ago', type: 'badge' }
  ];

  return (
    <div className="space-y-8 text-left">
      {/* Personalized Welcome Banner */}
      <div className="relative rounded-3xl overflow-hidden glassmorphism p-6 md:p-8 border border-white/20 dark:border-zinc-800/40 shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-emerald-500/10 dark:bg-emerald-500/5 blur-[80px] pointer-events-none" />
        <div className="space-y-2">
          <h2 className="text-2xl md:text-3xl font-extrabold text-zinc-950 dark:text-white">
            Green Morning, {user?.displayName || 'Eco Champion'}! 🥬
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 font-medium max-w-xl">
            "The greatest threat to our planet is the belief that someone else will save it." Zero waste starts today. You have saved <span className="text-emerald-500 font-bold">{user?.savedFoodKg?.toFixed(1) || '0'} kg</span> of resources this season.
          </p>
        </div>
        
        {/* Dynamic urgency box */}
        <div className="rounded-2xl bg-zinc-50 dark:bg-zinc-950/60 border border-zinc-200/20 px-5 py-4 w-full md:w-64 space-y-2 flex-shrink-0">
          <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest block">Pantry Status</span>
          <div className="flex justify-between text-sm">
            <span className="text-zinc-600 dark:text-zinc-400 font-semibold">Expiring (3 Days):</span>
            <span className="font-extrabold text-orange-500">{expiringSoonCount} items</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-zinc-600 dark:text-zinc-400 font-semibold">Expired:</span>
            <span className="font-extrabold text-red-500">{expiredCount} items</span>
          </div>
        </div>
      </div>

      {/* Metrics Card Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {statCards.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div 
              key={idx}
              className="glassmorphism-card rounded-2xl p-5 shadow-sm space-y-4 hover:shadow-md transition-all duration-300"
            >
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider block">
                  {stat.title}
                </span>
                <div className={`${stat.bg} ${stat.color} p-2 rounded-xl text-lg`}>
                  <Icon />
                </div>
              </div>
              <div>
                <span className="text-xl sm:text-2xl font-extrabold text-zinc-950 dark:text-white block">
                  {stat.value}
                </span>
                <span className="text-[10px] text-zinc-400 font-semibold mt-1 block">
                  {stat.desc}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Action Grid & AI Insights Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Quick actions grid (Left Span 2) */}
        <div className="lg:col-span-2 space-y-6">
          <h3 className="text-lg font-extrabold text-zinc-950 dark:text-white">Quick Actions</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {quickActions.map((action, idx) => {
              const Icon = action.icon;
              return (
                <button
                  key={idx}
                  onClick={action.action}
                  className={`relative overflow-hidden rounded-2xl p-5 bg-gradient-to-r ${action.color} text-white text-left shadow-lg transition-transform duration-300 hover:-translate-y-0.5 hover:brightness-110 flex items-center justify-between group ${action.glow}`}
                >
                  <div className="space-y-1">
                    <span className="font-extrabold text-sm block">{action.label}</span>
                    <span className="text-xs text-white/80 block">{action.desc}</span>
                  </div>
                  <Icon className="text-3xl opacity-80 group-hover:scale-110 transition-transform duration-300" />
                </button>
              );
            })}
          </div>

          {/* Recent activities */}
          <div className="space-y-4">
            <h3 className="text-lg font-extrabold text-zinc-950 dark:text-white">Recent Sustainability Log</h3>
            <div className="glassmorphism rounded-2xl border border-zinc-200/50 dark:border-zinc-800/40 p-5 divide-y divide-zinc-200/10 dark:divide-zinc-800/30">
              {recentActivities.map((act) => (
                <div key={act.id} className="py-3 flex items-center justify-between text-xs first:pt-0 last:pb-0">
                  <div className="flex items-center space-x-2.5">
                    <IoCheckmarkCircleOutline className="text-emerald-500 text-base flex-shrink-0" />
                    <span className="font-medium text-zinc-700 dark:text-zinc-200">{act.msg}</span>
                  </div>
                  <span className="text-[10px] text-zinc-400 font-semibold">{act.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* AI Insights Panel (Right Column) */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-extrabold text-zinc-950 dark:text-white flex items-center gap-2">
              <IoSparklesOutline className="text-orange-500" /> AI Insights
            </h3>
            <span className="text-[10px] font-bold text-emerald-500 bg-emerald-500/10 rounded-full px-2 py-0.5 animate-pulse">ACTIVE ANALYSIS</span>
          </div>

          <div className="glassmorphism rounded-2xl border border-zinc-200/50 dark:border-zinc-800/40 p-5 space-y-4 relative">
            <div className="absolute top-0 right-0 w-24 h-24 rounded-full bg-teal-500/5 dark:bg-teal-500/5 blur-xl pointer-events-none" />
            
            {/* Insight Card 1 */}
            <div 
              onClick={() => navigate('/recipes')}
              className="p-4 rounded-xl bg-zinc-100/50 dark:bg-zinc-950/40 border border-zinc-200/10 dark:border-zinc-800/30 hover:border-emerald-500/30 dark:hover:border-emerald-500/20 transition-all duration-300 cursor-pointer text-left space-y-2 group"
            >
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-bold text-red-500 uppercase tracking-wide">Pantry Alert</span>
                <span className="text-[10px] text-zinc-400 group-hover:text-emerald-500 transition-colors">Apply recipe &rarr;</span>
              </div>
              <h4 className="text-xs font-bold text-zinc-900 dark:text-white">Organic Spinach is expiring tomorrow</h4>
              <p className="text-[11px] text-zinc-400 leading-normal">
                You have 250g Spinach. We recommend baking a <span className="text-emerald-400 font-semibold">Spinach Frittata</span> or adding it to a smoothie to reduce waste.
              </p>
            </div>

            {/* Insight Card 2 */}
            <div 
              onClick={() => navigate('/donations')}
              className="p-4 rounded-xl bg-zinc-100/50 dark:bg-zinc-950/40 border border-zinc-200/10 dark:border-zinc-800/30 hover:border-emerald-500/30 dark:hover:border-emerald-500/20 transition-all duration-300 cursor-pointer text-left space-y-2 group"
            >
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-bold text-orange-500 uppercase tracking-wide">Share Surplus</span>
                <span className="text-[10px] text-zinc-400 group-hover:text-emerald-500 transition-colors">Donate &rarr;</span>
              </div>
              <h4 className="text-xs font-bold text-zinc-900 dark:text-white">Overstock: Bakery/Bread items</h4>
              <p className="text-[11px] text-zinc-400 leading-normal">
                Second Harvest Food Bank is accepting Bakery collections in your area right now. Fast match index: 96%.
              </p>
            </div>

            {/* Insight Card 3 */}
            <div 
              onClick={() => navigate('/leaderboard')}
              className="p-4 rounded-xl bg-zinc-100/50 dark:bg-zinc-950/40 border border-zinc-200/10 dark:border-zinc-800/30 hover:border-emerald-500/30 dark:hover:border-emerald-500/20 transition-all duration-300 cursor-pointer text-left space-y-2 group"
            >
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-bold text-teal-400 uppercase tracking-wide">Eco Challenge</span>
                <span className="text-[10px] text-zinc-400 group-hover:text-emerald-500 transition-colors">View details &rarr;</span>
              </div>
              <h4 className="text-xs font-bold text-zinc-900 dark:text-white">Join Weekly: Zero-Waste Weekend</h4>
              <p className="text-[11px] text-zinc-400 leading-normal">
                Log zero expired items by Sunday night to unlock the <span className="text-emerald-400 font-semibold">Green Knight Badge</span> and earn 150 reward points.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
