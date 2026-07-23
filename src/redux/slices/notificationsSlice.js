import { createSlice } from '@reduxjs/toolkit';

const initialNotifications = [
  {
    id: 'n1',
    title: 'Food Expiry Alert',
    message: 'Organic Spinach is expiring tomorrow. Check out recommended recipes to save it!',
    type: 'expiry', // expiry, donation, system, achievement
    urgency: 'high', // high, medium, low
    read: false,
    timestamp: '15 mins ago'
  },
  {
    id: 'n2',
    title: 'NGO Match Found!',
    message: 'Second Harvest Food Bank accepted your Catering Buffet Sandwiches donation.',
    type: 'donation',
    urgency: 'medium',
    read: false,
    timestamp: '2 hours ago'
  },
  {
    id: 'n3',
    title: 'Achievement Unlocked 🏆',
    message: 'Congratulations! You unlocked the "Zero Waste Hero" badge by saving 40kg of food.',
    type: 'achievement',
    urgency: 'low',
    read: true,
    timestamp: '1 day ago'
  },
  {
    id: 'n4',
    title: 'System Update',
    message: 'Dark mode has been enhanced for the AI scanner interface.',
    type: 'system',
    urgency: 'low',
    read: true,
    timestamp: '3 days ago'
  }
];

const notificationsSlice = createSlice({
  name: 'notifications',
  initialState: {
    items: JSON.parse(localStorage.getItem('user_notifications')) || initialNotifications,
    unreadCount: 0
  },
  reducers: {
    addNotification: (state, action) => {
      const newNotif = {
        ...action.payload,
        id: 'n' + Math.random().toString(36).substring(2, 9),
        read: false,
        timestamp: 'Just now'
      };
      state.items.unshift(newNotif);
      state.unreadCount = state.items.filter(n => !n.read).length;
      localStorage.setItem('user_notifications', JSON.stringify(state.items));
    },
    markAsRead: (state, action) => {
      const index = state.items.findIndex(n => n.id === action.payload);
      if (index !== -1) {
        state.items[index].read = true;
        state.unreadCount = state.items.filter(n => !n.read).length;
        localStorage.setItem('user_notifications', JSON.stringify(state.items));
      }
    },
    markAllAsRead: (state) => {
      state.items = state.items.map(n => ({ ...n, read: true }));
      state.unreadCount = 0;
      localStorage.setItem('user_notifications', JSON.stringify(state.items));
    },
    clearNotification: (state, action) => {
      state.items = state.items.filter(n => n.id !== action.payload);
      state.unreadCount = state.items.filter(n => !n.read).length;
      localStorage.setItem('user_notifications', JSON.stringify(state.items));
    }
  }
});

export const { addNotification, markAsRead, markAllAsRead, clearNotification } = notificationsSlice.actions;
export default notificationsSlice.reducer;
