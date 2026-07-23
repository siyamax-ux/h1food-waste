import React, { useState } from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
  BarChart, Bar,
  AreaChart, Area
} from 'recharts';
import { 
  IoAnalyticsOutline, 
  IoDownloadOutline, 
  IoSparklesOutline, 
  IoCalendarOutline,
  IoAlertCircleOutline
} from 'react-icons/io5';

const AIAnalytics = () => {
  const [downloading, setDownloading] = useState(false);
  const [timeframe, setTimeframe] = useState('6months');

  // Chart Mock Data
  const wasteTrendData = [
    { name: 'Jan', wasteKg: 12.4, targetKg: 8.0 },
    { name: 'Feb', wasteKg: 10.1, targetKg: 7.5 },
    { name: 'Mar', wasteKg: 9.5, targetKg: 7.0 },
    { name: 'Apr', wasteKg: 6.8, targetKg: 6.5 },
    { name: 'May', wasteKg: 5.2, targetKg: 6.0 },
    { name: 'Jun', wasteKg: 3.1, targetKg: 5.5 }
  ];

  const categoryPieData = [
    { name: 'Dairy', value: 35, color: '#10B981' },
    { name: 'Vegetables', value: 25, color: '#14B8A6' },
    { name: 'Bakery', value: 20, color: '#F97316' },
    { name: 'Meat & Seafood', value: 12, color: '#EF4444' },
    { name: 'Fruits', value: 8, color: '#FBBF24' }
  ];

  const savingsBarData = [
    { name: 'Jan', savings: 45 },
    { name: 'Feb', savings: 62 },
    { name: 'Mar', savings: 80 },
    { name: 'Apr', savings: 110 },
    { name: 'May', savings: 165 },
    { name: 'Jun', savings: 235 }
  ];

  const carbonAreaData = [
    { name: 'Jan', co2: 24.5 },
    { name: 'Feb', co2: 38.2 },
    { name: 'Mar', co2: 50.1 },
    { name: 'Apr', co2: 74.0 },
    { name: 'May', co2: 92.5 },
    { name: 'Jun', co2: 106.1 }
  ];

  // AI Waste Prediction (dotted continuation of current waste trends)
  const wastePredictionData = [
    { name: 'Jun (Now)', actual: 3.1, predicted: 3.1 },
    { name: 'Jul', actual: null, predicted: 2.5 },
    { name: 'Aug', actual: null, predicted: 1.8 },
    { name: 'Sep', actual: null, predicted: 1.2 },
    { name: 'Oct', actual: null, predicted: 0.9 },
    { name: 'Nov', actual: null, predicted: 0.6 }
  ];

  const triggerDownload = () => {
    setDownloading(true);
    setTimeout(() => {
      setDownloading(false);
      alert('Report compiled! Circular Economy PDF Statement and raw CSV dataset has been exported.');
    }, 1500);
  };

  return (
    <div className="space-y-8 text-left">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="space-y-1">
          <h2 className="text-2xl md:text-3xl font-extrabold text-zinc-950 dark:text-white flex items-center gap-2">
            <IoAnalyticsOutline className="text-emerald-500" /> AI Sustainability Analytics
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Realtime metrics reporting, carbon offset analytics, and predictive waste indicators based on grocery patterns.
          </p>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          {/* Timeframe Select */}
          <div className="flex items-center space-x-1.5 bg-zinc-100 dark:bg-zinc-800/40 border border-zinc-200/20 dark:border-zinc-800/40 rounded-xl px-3 py-2 text-xs text-zinc-500 font-semibold">
            <IoCalendarOutline />
            <select
              value={timeframe}
              onChange={(e) => setTimeframe(e.target.value)}
              className="bg-transparent border-none outline-none text-zinc-600 dark:text-zinc-300"
            >
              <option value="30days">Last 30 Days</option>
              <option value="6months">Last 6 Months</option>
              <option value="1year">Last 1 Year</option>
            </select>
          </div>

          <button
            onClick={triggerDownload}
            disabled={downloading}
            className="bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 shadow-md shadow-emerald-500/10 transition-all"
          >
            {downloading ? (
              <>
                <span className="w-3.5 h-3.5 rounded-full border-2 border-t-white border-emerald-300 animate-spin"></span>
                <span>Generating...</span>
              </>
            ) : (
              <>
                <IoDownloadOutline className="text-sm" />
                <span>Export Report</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Analytics Summary */}
      <div className="p-4 rounded-2xl bg-gradient-to-br from-emerald-500/10 via-teal-500/5 to-transparent border border-emerald-500/15 flex items-center gap-3">
        <IoSparklesOutline className="text-emerald-500 text-lg flex-shrink-0 animate-pulse" />
        <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-normal">
          <strong>AI Prediction:</strong> Continuing current shopping adjustments indicates a projected <strong className="text-emerald-500">waste score reduction of 82%</strong> over the next 4 months. Recommended recipe compliance rate is at an all-time high: <strong>94%</strong>.
        </p>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Chart 1: Waste trends */}
        <div className="glassmorphism-card rounded-3xl p-5 border border-zinc-200/50 dark:border-zinc-800/40 shadow-sm text-left space-y-4">
          <div>
            <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest block">Waste Reduction Trend</span>
            <span className="text-base font-extrabold text-zinc-950 dark:text-white mt-1 block">Monthly Food Waste Volume (kg)</span>
          </div>
          <div className="h-64 text-xs font-medium">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={wasteTrendData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E4E4E720" />
                <XAxis dataKey="name" stroke="#A1A1AA" />
                <YAxis stroke="#A1A1AA" />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(24, 24, 27, 0.95)', border: 'none', borderRadius: '12px', color: 'white' }}
                  itemStyle={{ color: '#10B981' }}
                />
                <Line type="monotone" dataKey="wasteKg" stroke="#10B981" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} name="Actual Waste" />
                <Line type="monotone" dataKey="targetKg" stroke="#F97316" strokeDasharray="5 5" strokeWidth={2} dot={false} name="Eco Goal" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Category Breakdown */}
        <div className="glassmorphism-card rounded-3xl p-5 border border-zinc-200/50 dark:border-zinc-800/40 shadow-sm text-left space-y-4">
          <div>
            <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest block">Resource Loss Categories</span>
            <span className="text-base font-extrabold text-zinc-950 dark:text-white mt-1 block">Waste Type Distribution (%)</span>
          </div>
          <div className="h-64 flex items-center justify-between text-xs font-medium">
            <ResponsiveContainer width="50%" height="100%">
              <PieChart>
                <Pie
                  data={categoryPieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryPieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(24, 24, 27, 0.95)', border: 'none', borderRadius: '12px', color: 'white' }}
                />
              </PieChart>
            </ResponsiveContainer>
            
            {/* Custom Legends list */}
            <div className="w-1/2 space-y-2 text-xs">
              {categoryPieData.map((item, idx) => (
                <div key={idx} className="flex items-center space-x-2">
                  <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }}></span>
                  <span className="font-semibold text-zinc-700 dark:text-zinc-300 flex-1 truncate">{item.name}</span>
                  <span className="font-bold text-zinc-950 dark:text-white">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Chart 3: Monthly Savings */}
        <div className="glassmorphism-card rounded-3xl p-5 border border-zinc-200/50 dark:border-zinc-800/40 shadow-sm text-left space-y-4">
          <div>
            <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest block">Fintech Wallet Savings</span>
            <span className="text-base font-extrabold text-zinc-950 dark:text-white mt-1 block">Monthly Financial Value Saved ($)</span>
          </div>
          <div className="h-64 text-xs font-medium">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={savingsBarData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E4E4E720" />
                <XAxis dataKey="name" stroke="#A1A1AA" />
                <YAxis stroke="#A1A1AA" />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(24, 24, 27, 0.95)', border: 'none', borderRadius: '12px', color: 'white' }}
                  itemStyle={{ color: '#14B8A6' }}
                />
                <Bar dataKey="savings" fill="#14B8A6" radius={[4, 4, 0, 0]} name="Saved Balance" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 4: Carbon Emission */}
        <div className="glassmorphism-card rounded-3xl p-5 border border-zinc-200/50 dark:border-zinc-800/40 shadow-sm text-left space-y-4">
          <div>
            <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest block">Greenhouse Gas Offset</span>
            <span className="text-base font-extrabold text-zinc-950 dark:text-white mt-1 block">Cumulative CO2 Avoided (kg)</span>
          </div>
          <div className="h-64 text-xs font-medium">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={carbonAreaData}>
                <defs>
                  <linearGradient id="colorCo2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E4E4E720" />
                <XAxis dataKey="name" stroke="#A1A1AA" />
                <YAxis stroke="#A1A1AA" />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(24, 24, 27, 0.95)', border: 'none', borderRadius: '12px', color: 'white' }}
                  itemStyle={{ color: '#10B981' }}
                />
                <Area type="monotone" dataKey="co2" stroke="#10B981" fillOpacity={1} fill="url(#colorCo2)" strokeWidth={2.5} name="CO2 Saved" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 5: AI Future Predictions (Col-span 2) */}
        <div className="glassmorphism-card rounded-3xl p-5 border border-zinc-200/50 dark:border-zinc-800/40 shadow-sm text-left space-y-4 lg:col-span-2">
          <div className="flex justify-between items-center flex-wrap gap-2">
            <div>
              <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest block">Deep Predictive Modeling</span>
              <span className="text-base font-extrabold text-zinc-950 dark:text-white mt-1 block">Expected Food Waste Timeline Projection (kg/mo)</span>
            </div>
            <span className="text-[10px] font-bold text-teal-400 bg-teal-500/10 rounded-full px-2.5 py-1 flex items-center gap-1">
              <IoSparklesOutline /> Recurrent LSTM Prediction Model Active
            </span>
          </div>

          <div className="h-64 text-xs font-medium">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={wastePredictionData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E4E4E720" />
                <XAxis dataKey="name" stroke="#A1A1AA" />
                <YAxis stroke="#A1A1AA" />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(24, 24, 27, 0.95)', border: 'none', borderRadius: '12px', color: 'white' }}
                />
                <Line type="monotone" dataKey="actual" stroke="#10B981" strokeWidth={3} dot={{ r: 4 }} name="Historical Data" />
                <Line type="monotone" dataKey="predicted" stroke="#F97316" strokeDasharray="4 4" strokeWidth={2.5} dot={{ r: 3 }} name="AI Projected Waste Pathway" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AIAnalytics;
