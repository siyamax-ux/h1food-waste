import { createSlice } from '@reduxjs/toolkit';

// Helper to generate expiry warning dates relative to current date
const getDateOffset = (days) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().split('T')[0];
};

const initialInventory = [
  { id: '1', name: 'Organic Spinach', category: 'Vegetables', quantity: 250, unit: 'g', expiryDate: getDateOffset(1), status: 'expired-near', addedDate: getDateOffset(-4) },
  { id: '2', name: 'Whole Milk 1L', category: 'Dairy', quantity: 1, unit: 'unit', expiryDate: getDateOffset(2), status: 'expired-near', addedDate: getDateOffset(-3) },
  { id: '3', name: 'Chicken Breast', category: 'Meat & Poultry', quantity: 500, unit: 'g', expiryDate: getDateOffset(4), status: 'good', addedDate: getDateOffset(-1) },
  { id: '4', name: 'Gala Apples', category: 'Fruits', quantity: 6, unit: 'pcs', expiryDate: getDateOffset(9), status: 'good', addedDate: getDateOffset(-2) },
  { id: '5', name: 'Greek Yogurt 500g', category: 'Dairy', quantity: 1, unit: 'unit', expiryDate: getDateOffset(-1), status: 'expired', addedDate: getDateOffset(-7) },
  { id: '6', name: 'Sourdough Bread', category: 'Bakery', quantity: 1, unit: 'unit', expiryDate: getDateOffset(3), status: 'expired-near', addedDate: getDateOffset(-2) },
  { id: '7', name: 'Fresh Salmon Fillet', category: 'Seafood', quantity: 300, unit: 'g', expiryDate: getDateOffset(1), status: 'expired-near', addedDate: getDateOffset(-1) }
];

const getStatusForExpiry = (expiryDate) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const exp = new Date(expiryDate);
  exp.setHours(0, 0, 0, 0);

  const diffTime = exp.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays < 0) return 'expired';
  if (diffDays <= 3) return 'expired-near';
  return 'good';
};

const inventorySlice = createSlice({
  name: 'inventory',
  initialState: {
    items: JSON.parse(localStorage.getItem('inventory_items')) || initialInventory,
    loading: false,
    error: null,
  },
  reducers: {
    addItem: (state, action) => {
      const newItem = {
        ...action.payload,
        id: Math.random().toString(36).substring(2, 9),
        addedDate: new Date().toISOString().split('T')[0],
        status: getStatusForExpiry(action.payload.expiryDate)
      };
      state.items.unshift(newItem);
      localStorage.setItem('inventory_items', JSON.stringify(state.items));
    },
    editItem: (state, action) => {
      const index = state.items.findIndex(item => item.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = {
          ...state.items[index],
          ...action.payload,
          status: getStatusForExpiry(action.payload.expiryDate)
        };
        localStorage.setItem('inventory_items', JSON.stringify(state.items));
      }
    },
    deleteItem: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload);
      localStorage.setItem('inventory_items', JSON.stringify(state.items));
    },
    refreshExpiryStatuses: (state) => {
      state.items = state.items.map(item => ({
        ...item,
        status: getStatusForExpiry(item.expiryDate)
      }));
      localStorage.setItem('inventory_items', JSON.stringify(state.items));
    }
  }
});

export const { addItem, editItem, deleteItem, refreshExpiryStatuses } = inventorySlice.actions;
export default inventorySlice.reducer;
