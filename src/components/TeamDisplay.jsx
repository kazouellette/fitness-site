import React from 'react';
import { motion } from 'framer-motion';

export default function TeamDisplay({ court }) {
  const getTeamColor = (teamNum) => {
    return teamNum === 1
      ? 'from-blue-50 to-blue-100 border-blue-300'
      : 'from-red-50 to-red-100 border-red-300';
  };

  const PlayerCard = ({ player, isTeam1 }) => (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`p-3 rounded-lg border ${isTeam1 ? 'border-blue-200 bg-white' : 'border-red-200 bg-white'}`}
    >
      <p className="font-semibold text-gray-900">{player.name}</p>
      <div className="flex justify-between items-center mt-1">
        <span className="text-xs font-medium text-gray-600">
          Level {player.skillLevel}/10
        </span>
        {player.positions.length > 0 && (
          <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
            {player.positions[0]}
          </span>
        )}
      </div>
    </motion.div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Court {court.courtNumber}</h2>
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="px-4 py-2 bg-purple-100 border border-purple-300 rounded-lg"
        >
          <p className="text-sm font-semibold text-purple-900">{court.gameStyle}</p>
        </motion.div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Team 1 */}
        <div className={`rounded-xl p-4 bg-gradient-to-br ${getTeamColor(1)}`}>
          <h3 className="font-bold text-blue-900 mb-3 text-lg">🔵 Team 1</h3>
          <div className="space-y-2 mb-4">
            {court.team1.onCourt.map((player) => (
              <PlayerCard key={player.id} player={player} isTeam1 />
            ))}
          </div>

          {court.team1.subs.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-blue-700 mb-2">Subs</p>
              <div className="space-y-2 opacity-75">
                {court.team1.subs.map((player) => (
                  <div key={player.id} className="p-2 bg-white/50 rounded text-xs">
                    <p className="font-medium text-gray-700">{player.name}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Team 2 */}
        <div className={`rounded-xl p-4 bg-gradient-to-br ${getTeamColor(2)}`}>
          <h3 className="font-bold text-red-900 mb-3 text-lg">🔴 Team 2</h3>
          <div className="space-y-2 mb-4">
            {court.team2.onCourt.map((player) => (
              <PlayerCard key={player.id} player={player} isTeam1={false} />
            ))}
          </div>

          {court.team2.subs.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-red-700 mb-2">Subs</p>
              <div className="space-y-2 opacity-75">
                {court.team2.subs.map((player) => (
                  <div key={player.id} className="p-2 bg-white/50 rounded text-xs">
                    <p className="font-medium text-gray-700">{player.name}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Info */}
      <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <p className="text-sm text-blue-900">
          <span className="font-semibold">Tip:</span> Rotate subs in regularly to keep everyone warmed up!
        </p>
      </div>
    </motion.div>
  );
}
