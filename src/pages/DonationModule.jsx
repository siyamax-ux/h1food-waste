import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { createDonation, updateDonationStatus, cancelDonation } from '../redux/slices/donationsSlice';
import { addNotification } from '../redux/slices/notificationsSlice';
import { 
  IoHeartOutline, 
  IoAddOutline, 
  IoLocationOutline, 
  IoCallOutline, 
  IoShieldCheckmarkOutline, 
  IoTimeOutline,
  IoAlertCircleOutline
} from 'react-icons/io5';

const DonationModule = () => {
  const dispatch = useDispatch();
  const { donations, ngos } = useSelector((state) => state.donations);

  const [activeTab, setActiveTab] = useState('track'); // post, track, ngos, requests
  const [selectedDonationId, setSelectedDonationId] = useState(donations[0]?.id || null);

  // Form Fields
  const [foodName, setFoodName] = useState('');
  const [category, setCategory] = useState('Vegetables');
  const [quantity, setQuantity] = useState(1);
  const [unit, setUnit] = useState('pcs');
  const [expiryDate, setExpiryDate] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');

  const categories = ['Vegetables', 'Fruits', 'Dairy', 'Bakery', 'Meat & Poultry', 'Seafood', 'Pantry Grains'];

  const handleSubmitDonation = (e) => {
    e.preventDefault();
    if (!foodName || !expiryDate || !address) {
      alert('Please fill out all required fields.');
      return;
    }

    const payload = {
      foodName,
      category,
      quantity: Number(quantity),
      unit,
      expiryDate,
      address,
      notes
    };

    dispatch(createDonation(payload));
    dispatch(addNotification({
      title: 'Donation Posted Successfully! 🤝',
      message: `Surplus ${foodName} has been listed. Nearby NGOs have been notified.`,
      type: 'donation',
      urgency: 'medium'
    }));

    // Reset fields & redirect to track tab
    setFoodName('');
    setExpiryDate('');
    setAddress('');
    setNotes('');
    setActiveTab('track');
    
    // Select the newly added item as active
    setTimeout(() => {
      if (donations.length > 0) {
        setSelectedDonationId(donations[0].id);
      }
    }, 100);
    alert('Food donation posted! Automated NGO matching initiated.');
  };

  const selectedDonation = donations.find(d => d.id === selectedDonationId) || donations[0];

  const getStepIndex = (status) => {
    if (status === 'Pending') return 0;
    if (status === 'Matched') return 1;
    if (status === 'Picked Up') return 2;
    if (status === 'Delivered') return 3;
    return 0;
  };

  const steps = [
    { label: 'Listed', desc: 'Surplus food posted on board' },
    { label: 'NGO Matched', desc: 'Matched & confirmed by Charity' },
    { label: 'Out for Pickup', desc: 'Driver is en-route to location' },
    { label: 'Delivered', desc: 'Food safely received' }
  ];

  // Simulated NGO pickup triggers for demonstration
  const simulateStatusChange = (donationId, currentStatus) => {
    let nextStatus = 'Pending';
    if (currentStatus === 'Pending') nextStatus = 'Matched';
    else if (currentStatus === 'Matched') nextStatus = 'Picked Up';
    else if (currentStatus === 'Picked Up') nextStatus = 'Delivered';
    else return;

    dispatch(updateDonationStatus({ id: donationId, status: nextStatus }));
    dispatch(addNotification({
      title: 'Donation Status Updated',
      message: `Your donation "${selectedDonation?.foodName}" is now: ${nextStatus}.`,
      type: 'donation',
      urgency: 'medium'
    }));
  };

  const handleCancelDonation = (id, name) => {
    if(window.confirm(`Are you sure you want to retract donation for ${name}?`)) {
      dispatch(cancelDonation(id));
      setSelectedDonationId(donations[0]?.id || null);
    }
  };

  // Mock community requests
  const communityRequests = [
    { id: 'req1', org: 'Downtown Soup Kitchen', item: 'Fresh Produce / Veggies', quantity: '20 kg needed', urgency: 'high', distance: '1.5 km' },
    { id: 'req2', org: 'Hope Family Shelter', item: 'Sliced Bread / Buns', quantity: '30 loaves needed', urgency: 'high', distance: '2.8 km' },
    { id: 'req3', org: 'Westside Youth Center', item: 'Dairy / Milk cartons', quantity: '15 gallons needed', urgency: 'medium', distance: '4.2 km' }
  ];

  return (
    <div className="space-y-8 text-left">
      {/* Page Header */}
      <div className="space-y-1">
        <h2 className="text-2xl md:text-3xl font-extrabold text-zinc-950 dark:text-white flex items-center gap-2">
          <IoHeartOutline className="text-emerald-500" /> Food Rescue Donations
        </h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Share surplus grocery elements, catering leftovers, or commercial batches. Match instantly with food banks and community pantries.
        </p>
      </div>

      {/* Tabs Menu */}
      <div className="flex border-b border-zinc-200/50 dark:border-zinc-800/40 gap-4 text-xs font-bold uppercase tracking-wider">
        <button 
          onClick={() => setActiveTab('track')}
          className={`pb-3 border-b-2 px-1 transition-all ${activeTab === 'track' ? 'border-emerald-500 text-emerald-500' : 'border-transparent text-zinc-400 hover:text-zinc-600'}`}
        >
          Rescue Tracker
        </button>
        <button 
          onClick={() => setActiveTab('post')}
          className={`pb-3 border-b-2 px-1 transition-all ${activeTab === 'post' ? 'border-emerald-500 text-emerald-500' : 'border-transparent text-zinc-400 hover:text-zinc-600'}`}
        >
          Donate Surplus
        </button>
        <button 
          onClick={() => setActiveTab('ngos')}
          className={`pb-3 border-b-2 px-1 transition-all ${activeTab === 'ngos' ? 'border-emerald-500 text-emerald-500' : 'border-transparent text-zinc-400 hover:text-zinc-600'}`}
        >
          Partner Charities
        </button>
        <button 
          onClick={() => setActiveTab('requests')}
          className={`pb-3 border-b-2 px-1 transition-all ${activeTab === 'requests' ? 'border-emerald-500 text-emerald-500' : 'border-transparent text-zinc-400 hover:text-zinc-600'}`}
        >
          Community Requests
        </button>
      </div>

      {/* Tab Contents */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Track / Stepper tab */}
        {activeTab === 'track' && (
          <>
            {/* List panel (Col 4) */}
            <div className="lg:col-span-4 space-y-4">
              <h3 className="text-sm font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-widest">Active Listings</h3>
              
              {donations.length === 0 ? (
                <div className="p-6 rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-800 text-center text-xs text-zinc-400">
                  No active donations listed.
                </div>
              ) : (
                <div className="space-y-3">
                  {donations.map((d) => (
                    <div
                      key={d.id}
                      onClick={() => setSelectedDonationId(d.id)}
                      className={`p-4 rounded-2xl text-left border cursor-pointer transition-all duration-300 ${
                        selectedDonationId === d.id || (!selectedDonationId && donations[0]?.id === d.id)
                          ? 'glassmorphism border-emerald-500/30 shadow-md' 
                          : 'bg-white/40 dark:bg-zinc-900/20 border-zinc-200/20 dark:border-zinc-800/10 hover:bg-white/60'
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <h4 className="text-sm font-bold text-zinc-900 dark:text-white truncate pr-2">{d.foodName}</h4>
                        <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                          d.status === 'Delivered' ? 'bg-emerald-500/10 text-emerald-500' : 
                          d.status === 'Pending' ? 'bg-amber-500/10 text-amber-500 animate-pulse' : 'bg-teal-500/10 text-teal-500'
                        }`}>
                          {d.status}
                        </span>
                      </div>
                      <p className="text-[11px] text-zinc-400 mt-1">Qty: {d.quantity} {d.unit} &bull; {d.postedTime}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Stepper tracking panel (Col 8) */}
            <div className="lg:col-span-8">
              {selectedDonation ? (
                <div className="glassmorphism rounded-3xl border border-zinc-200/50 dark:border-zinc-800/40 p-6 md:p-8 shadow-xl space-y-8">
                  {/* Item title */}
                  <div className="flex flex-wrap justify-between items-center pb-4 border-b border-zinc-200/50 dark:border-zinc-800/40 gap-4">
                    <div>
                      <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Rescue Mission Details</span>
                      <h3 className="text-xl font-extrabold text-zinc-950 dark:text-white mt-1">{selectedDonation.foodName}</h3>
                      <p className="text-xs text-zinc-400 mt-1">Quantity: {selectedDonation.quantity} {selectedDonation.unit} &bull; Category: {selectedDonation.category}</p>
                    </div>
                    
                    <div className="flex gap-2">
                      {selectedDonation.status !== 'Delivered' && (
                        <button
                          onClick={() => simulateStatusChange(selectedDonation.id, selectedDonation.status)}
                          className="bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 hover:bg-emerald-500 hover:text-white px-3 py-1.5 rounded-xl text-xs font-bold transition-all"
                        >
                          Simulate Next Step
                        </button>
                      )}
                      <button
                        onClick={() => handleCancelDonation(selectedDonation.id, selectedDonation.foodName)}
                        className="bg-red-500/10 text-red-500 border border-red-500/20 hover:bg-red-500 hover:text-white px-3 py-1.5 rounded-xl text-xs font-bold transition-all"
                      >
                        Retract
                      </button>
                    </div>
                  </div>

                  {/* Stepper Nodes */}
                  <div className="relative flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    {/* Line behind nodes */}
                    <div className="hidden md:block absolute left-4 right-4 h-0.5 bg-zinc-200 dark:bg-zinc-800 top-4 -z-10"></div>
                    <div className="hidden md:block absolute left-4 h-0.5 bg-emerald-500 top-4 -z-10 transition-all duration-500" 
                      style={{ width: `${(getStepIndex(selectedDonation.status) / 3) * 100}%` }}
                    />

                    {steps.map((step, idx) => {
                      const isActive = idx <= getStepIndex(selectedDonation.status);
                      const isCurrent = idx === getStepIndex(selectedDonation.status);
                      return (
                        <div key={idx} className="flex md:flex-col items-center md:text-center space-x-4 md:space-x-0 md:space-y-3 z-10 w-full">
                          {/* Circle Node */}
                          <div className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs border transition-all duration-300 ${
                            isCurrent ? 'bg-emerald-500 text-white border-emerald-500 ring-4 ring-emerald-500/25 glow-emerald scale-115' :
                            isActive ? 'bg-emerald-500/20 text-emerald-500 border-emerald-500' : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-400 border-zinc-200/50 dark:border-zinc-800/40'
                          }`}>
                            {idx + 1}
                          </div>
                          
                          {/* Label Details */}
                          <div className="text-left md:text-center">
                            <span className={`text-xs font-bold block ${isActive ? 'text-zinc-950 dark:text-white' : 'text-zinc-400'}`}>
                              {step.label}
                            </span>
                            <span className="text-[10px] text-zinc-400 block mt-0.5 max-w-[130px] leading-normal">{step.desc}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* NGO Matched Info Box */}
                  {selectedDonation.ngoName ? (
                    <div className="p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-950/40 border border-zinc-200/10 space-y-4">
                      <div className="flex items-center gap-2 text-xs font-bold text-emerald-500">
                        <IoShieldCheckmarkOutline className="text-base" /> SECURE NGO MATCH CONFIRMED
                      </div>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-semibold">
                        <div className="space-y-1">
                          <span className="text-[9px] text-zinc-400 block uppercase">Organization</span>
                          <span className="text-zinc-800 dark:text-zinc-200">{selectedDonation.ngoName}</span>
                        </div>
                        <div className="space-y-1">
                          <span className="text-[9px] text-zinc-400 block uppercase">Pickup Address</span>
                          <span className="text-zinc-800 dark:text-zinc-200 flex items-center gap-1">
                            <IoLocationOutline className="text-zinc-400 text-sm" /> {selectedDonation.address}
                          </span>
                        </div>
                        <div className="space-y-1">
                          <span className="text-[9px] text-zinc-400 block uppercase">Estimated Arrival</span>
                          <span className="text-zinc-800 dark:text-zinc-200 flex items-center gap-1">
                            <IoTimeOutline className="text-zinc-400 text-sm" /> {selectedDonation.pickupTime}
                          </span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400 text-xs flex items-center gap-2.5">
                      <IoAlertCircleOutline className="text-lg flex-shrink-0" />
                      <span>Matching index analysis active. Awaiting charity pickup queue slots...</span>
                    </div>
                  )}
                </div>
              ) : (
                <div className="glassmorphism rounded-3xl border border-zinc-200/50 dark:border-zinc-800/40 p-8 text-center text-sm text-zinc-400">
                  Select a listing on the left to review its live pickup route status.
                </div>
              )}
            </div>
          </>
        )}

        {/* Post a donation form */}
        {activeTab === 'post' && (
          <div className="lg:col-span-8 lg:col-start-3 glassmorphism rounded-3xl border border-zinc-200/50 dark:border-zinc-800/40 p-6 md:p-8 shadow-xl space-y-6">
            <h3 className="text-lg font-bold text-zinc-950 dark:text-white">List Excess Food</h3>
            <form onSubmit={handleSubmitDonation} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Food name */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider pl-0.5">Food / Ingredient Name *</label>
                  <input
                    type="text"
                    placeholder="e.g. Leftover Sandwiches, Apple Crate"
                    value={foodName}
                    onChange={(e) => setFoodName(e.target.value)}
                    className="w-full bg-zinc-100 dark:bg-zinc-800/40 border border-zinc-200/30 dark:border-zinc-700/30 rounded-xl px-3 py-2.5 text-sm text-zinc-700 dark:text-zinc-200 placeholder-zinc-400 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/20"
                    required
                  />
                </div>

                {/* Category */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider pl-0.5">Category *</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-zinc-100 dark:bg-zinc-800/40 border border-zinc-200/30 dark:border-zinc-700/30 rounded-xl px-3 py-2.5 text-sm text-zinc-600 dark:text-zinc-300 outline-none focus:border-emerald-500"
                  >
                    {categories.map((c, i) => (
                      <option key={i} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                {/* Quantity */}
                <div className="grid grid-cols-3 gap-2">
                  <div className="col-span-2 space-y-1">
                    <label className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider pl-0.5">Quantity *</label>
                    <input
                      type="number"
                      min="1"
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      className="w-full bg-zinc-100 dark:bg-zinc-800/40 border border-zinc-200/30 dark:border-zinc-700/30 rounded-xl px-3 py-2.5 text-sm text-zinc-700 dark:text-zinc-200 outline-none"
                      required
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider pl-0.5">Unit</label>
                    <select
                      value={unit}
                      onChange={(e) => setUnit(e.target.value)}
                      className="w-full bg-zinc-100 dark:bg-zinc-800/40 border border-zinc-200/30 dark:border-zinc-700/30 rounded-xl px-2 py-2.5 text-sm text-zinc-600 dark:text-zinc-300 outline-none"
                    >
                      <option value="pcs">pcs</option>
                      <option value="kg">kg</option>
                      <option value="unit">unit</option>
                    </select>
                  </div>
                </div>

                {/* Expiry */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider pl-0.5">Expiring Date *</label>
                  <input
                    type="date"
                    value={expiryDate}
                    onChange={(e) => setExpiryDate(e.target.value)}
                    className="w-full bg-zinc-100 dark:bg-zinc-800/40 border border-zinc-200/30 dark:border-zinc-700/30 rounded-xl px-3 py-2.5 text-sm text-zinc-700 dark:text-zinc-200 outline-none focus:border-emerald-500"
                    required
                  />
                </div>
              </div>

              {/* Address */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider pl-0.5">Pickup Location Address *</label>
                <input
                  type="text"
                  placeholder="e.g. 102 Green St, Apt 4B"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full bg-zinc-100 dark:bg-zinc-800/40 border border-zinc-200/30 dark:border-zinc-700/30 rounded-xl px-3 py-2.5 text-sm text-zinc-700 dark:text-zinc-200 placeholder-zinc-400 outline-none focus:border-emerald-500"
                  required
                />
              </div>

              {/* Notes */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider pl-0.5">Instructions / Diet details (optional)</label>
                <textarea
                  placeholder="e.g. Vegetarian, keep refrigerated. Boxed in separate portions."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full bg-zinc-100 dark:bg-zinc-800/40 border border-zinc-200/30 dark:border-zinc-700/30 rounded-xl px-3 py-2.5 text-sm text-zinc-700 dark:text-zinc-200 placeholder-zinc-400 outline-none focus:border-emerald-500 h-24 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold py-3.5 rounded-xl shadow-lg shadow-emerald-500/25 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <IoAddOutline className="text-lg" /> Post Food Donation Listing
              </button>
            </form>
          </div>
        )}

        {/* Partner list */}
        {activeTab === 'ngos' && (
          <div className="lg:col-span-8 lg:col-start-3 space-y-4">
            <h3 className="text-sm font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-widest">Active Rescue Partner Network</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {ngos.map((ngo) => (
                <div key={ngo.id} className="glassmorphism rounded-2xl border border-zinc-200/50 dark:border-zinc-800/40 p-5 space-y-3 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start">
                    <h4 className="text-sm font-bold text-zinc-950 dark:text-white">{ngo.name}</h4>
                    <span className="text-[10px] font-extrabold bg-emerald-500/10 text-emerald-500 rounded px-2 py-0.5">{ngo.distance}</span>
                  </div>
                  <div className="text-xs text-zinc-400 space-y-1">
                    <p className="flex items-center gap-1"><IoLocationOutline /> {ngo.address}</p>
                    <p className="flex items-center gap-1"><IoCallOutline /> {ngo.phone}</p>
                  </div>
                  <div className="border-t border-zinc-200/10 dark:border-zinc-800/30 pt-2.5">
                    <span className="text-[9px] font-bold text-zinc-400 block uppercase tracking-wider mb-1.5">Accepteing Categories</span>
                    <div className="flex flex-wrap gap-1.5">
                      {ngo.acceptedCategories.map((cat, i) => (
                        <span key={i} className="text-[9px] font-semibold bg-zinc-100 dark:bg-zinc-800/50 text-zinc-600 dark:text-zinc-400 border border-zinc-200/10 px-2 py-0.5 rounded">
                          {cat}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Help requests */}
        {activeTab === 'requests' && (
          <div className="lg:col-span-8 lg:col-start-3 space-y-4">
            <h3 className="text-sm font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-widest">Urgent Community Needs</h3>
            <div className="space-y-3">
              {communityRequests.map((req) => (
                <div key={req.id} className="glassmorphism rounded-2xl border border-zinc-200/50 dark:border-zinc-800/40 p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shadow-sm">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <span className="font-extrabold text-sm text-zinc-950 dark:text-white">{req.org}</span>
                      <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                        req.urgency === 'high' ? 'bg-red-500/10 text-red-500' : 'bg-amber-500/10 text-amber-500'
                      }`}>
                        {req.urgency} Priority
                      </span>
                    </div>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      Looking for: <strong className="text-zinc-700 dark:text-zinc-200">{req.item}</strong> &bull; Quantity: <strong>{req.quantity}</strong>
                    </p>
                  </div>

                  <div className="flex items-center gap-3 w-full sm:w-auto justify-between">
                    <span className="text-[10px] text-zinc-400 font-bold">{req.distance} away</span>
                    <button
                      onClick={() => alert(`Matching system matching items for ${req.org}`)}
                      className="bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold px-4 py-2 rounded-xl transition-all"
                    >
                      Fill Request
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default DonationModule;
