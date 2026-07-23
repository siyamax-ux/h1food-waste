import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem, editItem, deleteItem, refreshExpiryStatuses } from '../redux/slices/inventorySlice';
import { addNotification } from '../redux/slices/notificationsSlice';
import { updateSustainabilityMetrics, addPoints } from '../redux/slices/authSlice';
import Modal from '../components/Modal';
import { 
  IoAddOutline, 
  IoSearchOutline, 
  IoFilterOutline, 
  IoTrashOutline, 
  IoCreateOutline,
  IoCheckmarkCircleOutline,
  IoAlertCircleOutline,
  IoSparklesOutline
} from 'react-icons/io5';

const Inventory = () => {
  const dispatch = useDispatch();
  const { items } = useSelector((state) => state.inventory);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');

  // Modal control
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('add'); // add, edit
  const [activeItemId, setActiveItemId] = useState(null);

  // Form fields
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Vegetables');
  const [quantity, setQuantity] = useState(1);
  const [unit, setUnit] = useState('pcs');
  const [expiryDate, setExpiryDate] = useState('');

  // Categories list
  const categories = ['Vegetables', 'Fruits', 'Dairy', 'Meat & Poultry', 'Seafood', 'Bakery', 'Pantry Grains', 'Beverages'];

  // Refresh expiration status classes on mount
  useEffect(() => {
    dispatch(refreshExpiryStatuses());
  }, [dispatch]);

  // Form Reset
  const resetForm = () => {
    setName('');
    setCategory('Vegetables');
    setQuantity(1);
    setUnit('pcs');
    setExpiryDate('');
    setActiveItemId(null);
  };

  const handleOpenAddModal = () => {
    resetForm();
    setModalMode('add');
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (item) => {
    setModalMode('edit');
    setActiveItemId(item.id);
    setName(item.name);
    setCategory(item.category);
    setQuantity(item.quantity);
    setUnit(item.unit);
    setExpiryDate(item.expiryDate);
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !expiryDate) {
      alert('Please fill out all fields.');
      return;
    }

    const payload = { name, category, quantity: Number(quantity), unit, expiryDate };

    if (modalMode === 'add') {
      dispatch(addItem(payload));
      dispatch(addNotification({
        title: 'New Pantry Item Added',
        message: `${name} has been added to your smart inventory tracking list.`,
        type: 'system',
        urgency: 'low'
      }));
    } else {
      dispatch(editItem({ id: activeItemId, ...payload }));
    }

    setIsModalOpen(false);
    resetForm();
  };

  const handleDelete = (id, itemName) => {
    if (window.confirm(`Are you sure you want to remove ${itemName}?`)) {
      dispatch(deleteItem(id));
      dispatch(addNotification({
        title: 'Pantry Item Removed',
        message: `${itemName} was deleted from your pantry tracking list.`,
        type: 'system',
        urgency: 'low'
      }));
    }
  };

  // Consume / Save item action
  const handleConsume = (item) => {
    // Earn reward points and trigger saving statistics updates in Redux
    const savingsRatio = item.unit === 'kg' ? 5.5 : item.unit === 'g' ? 0.0055 : 3.0; // Approx dollars saved
    const foodWeightKg = item.unit === 'kg' ? item.quantity : item.unit === 'g' ? item.quantity / 1000 : 0.3 * item.quantity;
    
    dispatch(addPoints(25)); // +25 points
    dispatch(updateSustainabilityMetrics({
      foodKg: foodWeightKg,
      carbonKg: foodWeightKg * 2.5, // 2.5kg CO2 offset per kg food
      moneySaved: foodWeightKg * savingsRatio
    }));

    dispatch(addNotification({
      title: 'Ingredient Rescued! 🎉',
      message: `You fully consumed ${item.name} before expiry! Earned +25 Green points.`,
      type: 'achievement',
      urgency: 'low'
    }));

    dispatch(deleteItem(item.id));
    alert(`Bravo! You rescued ${item.name}! +25 Points added.`);
  };

  // Calculate stats
  const totalCount = items.length;
  const expiringSoonCount = items.filter(i => i.status === 'expired-near').length;
  const expiredCount = items.filter(i => i.status === 'expired').length;
  const healthyCount = items.filter(i => i.status === 'good').length;

  // Filter & search implementation
  const filteredItems = items.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesStatus = selectedStatus === 'All' || 
      (selectedStatus === 'expired' && item.status === 'expired') ||
      (selectedStatus === 'expired-near' && item.status === 'expired-near') ||
      (selectedStatus === 'good' && item.status === 'good');
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const getRemainingDaysText = (expiryDate) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const exp = new Date(expiryDate);
    exp.setHours(0, 0, 0, 0);
    
    const diffTime = exp.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return `${Math.abs(diffDays)} days expired`;
    if (diffDays === 0) return 'Expires today';
    if (diffDays === 1) return 'Expires tomorrow';
    return `${diffDays} days remaining`;
  };

  return (
    <div className="space-y-8 text-left">
      {/* Header Panel */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="space-y-1">
          <h2 className="text-2xl md:text-3xl font-extrabold text-zinc-950 dark:text-white flex items-center gap-2">
            Smart Inventory
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Keep track of food ingredients, log expiration dates, and get notifications on ingredients that are about to expire.
          </p>
        </div>
        <button
          onClick={handleOpenAddModal}
          className="bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold px-5 py-3 rounded-xl shadow-lg shadow-emerald-500/20 text-sm flex items-center gap-2 transition-all duration-300 transform hover:-translate-y-0.5"
        >
          <IoAddOutline className="text-lg" /> Add Food Item
        </button>
      </div>

      {/* Metrics Banner */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="glassmorphism-card rounded-2xl p-5 text-left">
          <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest block">Total Pantry Items</span>
          <span className="text-2xl font-extrabold text-zinc-900 dark:text-white block mt-1">{totalCount}</span>
        </div>
        <div className="glassmorphism-card rounded-2xl p-5 border-emerald-500/10 text-left">
          <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest block">Fresh / Good</span>
          <span className="text-2xl font-extrabold text-emerald-500 block mt-1">{healthyCount}</span>
        </div>
        <div className="glassmorphism-card rounded-2xl p-5 border-amber-500/10 text-left">
          <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest block">Expiring (≤ 3 Days)</span>
          <span className="text-2xl font-extrabold text-amber-500 block mt-1">{expiringSoonCount}</span>
        </div>
        <div className="glassmorphism-card rounded-2xl p-5 border-red-500/10 text-left">
          <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest block">Overdue Expired</span>
          <span className="text-2xl font-extrabold text-red-500 block mt-1">{expiredCount}</span>
        </div>
      </div>

      {/* Filters & Search Controls */}
      <div className="glassmorphism rounded-2xl border border-zinc-200/50 dark:border-zinc-800/40 p-4 md:p-5 flex flex-col md:flex-row gap-4 items-center justify-between shadow-sm">
        {/* Search */}
        <div className="flex items-center space-x-2 bg-zinc-100 dark:bg-zinc-800/40 border border-zinc-200/30 dark:border-zinc-700/30 rounded-xl px-3 py-2 w-full md:w-80 focus-within:border-emerald-500 focus-within:ring-2 focus-within:ring-emerald-500/10 transition-all duration-300">
          <IoSearchOutline className="text-zinc-400 text-lg" />
          <input 
            type="text" 
            placeholder="Search pantry items..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-transparent border-none outline-none text-xs text-zinc-700 dark:text-zinc-200 placeholder-zinc-400 w-full"
          />
        </div>

        {/* Option Selects */}
        <div className="flex flex-wrap gap-3 w-full md:w-auto items-center">
          <div className="flex items-center space-x-2 w-full sm:w-auto">
            <IoFilterOutline className="text-zinc-400 text-sm hidden sm:block" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-zinc-100 dark:bg-zinc-800/50 border border-zinc-200/30 dark:border-zinc-700/30 rounded-xl px-3 py-2 text-xs text-zinc-600 dark:text-zinc-300 outline-none w-full sm:w-40 focus:border-emerald-500 transition-colors"
            >
              <option value="All">All Categories</option>
              {categories.map((c, i) => (
                <option key={i} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="bg-zinc-100 dark:bg-zinc-800/50 border border-zinc-200/30 dark:border-zinc-700/30 rounded-xl px-3 py-2 text-xs text-zinc-600 dark:text-zinc-300 outline-none w-full sm:w-40 focus:border-emerald-500 transition-colors"
          >
            <option value="All">All Urgencies</option>
            <option value="good">Fresh / Good</option>
            <option value="expired-near">Near Expiry (≤3d)</option>
            <option value="expired">Expired</option>
          </select>
        </div>
      </div>

      {/* Expiry alerts warnings banners */}
      {expiringSoonCount > 0 && (
        <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-700 dark:text-amber-400 text-xs flex items-center gap-3">
          <IoAlertCircleOutline className="text-xl flex-shrink-0" />
          <div className="flex-1">
            <span className="font-bold">Urgent Attention Needed:</span> You have <span className="font-extrabold">{expiringSoonCount} items</span> expiring within 3 days. Use the <strong className="cursor-pointer hover:underline text-emerald-500" onClick={() => navigate('/recipes')}>AI Recipes</strong> feature to match ingredients and generate dish ideas.
          </div>
        </div>
      )}

      {/* Inventory table */}
      <div className="glassmorphism rounded-3xl border border-zinc-200/50 dark:border-zinc-800/40 shadow-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-zinc-200/20 dark:divide-zinc-800/30">
            <thead className="bg-zinc-100/50 dark:bg-zinc-900/40">
              <tr>
                <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">Item Name</th>
                <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">Category</th>
                <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">Quantity</th>
                <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">Expiration Date</th>
                <th scope="col" className="px-6 py-4 scope-col text-left text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">Urgency Status</th>
                <th scope="col" className="px-6 py-4 text-right text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-transparent divide-y divide-zinc-200/10 dark:divide-zinc-800/25">
              {filteredItems.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-6 py-12 text-center text-sm text-zinc-500 dark:text-zinc-400">
                    No matching items in your inventory.
                  </td>
                </tr>
              ) : (
                filteredItems.map((item) => (
                  <tr key={item.id} className="hover:bg-zinc-50/20 dark:hover:bg-zinc-900/10 transition-colors">
                    
                    {/* Name */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-3">
                        <div className="bg-emerald-500/10 text-emerald-500 p-2 rounded-lg text-sm">
                          <IoSparklesOutline />
                        </div>
                        <span className="text-sm font-bold text-zinc-900 dark:text-white truncate max-w-[200px]">
                          {item.name}
                        </span>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex rounded-full bg-zinc-100 dark:bg-zinc-800/80 px-2.5 py-0.5 text-xs font-medium text-zinc-600 dark:text-zinc-400 border border-zinc-200/10">
                        {item.category}
                      </span>
                    </td>

                    {/* Quantity */}
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-zinc-700 dark:text-zinc-300 font-medium">
                      {item.quantity} {item.unit}
                    </td>

                    {/* Expiry Date & Countdown */}
                    <td className="px-6 py-4 whitespace-nowrap text-xs text-zinc-600 dark:text-zinc-400">
                      <div>{item.expiryDate}</div>
                      <div className="text-[10px] text-zinc-400 font-semibold mt-0.5">{getRemainingDaysText(item.expiryDate)}</div>
                    </td>

                    {/* Urgency Badge */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                        item.status === 'expired' 
                          ? 'bg-red-500/10 text-red-500 border border-red-500/20' 
                          : item.status === 'expired-near'
                          ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20'
                          : 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20'
                      }`}>
                        {item.status === 'expired' ? 'Expired' : item.status === 'expired-near' ? 'Near Expiry' : 'Fresh'}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-1.5">
                      <button
                        onClick={() => handleConsume(item)}
                        className="bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 hover:bg-emerald-500 hover:text-white px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all"
                        title="Mark item as consumed"
                      >
                        Rescued
                      </button>
                      <button
                        onClick={() => handleOpenEditModal(item)}
                        className="p-1.5 rounded-lg text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-600 dark:hover:text-zinc-200 transition-colors inline-block"
                        title="Edit details"
                      >
                        <IoCreateOutline className="text-base" />
                      </button>
                      <button
                        onClick={() => handleDelete(item.id, item.name)}
                        className="p-1.5 rounded-lg text-zinc-400 hover:bg-red-50 dark:hover:bg-red-950/20 hover:text-red-600 transition-colors inline-block"
                        title="Delete item"
                      >
                        <IoTrashOutline className="text-base" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit / Add Modal Popup */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={modalMode === 'add' ? 'Add Food Item' : 'Edit Pantry Item'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider pl-0.5">Food Name</label>
            <input
              type="text"
              placeholder="e.g. Greek Yogurt, Organic Strawberries"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-zinc-100 dark:bg-zinc-800/40 border border-zinc-200/30 dark:border-zinc-700/30 rounded-xl px-3 py-2.5 text-sm text-zinc-700 dark:text-zinc-200 placeholder-zinc-400 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/20"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Category */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider pl-0.5">Category</label>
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
                <label className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider pl-0.5">Qty</label>
                <input
                  type="number"
                  min="0.1"
                  step="any"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className="w-full bg-zinc-100 dark:bg-zinc-800/40 border border-zinc-200/30 dark:border-zinc-700/30 rounded-xl px-3 py-2.5 text-sm text-zinc-700 dark:text-zinc-200 outline-none focus:border-emerald-500"
                  required
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider pl-0.5">Unit</label>
                <select
                  value={unit}
                  onChange={(e) => setUnit(e.target.value)}
                  className="w-full bg-zinc-100 dark:bg-zinc-800/40 border border-zinc-200/30 dark:border-zinc-700/30 rounded-xl px-2 py-2.5 text-sm text-zinc-600 dark:text-zinc-300 outline-none focus:border-emerald-500"
                >
                  <option value="pcs">pcs</option>
                  <option value="g">g</option>
                  <option value="kg">kg</option>
                  <option value="unit">unit</option>
                  <option value="oz">oz</option>
                </select>
              </div>
            </div>
          </div>

          {/* Expiry Date */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider pl-0.5">Expiration Date</label>
            <input
              type="date"
              value={expiryDate}
              onChange={(e) => setExpiryDate(e.target.value)}
              className="w-full bg-zinc-100 dark:bg-zinc-800/40 border border-zinc-200/30 dark:border-zinc-700/30 rounded-xl px-3 py-2.5 text-sm text-zinc-700 dark:text-zinc-200 outline-none focus:border-emerald-500"
              required
            />
          </div>

          {/* Buttons */}
          <div className="pt-4 flex gap-3">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="flex-1 bg-zinc-100 dark:bg-zinc-800/60 hover:bg-zinc-200 dark:hover:bg-zinc-700/80 text-zinc-700 dark:text-zinc-200 font-bold py-3 rounded-xl text-xs transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold py-3 rounded-xl text-xs shadow-lg shadow-emerald-500/20 transition-all duration-300"
            >
              {modalMode === 'add' ? 'Add Item' : 'Save Changes'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Inventory;
