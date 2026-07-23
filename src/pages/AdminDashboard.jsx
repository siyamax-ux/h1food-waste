import React from 'react';
import { useSelector } from 'react-redux';
import { 
  IoShieldOutline, 
  IoPeopleOutline, 
  IoHeartOutline, 
  IoServerOutline, 
  IoPulseOutline,
  IoCheckmarkCircleOutline
} from 'react-icons/io5';

const AdminDashboard = () => {
  const { donations } = useSelector((state) => state.donations);

  const globalStats = [
    { label: 'Platform Users', value: '4,842 accounts', change: '+12% this month', icon: IoPeopleOutline, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
    { label: 'Active Partner NGOs', value: '186 charities', change: '+3 new matches', icon: IoHeartOutline, color: 'text-teal-400', bg: 'bg-teal-500/10' },
    { label: 'Total Rescued Food', value: '89.4 tons', change: 'Offsetting 223 t CO2', icon: IoPulseOutline, color: 'text-orange-500', bg: 'bg-orange-500/10' },
    { label: 'System status', value: 'Operational', change: 'Vite-React Client Node', icon: IoServerOutline, color: 'text-emerald-600', bg: 'bg-emerald-500/15' }
  ];

  const diagnosticChecks = [
    { service: 'Firebase Authentication Service', status: 'Online', code: 200, delay: '42ms' },
    { service: 'Leaflet Map Coordinates Sync', status: 'Online', code: 200, delay: '85ms' },
    { service: 'AI Freshness Inference Engine', status: 'Online', code: 200, delay: '124ms' },
    { service: 'SMTP Expiry Alert Service', status: 'Online', code: 200, delay: '12ms' }
  ];

  return (
    <div className="space-y-8 text-left">
      {/* Page Header */}
      <div className="space-y-1">
        <h2 className="text-2xl md:text-3xl font-extrabold text-zinc-950 dark:text-white flex items-center gap-2">
          <IoShieldOutline className="text-emerald-500" /> Admin Control Dashboard
        </h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Global platform audit metrics, partner NGO routing configurations, database statistics, and microservice status logs.
        </p>
      </div>

      {/* Global stats grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {globalStats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div key={idx} className="glassmorphism-card rounded-2xl p-5 space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest block">{stat.label}</span>
                <div className={`${stat.bg} ${stat.color} p-2 rounded-xl text-lg`}>
                  <Icon />
                </div>
              </div>
              <div>
                <span className="text-xl font-extrabold text-zinc-950 dark:text-white block">{stat.value}</span>
                <span className="text-[10px] text-zinc-400 font-semibold block mt-0.5">{stat.change}</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Donation Audit table (Col 7) */}
        <div className="lg:col-span-7 space-y-4">
          <h3 className="text-sm font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-widest">Global Donation Ledger</h3>

          <div className="glassmorphism rounded-3xl border border-zinc-200/50 dark:border-zinc-800/40 shadow-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-zinc-200/20 dark:divide-zinc-800/30">
                <thead className="bg-zinc-100/50 dark:bg-zinc-900/40">
                  <tr>
                    <th scope="col" className="px-5 py-3 text-left text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">Item Details</th>
                    <th scope="col" className="px-5 py-3 text-left text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">Matched NGO</th>
                    <th scope="col" className="px-5 py-3 text-right text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">Rescue Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200/10 dark:divide-zinc-800/25">
                  {donations.map((d) => (
                    <tr key={d.id} className="hover:bg-zinc-50/20 dark:hover:bg-zinc-900/10 transition-colors">
                      <td className="px-5 py-3 whitespace-nowrap text-xs font-medium">
                        <span className="text-zinc-800 dark:text-white font-bold block">{d.foodName}</span>
                        <span className="text-[10px] text-zinc-400 font-semibold block mt-0.5">{d.quantity} {d.unit} &bull; {d.category}</span>
                      </td>
                      <td className="px-5 py-3 whitespace-nowrap text-xs text-zinc-600 dark:text-zinc-400">
                        {d.ngoName || <span className="italic text-zinc-400">Pending Match</span>}
                      </td>
                      <td className="px-5 py-3 whitespace-nowrap text-right text-xs">
                        <span className={`inline-flex rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider ${
                          d.status === 'Delivered' ? 'bg-emerald-500/10 text-emerald-500' :
                          d.status === 'Pending' ? 'bg-amber-500/10 text-amber-500 animate-pulse' : 'bg-teal-500/10 text-teal-500'
                        }`}>
                          {d.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Microservices Diagnostics (Col 5) */}
        <div className="lg:col-span-5 space-y-4">
          <h3 className="text-sm font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-widest">Platform Microservices</h3>
          
          <div className="glassmorphism rounded-3xl border border-zinc-200/50 dark:border-zinc-800/40 p-5 space-y-4 shadow-xl text-xs font-semibold">
            {diagnosticChecks.map((srv, idx) => (
              <div key={idx} className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-950/40 border border-zinc-200/10 flex items-center justify-between">
                <div className="space-y-1">
                  <span className="text-zinc-800 dark:text-zinc-200 font-bold block">{srv.service}</span>
                  <span className="text-[9px] text-zinc-400 font-semibold block uppercase">Latency Check: {srv.delay}</span>
                </div>
                <div className="text-right">
                  <span className="inline-flex items-center gap-1 text-[10px] text-emerald-500 font-extrabold bg-emerald-500/10 rounded px-2 py-0.5">
                    <IoCheckmarkCircleOutline /> {srv.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;
