import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { firebaseSignIn, firebaseRegister, firebaseGoogleSignIn, firebaseSignOut } from '../../firebase/firebase';

export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const response = await firebaseSignIn(email, password);
      return response.user;
    } catch (err) {
      return rejectWithValue(err.message || 'Failed to login');
    }
  }
);

export const registerUser = createAsyncThunk(
  'auth/registerUser',
  async ({ email, password, displayName }, { rejectWithValue }) => {
    try {
      const response = await firebaseRegister(email, password, displayName);
      return response.user;
    } catch (err) {
      return rejectWithValue(err.message || 'Failed to register');
    }
  }
);

export const signInWithGoogle = createAsyncThunk(
  'auth/signInWithGoogle',
  async (_, { rejectWithValue }) => {
    try {
      const response = await firebaseGoogleSignIn();
      return response.user;
    } catch (err) {
      return rejectWithValue(err.message || 'Failed to sign in with Google');
    }
  }
);

export const logoutUser = createAsyncThunk(
  'auth/logoutUser',
  async (_, { rejectWithValue }) => {
    try {
      await firebaseSignOut();
      return null;
    } catch (err) {
      return rejectWithValue(err.message || 'Failed to logout');
    }
  }
);

const initialMockStats = {
  points: 850,
  savedFoodKg: 48.2,
  carbonReducedKg: 106.1,
  moneySaved: 235.40,
  sustainabilityScore: 92,
  rank: 14,
  level: 4,
};

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: JSON.parse(localStorage.getItem('auth_user')) || {
      uid: 'mock-user-123',
      email: 'eco.champion@wasteless.org',
      displayName: 'Eco Champion',
      photoURL: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      role: 'user', // user or admin
      ...initialMockStats
    },
    loading: false,
    error: null,
  },
  reducers: {
    updateProfile: (state, action) => {
      state.user = { ...state.user, ...action.payload };
      localStorage.setItem('auth_user', JSON.stringify(state.user));
    },
    addPoints: (state, action) => {
      if (state.user) {
        state.user.points += action.payload;
        // recalculate level/rank based on points
        state.user.level = Math.floor(state.user.points / 250) + 1;
        localStorage.setItem('auth_user', JSON.stringify(state.user));
      }
    },
    updateSustainabilityMetrics: (state, action) => {
      if (state.user) {
        state.user.savedFoodKg += action.payload.foodKg || 0;
        state.user.carbonReducedKg += action.payload.carbonKg || 0;
        state.user.moneySaved += action.payload.moneySaved || 0;
        localStorage.setItem('auth_user', JSON.stringify(state.user));
      }
    }
  },
  extraReducers: (builder) => {
    builder
      // Login
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = {
          ...action.payload,
          role: action.payload.email === 'admin@wasteless.org' ? 'admin' : 'user',
          ...initialMockStats
        };
        localStorage.setItem('auth_user', JSON.stringify(state.user));
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Register
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = {
          ...action.payload,
          role: 'user',
          ...initialMockStats
        };
        localStorage.setItem('auth_user', JSON.stringify(state.user));
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Google Auth
      .addCase(signInWithGoogle.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(signInWithGoogle.fulfilled, (state, action) => {
        state.loading = false;
        state.user = {
          ...action.payload,
          role: 'user',
          ...initialMockStats
        };
        localStorage.setItem('auth_user', JSON.stringify(state.user));
      })
      .addCase(signInWithGoogle.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Logout
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
        localStorage.removeItem('auth_user');
      });
  }
});

export const { updateProfile, addPoints, updateSustainabilityMetrics } = authSlice.actions;
export default authSlice.reducer;
