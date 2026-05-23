import React, { useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AppContext } from './context/AppContext';
import Onboarding from './components/Onboarding';
import SessionManager from './components/SessionManager';
import Dashboard from './components/Dashboard';
import './index.css';

export default function App() {
  const { state, dispatch } = useContext(AppContext);
  const [screen, setScreen] = React.useState(
    state.currentUser ? (state.currentSession ? 'dashboard' : 'sessions') : 'onboarding'
  );

  React.useEffect(() => {
    if (!state.currentUser) {
      setScreen('onboarding');
    } else if (state.currentSession) {
      setScreen('dashboard');
    } else {
      setScreen('sessions');
    }
  }, [state.currentUser, state.currentSession]);

  const handleBackFromDashboard = () => {
    dispatch({ type: 'SET_CURRENT_SESSION', payload: null });
    dispatch({ type: 'SET_COURTS', payload: [] });
    dispatch({ type: 'SET_WAITING_LIST', payload: [] });
    setScreen('sessions');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <AnimatePresence mode="wait">
        {screen === 'onboarding' && (
          <motion.div
            key="onboarding"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Onboarding />
          </motion.div>
        )}

        {screen === 'sessions' && state.currentUser && (
          <motion.div
            key="sessions"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <SessionManager />
          </motion.div>
        )}

        {screen === 'dashboard' && state.currentSession && state.currentUser && (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Dashboard onBack={handleBackFromDashboard} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
