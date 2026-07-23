import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { loginUser, registerUser, signInWithGoogle } from '../redux/slices/authSlice';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  IoMailOutline, 
  IoLockClosedOutline, 
  IoPersonOutline, 
  IoEyeOutline, 
  IoEyeOffOutline,
  IoLogoGoogle,
  IoLeafOutline,
  IoAlertCircleOutline,
  IoSparklesOutline
} from 'react-icons/io5';

const AuthPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, loading, error } = useSelector((state) => state.auth);

  const [mode, setMode] = useState('login'); // login, register, forgot
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [formError, setFormError] = useState('');

  // Password strength calculator
  const [passwordStrength, setPasswordStrength] = useState({ score: 0, label: 'Weak', color: 'bg-red-500' });

  // Calculate password strength
  useEffect(() => {
    if (!password) {
      setPasswordStrength({ score: 0, label: 'Weak', color: 'bg-zinc-300' });
      return;
    }

    let score = 0;
    if (password.length >= 6) score += 1;
    if (password.length >= 10) score += 1;
    if (/[A-Z]/.test(password)) score += 1;
    if (/[0-9]/.test(password)) score += 1;
    if (/[^A-Za-z0-9]/.test(password)) score += 1;

    let label = 'Weak';
    let color = 'bg-red-500';
    if (score >= 4) {
      label = 'Strong ✨';
      color = 'bg-emerald-500';
    } else if (score >= 2) {
      label = 'Moderate ⚠️';
      color = 'bg-amber-500';
    }

    setPasswordStrength({ score, label, color });
  }, [password]);

  // Navigate when logged in
  useEffect(() => {
    if (user) {
      navigate('/dashboard');
    }
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    if (!email) {
      setFormError('Please enter email address.');
      return;
    }

    if (mode === 'forgot') {
      // Simulate/Trigger forgot password
      alert(`A reset code has been sent to ${email} (Demonstration)`);
      setMode('login');
      return;
    }

    if (!password) {
      setFormError('Please enter password.');
      return;
    }

    if (mode === 'register') {
      if (!displayName) {
        setFormError('Please enter your full name.');
        return;
      }
      if (password.length < 6) {
        setFormError('Password must be at least 6 characters.');
        return;
      }
      dispatch(registerUser({ email, password, displayName }));
    } else {
      dispatch(loginUser({ email, password }));
    }
  };

  const handleGoogleSignIn = () => {
    dispatch(signInWithGoogle());
  };

  const getFormTitle = () => {
    if (mode === 'login') return 'Welcome Back';
    if (mode === 'register') return 'Join the Cause';
    return 'Reset Password';
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 flex flex-col justify-center items-center p-4 relative overflow-hidden">
      {/* Background radial soft light blobs */}
      <div className="absolute top-1/4 left-1/3 -translate-x-1/2 w-96 h-96 rounded-full bg-emerald-500/10 dark:bg-emerald-500/5 blur-[90px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/3 translate-x-1/2 w-96 h-96 rounded-full bg-teal-500/10 dark:bg-teal-500/5 blur-[90px] pointer-events-none" />

      {/* Main card */}
      <div className="w-full max-w-md glassmorphism border border-white/20 dark:border-zinc-800/40 rounded-3xl p-6 md:p-8 shadow-2xl relative">
        
        {/* Brand header */}
        <div className="flex flex-col items-center mb-8">
          <div className="bg-emerald-500 text-white rounded-2xl p-2.5 mb-2 glow-emerald">
            <IoLeafOutline className="text-2xl" />
          </div>
          <span className="font-bold text-lg text-zinc-900 dark:text-white">ZeroWaste.AI</span>
          <p className="text-xs text-zinc-400 font-semibold mt-1">Autonomous Food Waste Mitigation</p>
        </div>

        {/* Title */}
        <h2 className="text-2xl font-extrabold text-zinc-900 dark:text-white text-center mb-6">
          {getFormTitle()}
        </h2>

        {/* Error panel */}
        {(error || formError) && (
          <div className="mb-4 p-3.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 text-xs flex items-center gap-2">
            <IoAlertCircleOutline className="text-lg flex-shrink-0" />
            <span>{formError || error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <AnimatePresence mode="wait">
            {/* Display Name Input (Register mode only) */}
            {mode === 'register' && (
              <motion.div
                key="name-input"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-1"
              >
                <label className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider pl-1">Full Name</label>
                <div className="flex items-center space-x-2 bg-zinc-100 dark:bg-zinc-800/40 border border-zinc-200/30 dark:border-zinc-700/30 rounded-xl px-3 py-2.5 focus-within:border-emerald-500 focus-within:ring-2 focus-within:ring-emerald-500/10 transition-all duration-300">
                  <IoPersonOutline className="text-zinc-400 text-lg" />
                  <input
                    type="text"
                    placeholder="Enter your name"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    className="bg-transparent border-none outline-none text-sm text-zinc-700 dark:text-zinc-200 placeholder-zinc-400 w-full"
                  />
                </div>
              </motion.div>
            )}

            {/* Email input */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider pl-1">Email Address</label>
              <div className="flex items-center space-x-2 bg-zinc-100 dark:bg-zinc-800/40 border border-zinc-200/30 dark:border-zinc-700/30 rounded-xl px-3 py-2.5 focus-within:border-emerald-500 focus-within:ring-2 focus-within:ring-emerald-500/10 transition-all duration-300">
                <IoMailOutline className="text-zinc-400 text-lg" />
                <input
                  type="email"
                  placeholder="green.steward@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-transparent border-none outline-none text-sm text-zinc-700 dark:text-zinc-200 placeholder-zinc-400 w-full"
                />
              </div>
            </div>

            {/* Password input */}
            {mode !== 'forgot' && (
              <motion.div
                key="pass-input"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="space-y-1 animate-none"
              >
                <div className="flex justify-between items-center px-1">
                  <label className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">Password</label>
                  {mode === 'login' && (
                    <button
                      type="button"
                      onClick={() => setMode('forgot')}
                      className="text-xs text-emerald-500 hover:text-emerald-600 font-semibold"
                    >
                      Forgot password?
                    </button>
                  )}
                </div>
                <div className="flex items-center space-x-2 bg-zinc-100 dark:bg-zinc-800/40 border border-zinc-200/30 dark:border-zinc-700/30 rounded-xl px-3 py-2.5 focus-within:border-emerald-500 focus-within:ring-2 focus-within:ring-emerald-500/10 transition-all duration-300">
                  <IoLockClosedOutline className="text-zinc-400 text-lg" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter security key"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="bg-transparent border-none outline-none text-sm text-zinc-700 dark:text-zinc-200 placeholder-zinc-400 w-full"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 transition-colors"
                  >
                    {showPassword ? <IoEyeOffOutline /> : <IoEyeOutline />}
                  </button>
                </div>

                {/* Password Strength Widget (Register mode only) */}
                {mode === 'register' && password && (
                  <div className="mt-2 space-y-1 px-1">
                    <div className="flex justify-between items-center text-[10px]">
                      <span className="text-zinc-400 font-medium">Strength:</span>
                      <span className="font-bold text-zinc-600 dark:text-zinc-300">{passwordStrength.label}</span>
                    </div>
                    <div className="w-full h-1 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden flex gap-0.5">
                      <div className={`h-full rounded-full transition-all duration-300 ${passwordStrength.color}`} style={{ width: `${(passwordStrength.score / 5) * 100}%` }}></div>
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Form Action Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 rounded-xl shadow-lg shadow-emerald-500/25 transition-all duration-300 flex items-center justify-center space-x-2"
          >
            {loading ? (
              <span className="w-5 h-5 rounded-full border-2 border-t-white border-emerald-300 animate-spin"></span>
            ) : (
              <span>{mode === 'login' ? 'Sign In' : mode === 'register' ? 'Register Account' : 'Send Reset Link'}</span>
            )}
          </button>
        </form>

        {/* Separator / Google Signin */}
        {mode !== 'forgot' && (
          <div className="mt-6 space-y-4">
            <div className="relative flex py-2 items-center">
              <div className="flex-grow border-t border-zinc-200 dark:border-zinc-800/80"></div>
              <span className="flex-shrink mx-3 text-xs text-zinc-400 font-semibold uppercase">Or continue with</span>
              <div className="flex-grow border-t border-zinc-200 dark:border-zinc-800/80"></div>
            </div>

            <button
              type="button"
              onClick={handleGoogleSignIn}
              className="w-full flex items-center justify-center space-x-2.5 py-3 rounded-xl border border-zinc-200 dark:border-zinc-800 text-sm font-semibold text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800/60 hover:text-zinc-950 dark:hover:text-white transition-all duration-300"
            >
              <IoLogoGoogle className="text-lg text-red-500" />
              <span>Google Account</span>
            </button>
          </div>
        )}

        {/* Toggle Mode footer link */}
        <div className="mt-6 text-center text-xs">
          {mode === 'login' && (
            <p className="text-zinc-400">
              New to circular saving?{' '}
              <button
                onClick={() => setMode('register')}
                className="text-emerald-500 hover:text-emerald-600 font-semibold"
              >
                Create an account
              </button>
            </p>
          )}
          {mode === 'register' && (
            <p className="text-zinc-400">
              Already have an account?{' '}
              <button
                onClick={() => setMode('login')}
                className="text-emerald-500 hover:text-emerald-600 font-semibold"
              >
                Sign in here
              </button>
            </p>
          )}
          {mode === 'forgot' && (
            <button
              onClick={() => setMode('login')}
              className="text-emerald-500 hover:text-emerald-600 font-semibold"
            >
              Back to Sign In
            </button>
          )}
        </div>

        {/* Admin Quick Login Tag */}
        <div className="mt-6 p-2 rounded-xl bg-emerald-500/5 border border-emerald-500/10 text-center">
          <button 
            onClick={() => {
              setEmail('admin@wasteless.org');
              setPassword('password123');
              setDisplayName('Admin Principal');
              setMode('login');
            }}
            className="text-[10px] text-zinc-400 hover:text-emerald-500 font-bold flex items-center justify-center gap-1 mx-auto"
          >
            <IoSparklesOutline /> Demo: Click to Autofill Admin Login credentials
          </button>
        </div>

      </div>
    </div>
  );
};

export default AuthPage;
