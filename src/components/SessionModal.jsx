import React, { useState, useContext } from 'react';
import { motion } from 'framer-motion';
import { AppContext } from '../context/AppContext';
import SocialShare from './SocialShare';
import { downloadICS, getGoogleCalendarLink } from '../utils/calendarExport';

export default function SessionModal({ session, onClose, onEnterSession }) {
  const { state, dispatch } = useContext(AppContext);
  const [showShare, setShowShare] = useState(false);
  const [isJoined, setIsJoined] = useState(
    state.currentUser && session.signedUpPlayers.some((p) => p.id === state.currentUser.id)
  );

  const handleJoinLeave = () => {
    const updatedPlayers = isJoined
      ? session.signedUpPlayers.filter((p) => p.id !== state.currentUser.id)
      : [state.currentUser, ...session.signedUpPlayers];

    dispatch({
      type: 'UPDATE_SESSION_SIGNUPS',
      payload: { sessionId: session.id, players: updatedPlayers },
    });

    setIsJoined(!isJoined);
  };

  const handleEnter = () => {
    if (isJoined || !state.currentUser) {
      dispatch({ type: 'SET_CURRENT_SESSION', payload: session });
      onEnterSession();
    }
  };

  const sessionDate = new Date(session.date).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-8 max-h-[90vh] overflow-y-auto"
        >
          {/* Header */}
          <div className="mb-6">
            <motion.button
              onClick={onClose}
              whileHover={{ scale: 1.1 }}
              className="text-2xl mb-4"
            >
              ×
            </motion.button>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">🏐 Volleyball Session</h2>
            <p className="text-gray-600">{sessionDate}</p>
          </div>

          {/* Details */}
          <div className="space-y-4 mb-8">
            <div className="flex items-center gap-3">
              <span className="text-2xl">📅</span>
              <div>
                <p className="font-semibold text-gray-900">{sessionDate}</p>
                <p className="text-sm text-gray-600">
                  {session.time.start} - {session.time.end}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-2xl">📍</span>
              <div>
                <p className="font-semibold text-gray-900">{session.location}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-2xl">👥</span>
              <div>
                <p className="font-semibold text-gray-900">
                  {session.signedUpPlayers.length} players signed up
                </p>
              </div>
            </div>
          </div>

          {/* Signups List */}
          <div className="mb-8">
            <h3 className="font-semibold text-gray-900 mb-3">Registered Players</h3>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {session.signedUpPlayers.map((player) => (
                <motion.div
                  key={player.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg"
                >
                  <span>{player.isCurrentUser ? '⭐' : '🏐'}</span>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">
                      {player.name}
                      {player.isCurrentUser && ' (You)'}
                    </p>
                    <p className="text-xs text-gray-600">
                      Level {player.skillLevel}/10
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            {state.currentUser && (
              <>
                <motion.button
                  onClick={handleJoinLeave}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full py-3 rounded-lg font-semibold transition-all duration-200 ${
                    isJoined
                      ? 'bg-red-500 text-white hover:bg-red-600'
                      : 'btn-primary'
                  }`}
                >
                  {isJoined ? 'Leave Session' : 'Join Session'}
                </motion.button>

                {isJoined && (
                  <motion.button
                    onClick={handleEnter}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full btn-primary bg-green-500 hover:bg-green-600"
                  >
                    View Teams & Start
                  </motion.button>
                )}
              </>
            )}

            {/* Share & Export */}
            <div className="grid grid-cols-2 gap-3">
              <motion.button
                onClick={() => setShowShare(true)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-secondary"
              >
                📱 Share
              </motion.button>

              <motion.button
                onClick={() => downloadICS(session)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-secondary"
              >
                📥 Export
              </motion.button>
            </div>

            <motion.button
              onClick={onClose}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full btn-secondary"
            >
              Close
            </motion.button>
          </div>
        </motion.div>
      </motion.div>

      {showShare && (
        <SocialShare session={session} onClose={() => setShowShare(false)} />
      )}
    </>
  );
}
