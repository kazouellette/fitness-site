import React, { useContext, useState } from 'react';
import { motion } from 'framer-motion';
import { AppContext } from '../context/AppContext';

export default function SetTracker({ courts, sessionDate }) {
  const { dispatch } = useContext(AppContext);
  const [selectedCourt, setSelectedCourt] = useState(0);
  const [team1Sets, setTeam1Sets] = useState(0);
  const [team2Sets, setTeam2Sets] = useState(0);

  const currentCourt = courts[selectedCourt];

  const handleLogSet = () => {
    const setRecord = {
      id: `set-${Date.now()}`,
      date: sessionDate,
      courtNumber: currentCourt.courtNumber,
      team1: currentCourt.team1.onCourt,
      team2: currentCourt.team2.onCourt,
      team1SetsWon: team1Sets,
      team2SetsWon: team2Sets,
    };

    dispatch({ type: 'ADD_SET_HISTORY', payload: setRecord });
    setTeam1Sets(0);
    setTeam2Sets(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Court Selector */}
      {courts.length > 1 && (
        <div className="card">
          <h3 className="font-semibold text-gray-900 mb-3">Select Court</h3>
          <div className="grid grid-cols-2 gap-2">
            {courts.map((court, idx) => (
              <motion.button
                key={court.id}
                onClick={() => setSelectedCourt(idx)}
                whileHover={{ scale: 1.02 }}
                className={`p-3 rounded-lg border-2 transition-all duration-200 font-medium ${
                  selectedCourt === idx
                    ? 'border-blue-500 bg-blue-50 text-blue-900'
                    : 'border-gray-200 bg-white text-gray-700'
                }`}
              >
                Court {court.courtNumber}
              </motion.button>
            ))}
          </div>
        </div>
      )}

      {/* Set Logger */}
      <div className="card">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Log Set Results</h2>

        {/* Team Matchup */}
        <div className="mb-6 p-4 bg-gray-50 rounded-lg">
          <div className="grid grid-cols-3 gap-4 items-center mb-4">
            <div className="text-center">
              <p className="text-sm font-semibold text-blue-900">Team 1</p>
              <p className="text-xs text-gray-600 mt-1">
                {currentCourt.team1.onCourt.map((p) => p.name).join(', ')}
              </p>
            </div>
            <div className="text-center">
              <p className="text-xs font-semibold text-gray-600">vs</p>
            </div>
            <div className="text-center">
              <p className="text-sm font-semibold text-red-900">Team 2</p>
              <p className="text-xs text-gray-600 mt-1">
                {currentCourt.team2.onCourt.map((p) => p.name).join(', ')}
              </p>
            </div>
          </div>
        </div>

        {/* Set Score Input */}
        <div className="grid grid-cols-2 gap-6 mb-8">
          {/* Team 1 */}
          <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
            <h3 className="font-bold text-blue-900 mb-4">🔵 Team 1 Sets Won</h3>
            <div className="flex items-center gap-4 justify-center">
              <motion.button
                onClick={() => setTeam1Sets(Math.max(0, team1Sets - 1))}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="w-12 h-12 rounded-lg bg-blue-200 text-blue-900 font-bold text-xl hover:bg-blue-300"
              >
                −
              </motion.button>
              <input
                type="number"
                min="0"
                max="3"
                value={team1Sets}
                onChange={(e) => setTeam1Sets(parseInt(e.target.value) || 0)}
                className="w-20 text-center text-4xl font-bold text-blue-900 border-2 border-blue-300 rounded-lg p-2"
              />
              <motion.button
                onClick={() => setTeam1Sets(Math.min(3, team1Sets + 1))}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="w-12 h-12 rounded-lg bg-blue-200 text-blue-900 font-bold text-xl hover:bg-blue-300"
              >
                +
              </motion.button>
            </div>
          </div>

          {/* Team 2 */}
          <div className="bg-red-50 p-6 rounded-lg border border-red-200">
            <h3 className="font-bold text-red-900 mb-4">🔴 Team 2 Sets Won</h3>
            <div className="flex items-center gap-4 justify-center">
              <motion.button
                onClick={() => setTeam2Sets(Math.max(0, team2Sets - 1))}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="w-12 h-12 rounded-lg bg-red-200 text-red-900 font-bold text-xl hover:bg-red-300"
              >
                −
              </motion.button>
              <input
                type="number"
                min="0"
                max="3"
                value={team2Sets}
                onChange={(e) => setTeam2Sets(parseInt(e.target.value) || 0)}
                className="w-20 text-center text-4xl font-bold text-red-900 border-2 border-red-300 rounded-lg p-2"
              />
              <motion.button
                onClick={() => setTeam2Sets(Math.min(3, team2Sets + 1))}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="w-12 h-12 rounded-lg bg-red-200 text-red-900 font-bold text-xl hover:bg-red-300"
              >
                +
              </motion.button>
            </div>
          </div>
        </div>

        <motion.button
          onClick={handleLogSet}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          disabled={team1Sets === 0 && team2Sets === 0}
          className="w-full btn-primary bg-green-500 hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Log Set Result
        </motion.button>
      </div>
    </motion.div>
  );
}
