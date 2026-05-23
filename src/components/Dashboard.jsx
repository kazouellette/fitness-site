import React, { useContext, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { AppContext } from '../context/AppContext';
import { generateCourtsFromPlayers } from '../utils/courtDistribution';
import TeamDisplay from './TeamDisplay';
import SetTracker from './SetTracker';

export default function Dashboard({ onBack }) {
  const { state, dispatch } = useContext(AppContext);
  const [showSetTracker, setShowSetTracker] = useState(false);

  // Generate courts on load
  useEffect(() => {
    if (state.currentSession && !state.courts.length) {
      const { courts, waitingList } = generateCourtsFromPlayers(state.currentSession.signedUpPlayers);
      dispatch({ type: 'SET_COURTS', payload: courts });
      dispatch({ type: 'SET_WAITING_LIST', payload: waitingList });
    }
  }, [state.currentSession, state.courts.length, dispatch]);

  if (!state.currentSession) {
    return (
      <div className="min-h-screen bg-gray-50 p-4">
        <p>Loading...</p>
      </div>
    );
  }

  const sessionDate = new Date(state.currentSession.date).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm sticky top-0 z-40 p-6">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div>
            <motion.button
              onClick={onBack}
              whileHover={{ scale: 1.1 }}
              className="text-2xl mb-2"
            >
              ←
            </motion.button>
            <h1 className="text-3xl font-bold text-gray-900">🏐 {sessionDate}</h1>
            <p className="text-gray-600">
              {state.currentSession.time.start} - {state.currentSession.time.end} @ {state.currentSession.location}
            </p>
          </div>
          <motion.button
            onClick={() => setShowSetTracker(!showSetTracker)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary"
          >
            {showSetTracker ? 'View Teams' : 'Log Sets'}
          </motion.button>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto p-6">
        {showSetTracker ? (
          <SetTracker courts={state.courts} sessionDate={state.currentSession.date} />
        ) : (
          <>
            {/* Courts */}
            <div className="space-y-6 mb-8">
              {state.courts.map((court, idx) => (
                <motion.div
                  key={court.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <TeamDisplay court={court} />
                </motion.div>
              ))}
            </div>

            {/* Waiting List */}
            {state.waitingList.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="card bg-yellow-50 border border-yellow-200"
              >
                <h2 className="text-xl font-bold text-yellow-900 mb-4">⏳ Waiting List</h2>
                <p className="text-sm text-yellow-800 mb-4">
                  {state.waitingList.length} player{state.waitingList.length > 1 ? 's' : ''} waiting for the next court
                </p>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                  {state.waitingList.map((player) => (
                    <div key={player.id} className="p-3 bg-white rounded-lg border border-yellow-200">
                      <p className="font-medium text-gray-900 text-sm">{player.name}</p>
                      <p className="text-xs text-gray-600">Level {player.skillLevel}/10</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
