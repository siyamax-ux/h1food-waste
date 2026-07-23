import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addPoints } from '../redux/slices/authSlice';
import { addNotification } from '../redux/slices/notificationsSlice';
import { 
  IoTrophyOutline, 
  IoMedalOutline, 
  IoSparklesOutline, 
  IoCheckmarkCircleOutline,
  IoAlertCircleOutline
} from 'react-icons/io5';

const Leaderboard = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  // List of mock top rank users
  const topUsers = [
    { rank: 1, name: 'Alice Greenfield', points: 2840, savedKg: 142.5, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80' },
    { rank: 2, name: 'David Carbon-less', points: 2450, savedKg: 120.2, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80' },
    { rank: 3, name: 'Olivia Zero', points: 2190, savedKg: 109.8, avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=100&q=80' },
    { rank: 4, name: 'Eco-Runner James', points: 1950, savedKg: 95.0, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80' },
    { rank: 5, name: 'Clara Sprouts', points: 1780, savedKg: 88.3, avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80' }
  ];

  // User's badges list
  const badges = [
    { id: 'b1', name: 'Zero Waste Hero', desc: 'Save over 40kg of food from expiring', icon: '🏆', unlocked: true },
    { id: 'b2', name: 'Charity Champion', desc: 'Donate 5 surplus catering batches to NGO', icon: '🤝', unlocked: true },
    { id: 'b3', name: 'Carbon Shield', desc: 'Offset 100kg CO2 emissions', icon: '🛡️', unlocked: true },
    { id: 'b4', name: 'Sous-Chef Legend', desc: 'Prepare 10 recipes with expiring items', icon: '🍳', unlocked: false },
    { id: 'b5', name: 'First Scan Scan', desc: 'Log your first ingredient using AI scanner', icon: '📷', unlocked: true },
    { id: 'b6', name: 'Eco Gladiator', desc: 'Rank in top 3 user standing for any week', icon: '👑', unlocked: false }
  ];

  // Weekly challenges
  const [challenges, setChallenges] = useState([
    { id: 'c1', title: 'Spinach Master', desc: 'Log and consume Spinach before expiration date', points: 50, claimed: false, done: true },
    { id: 'c2', title: 'Sharing Spirit', desc: 'Post any bakery item for donation to matched NGO', points: 100, claimed: false, done: true },
    { id: 'c3', title: 'Zero Waste Weekend', desc: 'Do not allow any item to expire from Fri-Sun', points: 150, claimed: false, done: false }
  ]);

  const handleClaimPoints = (challengeId, points, title) => {
    dispatch(addPoints(points));
    dispatch(addNotification({
      title: 'Challenge Claimed! 🏅',
      message: `Completed "${title}". Earned +${points} points.`,
      type: 'achievement',
      urgency: 'low'
    }));

    setChallenges(challenges.map(c => 
      c.id === challengeId ? { ...c, claimed: true } : c
    ));
    alert(`Success! Claimed +${points} reward points.`);
  };

  return (
    <div className="space-y-8 text-left">
      {/* Page Header */}
      <div className="space-y-1">
        <h2 className="text-2xl md:text-3xl font-extrabold text-zinc-950 dark:text-white flex items-center gap-2">
          <IoTrophyOutline className="text-emerald-500" /> Eco Standings & Badges
        </h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Rankings for food rescue stewards. Earn points by logging items, cooking recommended recipes, and donating surplus meals.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Global Standings Table (Col 8) */}
        <div className="lg:col-span-8 space-y-6">
          <h3 className="text-sm font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-widest">Global Green Standings</h3>
          
          <div className="glassmorphism rounded-3xl border border-zinc-200/50 dark:border-zinc-800/40 shadow-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-zinc-200/20 dark:divide-zinc-800/30">
                <thead className="bg-zinc-100/50 dark:bg-zinc-900/40">
                  <tr>
                    <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">Rank</th>
                    <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">User Profile</th>
                    <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">Food Rescued (kg)</th>
                    <th scope="col" className="px-6 py-4 text-right text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">Total Score</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200/10 dark:divide-zinc-800/25">
                  {/* Render Top 3/5 users */}
                  {topUsers.map((u) => (
                    <tr key={u.rank} className="hover:bg-zinc-50/20 dark:hover:bg-zinc-900/10 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-extrabold ${
                          u.rank === 1 ? 'bg-amber-400 text-zinc-950 ring-4 ring-amber-400/20' :
                          u.rank === 2 ? 'bg-zinc-300 text-zinc-900' :
                          u.rank === 3 ? 'bg-orange-400 text-white' : 'text-zinc-500'
                        }`}>
                          {u.rank}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center space-x-3">
                          <img src={u.avatar} alt={u.name} className="w-8 h-8 rounded-full border border-emerald-500/20 object-cover" />
                          <span className="text-sm font-bold text-zinc-900 dark:text-white">{u.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-zinc-700 dark:text-zinc-300 font-semibold">
                        {u.savedKg} kg
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm text-emerald-500 font-extrabold">
                        {u.points} pts
                      </td>
                    </tr>
                  ))}

                  {/* Spacer for User Standing */}
                  <tr className="bg-zinc-100/10 dark:bg-zinc-900/10">
                    <td colSpan="4" className="px-6 py-1.5 text-center text-[10px] text-zinc-400 font-bold uppercase tracking-wider border-y border-zinc-200/20">
                      Your standing is close below
                    </td>
                  </tr>

                  {/* Render Active User's mock position */}
                  {user && (
                    <tr className="bg-emerald-500/5 dark:bg-emerald-500/5 border-l-4 border-emerald-500">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="font-extrabold text-sm text-emerald-500">#14</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center space-x-3">
                          <img src={user.photoURL} alt={user.displayName} className="w-8 h-8 rounded-full border border-emerald-500/30 object-cover" />
                          <span className="text-sm font-extrabold text-zinc-950 dark:text-white flex items-center gap-1">
                            {user.displayName} <span className="text-[10px] text-emerald-500">(You)</span>
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-zinc-700 dark:text-zinc-300 font-bold">
                        {user.savedFoodKg?.toFixed(1)} kg
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm text-emerald-500 font-extrabold">
                        {user.points} pts
                      </td>
                    </tr>
                  )}

                </tbody>
              </table>
            </div>
          </div>

          {/* Badge Cabinet */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-widest">Achievements Cabinet</h3>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {badges.map((badge) => (
                <div
                  key={badge.id}
                  className={`p-4 rounded-2xl border text-center space-y-2 flex flex-col items-center justify-center transition-all ${
                    badge.unlocked 
                      ? 'glassmorphism border-emerald-500/20 bg-white dark:bg-zinc-900' 
                      : 'bg-zinc-100/40 dark:bg-zinc-950/20 border-zinc-200/10 dark:border-zinc-800/10 opacity-50'
                  }`}
                >
                  <span className="text-3xl filter drop-shadow-sm">{badge.icon}</span>
                  <span className="text-xs font-bold text-zinc-950 dark:text-white block">{badge.name}</span>
                  <span className="text-[10px] text-zinc-400 block leading-normal">{badge.desc}</span>
                  <span className={`text-[8px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                    badge.unlocked ? 'bg-emerald-500/10 text-emerald-500' : 'bg-zinc-200 dark:bg-zinc-800 text-zinc-400'
                  }`}>
                    {badge.unlocked ? 'Unlocked' : 'Locked'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Weekly Challenges (Col 4) */}
        <div className="lg:col-span-4 space-y-6">
          <h3 className="text-sm font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-widest flex items-center gap-1.5">
            <IoSparklesOutline className="text-orange-500" /> Weekly Eco Tasks
          </h3>

          <div className="glassmorphism rounded-3xl border border-zinc-200/50 dark:border-zinc-800/40 p-5 space-y-4 shadow-xl">
            {challenges.map((c) => (
              <div 
                key={c.id}
                className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-950/40 border border-zinc-200/10 space-y-3"
              >
                <div className="flex justify-between items-start">
                  <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-wider">+{c.points} PTS Reward</span>
                  {c.done ? (
                    c.claimed ? (
                      <span className="text-[10px] font-bold text-zinc-400">Claimed 🏅</span>
                    ) : (
                      <button
                        onClick={() => handleClaimPoints(c.id, c.points, c.title)}
                        className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold px-2.5 py-1 rounded-xl text-[10px] shadow-sm transition-all"
                      >
                        Claim pts
                      </button>
                    )
                  ) : (
                    <span className="text-[10px] font-bold text-zinc-400 flex items-center gap-1">
                      In Progress...
                    </span>
                  )}
                </div>
                <div className="text-left space-y-1">
                  <h4 className="text-xs font-bold text-zinc-950 dark:text-white flex items-center gap-1.5">
                    {c.title} {c.done && <IoCheckmarkCircleOutline className="text-emerald-500" />}
                  </h4>
                  <p className="text-[10px] text-zinc-400 leading-normal">{c.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Leaderboard;
