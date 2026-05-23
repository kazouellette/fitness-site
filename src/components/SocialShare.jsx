import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { shareTemplates } from '../utils/socialShareTemplates';

const platforms = [
  { id: 'instagram', name: 'Instagram', icon: '📱', color: 'from-pink-500 to-purple-600' },
  { id: 'twitter', name: 'Twitter/X', icon: '𝕏', color: 'from-gray-800 to-black' },
  { id: 'facebook', name: 'Facebook', icon: 'f', color: 'from-blue-600 to-blue-400' },
  { id: 'sms', name: 'Text Message', icon: '💬', color: 'from-green-500 to-green-400' },
  { id: 'email', name: 'Email', icon: '✉️', color: 'from-gray-600 to-gray-400' },
];

export default function SocialShare({ session, onClose }) {
  const [selectedPlatform, setSelectedPlatform] = useState(null);
  const [showOnboarding, setShowOnboarding] = useState(true);
  const [copied, setCopied] = useState(false);

  const handleCopyText = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getShareText = () => {
    if (!selectedPlatform) return '';
    const template = shareTemplates[selectedPlatform](session);
    return typeof template === 'string' ? template : template.body;
  };

  if (showOnboarding) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
        onClick={onClose}
      >
        <motion.div
          onClick={(e) => e.stopPropagation()}
          className="bg-white rounded-2xl shadow-xl max-w-md p-8 text-center"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Share the Love! 🏐</h2>
          <p className="text-gray-600 mb-6">
            Invite your friends to join us. No volleyball experience needed—we have players at all skill levels!
          </p>

          <div className="space-y-3 mb-8 text-left">
            <div className="flex items-start gap-3">
              <span className="text-xl">✨</span>
              <div>
                <p className="font-medium text-gray-900">Fair Teams</p>
                <p className="text-sm text-gray-600">We organize balanced teams so everyone has fun</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-xl">👥</span>
              <div>
                <p className="font-medium text-gray-900">All Levels Welcome</p>
                <p className="text-sm text-gray-600">Complete beginners to experienced players</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-xl">🎉</span>
              <div>
                <p className="font-medium text-gray-900">Great Community</p>
                <p className="text-sm text-gray-600">Meet new people and stay active</p>
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <motion.button
              onClick={() => setShowOnboarding(false)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex-1 btn-primary"
            >
              Share Now
            </motion.button>
            <motion.button
              onClick={onClose}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex-1 btn-secondary"
            >
              Close
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
      onClick={onClose}
    >
      <motion.div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl shadow-xl max-w-2xl p-8 max-h-[90vh] overflow-y-auto"
      >
        {!selectedPlatform ? (
          <>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Choose a platform</h2>
            <div className="grid grid-cols-2 gap-4 mb-6">
              <AnimatePresence>
                {platforms.map((platform) => (
                  <motion.button
                    key={platform.id}
                    onClick={() => setSelectedPlatform(platform.id)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`p-6 rounded-xl border-2 border-gray-200 hover:border-blue-500 transition-all duration-200 text-center`}
                  >
                    <div className="text-4xl mb-2">{platform.icon}</div>
                    <p className="font-semibold text-gray-900">{platform.name}</p>
                  </motion.button>
                ))}
              </AnimatePresence>
            </div>
            <motion.button
              onClick={onClose}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full btn-secondary"
            >
              Close
            </motion.button>
          </>
        ) : (
          <>
            <div className="flex items-center gap-3 mb-6">
              <motion.button
                onClick={() => setSelectedPlatform(null)}
                whileHover={{ scale: 1.1 }}
                className="text-2xl"
              >
                ←
              </motion.button>
              <h2 className="text-2xl font-bold text-gray-900">
                Share on {platforms.find((p) => p.id === selectedPlatform)?.name}
              </h2>
            </div>

            <div className="bg-gray-50 rounded-lg p-4 mb-6 max-h-64 overflow-y-auto">
              <p className="text-gray-700 whitespace-pre-wrap font-mono text-sm leading-relaxed">
                {getShareText()}
              </p>
            </div>

            <div className="space-y-3">
              <motion.button
                onClick={() => handleCopyText(getShareText())}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full py-3 rounded-lg font-medium transition-all duration-200 ${
                  copied
                    ? 'bg-green-500 text-white'
                    : 'btn-primary'
                }`}
              >
                {copied ? '✓ Copied!' : 'Copy to Clipboard'}
              </motion.button>

              <motion.button
                onClick={onClose}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full btn-secondary"
              >
                Done
              </motion.button>
            </div>
          </>
        )}
      </motion.div>
    </motion.div>
  );
}
