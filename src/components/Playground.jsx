import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Terminal from './Terminal';
import MiniGames from './MiniGames';
import { FiMonitor, FiPlayCircle, FiX } from 'react-icons/fi';

const Playground = () => {
  const [activeTab, setActiveTab] = useState('terminal');
  const [activeGame, setActiveGame] = useState(null);

  return (
    <section id="playground" className="py-24 relative bg-black/40">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Developer <span className="text-neon">Playground</span>
          </h2>
          <div className="w-24 h-1 bg-neon mx-auto rounded-full mb-8"></div>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Interactive area! Play some mini-games or type commands in my virtual terminal.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-4 mb-8">
            <button
              onClick={() => setActiveTab('terminal')}
              className={`w-full sm:w-auto flex items-center justify-center px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                activeTab === 'terminal' ? 'bg-neon text-black shadow-[0_0_15px_rgba(0,240,255,0.4)]' : 'glass text-gray-300 hover:text-white'
              }`}
            >
              <FiMonitor className="mr-2" /> Terminal
            </button>
            <button
              onClick={() => setActiveTab('games')}
              className={`w-full sm:w-auto flex items-center justify-center px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                activeTab === 'games' ? 'bg-neon text-black shadow-[0_0_15px_rgba(0,240,255,0.4)]' : 'glass text-gray-300 hover:text-white'
              }`}
            >
              <FiPlayCircle className="mr-2" /> Mini Games
            </button>
          </div>

          <AnimatePresence mode="wait">
            {activeTab === 'terminal' ? (
              <motion.div
                key="terminal"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <Terminal />
              </motion.div>
            ) : (
              <motion.div
                key="games"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 sm:grid-cols-3 gap-6"
              >
                {['Memory Match', 'Rock Paper Scissors', 'Catch the Ball'].map((game, idx) => (
                  <div key={idx} className="glass p-6 rounded-2xl text-center hover:glass-neon transition-all duration-300 group">
                    <h3 className="text-xl font-bold text-white mb-4">{game}</h3>
                    <button
                      onClick={() => setActiveGame(game)}
                      className="px-6 py-2 bg-white/10 hover:bg-neon hover:text-black rounded-full text-sm font-semibold transition-colors"
                    >
                      Play Now
                    </button>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {activeGame && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 50 }}
              className="bg-grayDark w-full max-w-3xl rounded-3xl overflow-hidden shadow-2xl border border-white/10 relative"
            >
              <div className="flex justify-between items-center p-6 border-b border-white/10 bg-black/50">
                <h3 className="text-2xl font-bold text-neon">{activeGame}</h3>
                <button onClick={() => setActiveGame(null)} className="text-gray-400 hover:text-white transition-colors">
                  <FiX size={24} />
                </button>
              </div>
              <div className="p-6 h-[500px] overflow-y-auto no-scrollbar relative flex items-center justify-center">
                <MiniGames gameType={activeGame} />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Playground;