import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Provider, useSelector } from 'react-redux';
import store from './redux/store';

// Layouts
import AppLayout from './layouts/AppLayout';

// Pages
import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import Dashboard from './pages/Dashboard';
import FoodScanner from './pages/FoodScanner';
import Inventory from './pages/Inventory';
import DonationModule from './pages/DonationModule';
import MapIntegration from './pages/MapIntegration';
import AIAnalytics from './pages/AIAnalytics';
import RecipeRecommendations from './pages/RecipeRecommendations';
import Leaderboard from './pages/Leaderboard';
import Settings from './pages/Settings';
import AdminDashboard from './pages/AdminDashboard';

// Custom Protected Route Wrapper
const ProtectedRoute = ({ children, requireAdmin = false }) => {
  const { user } = useSelector((state) => state.auth);

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  if (requireAdmin && user.role !== 'admin') {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

// Root wrapper to initialize document themes on mount
const ThemeInitializer = ({ children }) => {
  const mode = useSelector((state) => state.theme.mode);

  useEffect(() => {
    if (mode === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [mode]);

  return children;
};

function App() {
  return (
    <Provider store={store}>
      <ThemeInitializer>
        <BrowserRouter>
          <Routes>
            {/* Public Entry Landing Page */}
            <Route path="/" element={<LandingPage />} />
            
            {/* Public Login/Signup Page */}
            <Route path="/auth" element={<AuthPage />} />

            {/* Dashboard Layout (Requires authentication) */}
            <Route 
              path="/" 
              element={
                <ProtectedRoute>
                  <AppLayout />
                </ProtectedRoute>
              }
            >
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="scanner" element={<FoodScanner />} />
              <Route path="inventory" element={<Inventory />} />
              <Route path="donations" element={<DonationModule />} />
              <Route path="map" element={<MapIntegration />} />
              <Route path="analytics" element={<AIAnalytics />} />
              <Route path="recipes" element={<RecipeRecommendations />} />
              <Route path="leaderboard" element={<Leaderboard />} />
              <Route path="settings" element={<Settings />} />
              
              {/* Admin Panel (Requires Admin privilege) */}
              <Route 
                path="admin" 
                element={
                  <ProtectedRoute requireAdmin={true}>
                    <AdminDashboard />
                  </ProtectedRoute>
                } 
              />
            </Route>

            {/* Catch-all fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </ThemeInitializer>
    </Provider>
  );
}

export default App;
