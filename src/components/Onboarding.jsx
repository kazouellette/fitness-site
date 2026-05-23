import React, { useState, useContext } from 'react';
import { motion } from 'framer-motion';
import { AppContext } from '../context/AppContext';

const positions = [
  'Setter',
  'Middle',
  'Libero',
  'Outside',
  'Opposite',
];

const coreSkills = [
  { key: 'canPass', label: 'Pass to setter' },
  { key: 'canDig', label: 'Dig (defensive pass)' },
  { key: 'canServe', label: 'Serve' },
  { key: 'canHit', label: 'Hit from setter pass' },
];

const advancedSkills = [
  { key: 'canPancake', label: 'Pancake (diving pass)' },
  { key: 'canSetterDump', label: 'Setter dump (attacking)' },
  { key: 'canBlock', label: 'Block at net' },
  { key: 'canJumpServe', label: 'Jump serve' },
];

export default function Onboarding() {
  const { dispatch } = useContext(AppContext);
  const [screen, setScreen] = useState(0);
  const [coreSkillsState, setCoreSkillsState] = useState({
    canPass: false,
    canDig: false,
    canServe: false,
    canHit: false,
  });
  const [advancedSkillsState, setAdvancedSkillsState] = useState({
    canPancake: false,
    canSetterDump: false,
    canBlock: false,
    canJumpServe: false,
  });
  const [selectedPositions, setSelectedPositions] = useState([]);

  const handleCoreSkillChange = (key) => {
    setCoreSkillsState((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleAdvancedSkillChange = (key) => {
    setAdvancedSkillsState((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handlePositionToggle = (pos) => {
    setSelectedPositions((prev) =>
      prev.includes(pos) ? prev.filter((p) => p !== pos) : [...prev, pos]
    );
  };

  const calculateSkillLevel = () => {
    const skillScore =
      (coreSkillsState.canPass ? 25 : 0) +
      (coreSkillsState.canDig ? 25 : 0) +
      (coreSkillsState.canServe ? 25 : 0) +
      (coreSkillsState.canHit ? 25 : 0) +
      (advancedSkillsState.canPancake ? 10 : 0) +
      (advancedSkillsState.canSetterDump ? 10 : 0) +
      (advancedSkillsState.canBlock ? 10 : 0) +
      (advancedSkillsState.canJumpServe ? 10 : 0);

    return Math.max(1, Math.min(10, Math.round((skillScore / 140) * 10)));
  };

  const handleComplete = () => {
    const user = {
      id: 'current-user',
      name: 'You',
      ...coreSkillsState,
      ...advancedSkillsState,
      skillLevel: calculateSkillLevel(),
      positions: selectedPositions,
      isCurrentUser: true,
    };

    dispatch({ type: 'SET_CURRENT_USER', payload: user });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-gray-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-2xl"
      >
        {/* Header */}
        <div className="text-center mb-12">
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-5xl font-bold text-gray-900 mb-2"
          >
            🏐 Volleyball Organizer
          </motion.h1>
          <p className="text-lg text-gray-600">Tell us about your volleyball skills</p>
          <div className="mt-4 flex justify-center gap-2">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className={`h-2 w-12 rounded-full transition-colors duration-300 ${
                  i <= screen ? 'bg-blue-500' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Screens */}
        <motion.div
          key={screen}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="card mb-8"
        >
          {screen === 0 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-semibold text-gray-900 mb-6">
                Can you consistently do these? (Yes/No)
              </h2>
              <div className="space-y-4">
                {coreSkills.map((skill) => (
                  <motion.button
                    key={skill.key}
                    onClick={() => handleCoreSkillChange(skill.key)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`w-full p-4 rounded-lg border-2 transition-all duration-200 text-left font-medium ${
                      coreSkillsState[skill.key]
                        ? 'border-blue-500 bg-blue-50 text-blue-900'
                        : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    {coreSkillsState[skill.key] ? '✓ ' : '○ '}
                    {skill.label}
                  </motion.button>
                ))}
              </div>
            </div>
          )}

          {screen === 1 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-semibold text-gray-900 mb-6">
                Advanced skills (Yes/No/Not tried)
              </h2>
              <div className="space-y-4">
                {advancedSkills.map((skill) => (
                  <motion.button
                    key={skill.key}
                    onClick={() => handleAdvancedSkillChange(skill.key)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`w-full p-4 rounded-lg border-2 transition-all duration-200 text-left font-medium ${
                      advancedSkillsState[skill.key]
                        ? 'border-blue-500 bg-blue-50 text-blue-900'
                        : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    {advancedSkillsState[skill.key] ? '✓ ' : '○ '}
                    {skill.label}
                  </motion.button>
                ))}
              </div>
            </div>
          )}

          {screen === 2 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-semibold text-gray-900 mb-6">
                What positions do you play? (Select any that apply)
              </h2>
              <div className="grid grid-cols-2 gap-3">
                {positions.map((pos) => (
                  <motion.button
                    key={pos}
                    onClick={() => handlePositionToggle(pos)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`p-4 rounded-lg border-2 transition-all duration-200 font-medium ${
                      selectedPositions.includes(pos)
                        ? 'border-blue-500 bg-blue-50 text-blue-900'
                        : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    {selectedPositions.includes(pos) ? '✓' : '○'} {pos}
                  </motion.button>
                ))}
              </div>
              <p className="text-sm text-gray-500 mt-4">
                Skip this if you're a beginner - we'll figure it out!
              </p>
            </div>
          )}
        </motion.div>

        {/* Navigation Buttons */}
        <div className="flex gap-4 justify-between">
          <motion.button
            onClick={() => setScreen(Math.max(0, screen - 1))}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            disabled={screen === 0}
            className={`btn-secondary ${screen === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            Back
          </motion.button>

          {screen < 2 ? (
            <motion.button
              onClick={() => setScreen(screen + 1)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary"
            >
              Next
            </motion.button>
          ) : (
            <motion.button
              onClick={handleComplete}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary bg-green-500 hover:bg-green-600"
            >
              Complete Setup
            </motion.button>
          )}
        </div>
      </motion.div>
    </div>
  );
}
