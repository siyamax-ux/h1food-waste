import { createSlice } from '@reduxjs/toolkit';

const initialDonations = [
  {
    id: 'd1',
    foodName: 'Catering Buffet Sandwiches',
    category: 'Bakery',
    quantity: 15,
    unit: 'pcs',
    expiryDate: new Date(Date.now() + 86400000).toISOString().split('T')[0], // tomorrow
    status: 'Matched', // Pending, Matched, Picked Up, Delivered
    ngoName: 'Second Harvest Food Bank',
    address: '428 Elm St, Downtown',
    pickupTime: 'Today, 6:00 PM',
    postedTime: '2 hours ago'
  },
  {
    id: 'd2',
    foodName: 'Fresh Tomato Crate',
    category: 'Vegetables',
    quantity: 10,
    unit: 'kg',
    expiryDate: new Date(Date.now() + 345600000).toISOString().split('T')[0], // 4 days
    status: 'Delivered',
    ngoName: 'Eco-Share Shelter',
    address: '915 Pine Rd, Westside',
    pickupTime: 'Yesterday, 3:30 PM',
    postedTime: 'Yesterday'
  },
  {
    id: 'd3',
    foodName: 'Assorted Dairy Items',
    category: 'Dairy',
    quantity: 4,
    unit: 'kg',
    expiryDate: new Date(Date.now() + 172800000).toISOString().split('T')[0], // 2 days
    status: 'Pending',
    ngoName: null,
    address: '124 Maple Ave',
    pickupTime: 'Pending NGO confirmation',
    postedTime: '30 mins ago'
  }
];

const initialNgos = [
  { id: 'ngo1', name: 'Second Harvest Food Bank', distance: '1.2 km', address: '428 Elm St, Downtown', lat: 37.7749, lng: -122.4194, phone: '+1 555-0199', acceptedCategories: ['Vegetables', 'Fruits', 'Dairy', 'Bakery'] },
  { id: 'ngo2', name: 'Eco-Share Shelter', distance: '3.5 km', address: '915 Pine Rd, Westside', lat: 37.7694, lng: -122.4862, phone: '+1 555-0144', acceptedCategories: ['Meat & Poultry', 'Dairy', 'Seafood'] },
  { id: 'ngo3', name: 'City Green Feed', distance: '2.1 km', address: '88 Oak Lane, North End', lat: 37.8044, lng: -122.4224, phone: '+1 555-0177', acceptedCategories: ['Bakery', 'Vegetables', 'Fruits'] },
  { id: 'ngo4', name: 'Daily Bread Mission', distance: '4.8 km', address: '303 Spruce Dr, South Hill', lat: 37.7554, lng: -122.4484, phone: '+1 555-0211', acceptedCategories: ['All Categories'] }
];

const donationsSlice = createSlice({
  name: 'donations',
  initialState: {
    donations: JSON.parse(localStorage.getItem('food_donations')) || initialDonations,
    ngos: initialNgos,
    loading: false,
    error: null
  },
  reducers: {
    createDonation: (state, action) => {
      const matchedNgo = state.ngos.find(ngo => 
        ngo.acceptedCategories.includes(action.payload.category) || 
        ngo.acceptedCategories.includes('All Categories')
      );
      
      const newDonation = {
        ...action.payload,
        id: 'd' + Math.random().toString(36).substring(2, 9),
        status: matchedNgo ? 'Matched' : 'Pending',
        ngoName: matchedNgo ? matchedNgo.name : null,
        address: action.payload.address || 'User Registered Address',
        pickupTime: matchedNgo ? 'Scheduled within 4 hours' : 'Awaiting NGO pickup',
        postedTime: 'Just now'
      };
      state.donations.unshift(newDonation);
      localStorage.setItem('food_donations', JSON.stringify(state.donations));
    },
    updateDonationStatus: (state, action) => {
      const { id, status } = action.payload;
      const index = state.donations.findIndex(d => d.id === id);
      if (index !== -1) {
        state.donations[index].status = status;
        localStorage.setItem('food_donations', JSON.stringify(state.donations));
      }
    },
    cancelDonation: (state, action) => {
      state.donations = state.donations.filter(d => d.id !== action.payload);
      localStorage.setItem('food_donations', JSON.stringify(state.donations));
    }
  }
});

export const { createDonation, updateDonationStatus, cancelDonation } = donationsSlice.actions;
export default donationsSlice.reducer;
