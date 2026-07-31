import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const MemoryMatch = () => {
  const initialCards = ['A', 'B', 'C', 'D', 'A', 'B', 'C', 'D'];
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);

  useEffect(() => {
    setCards(initialCards.sort(() => Math.random() - 0.5));
  }, []);

  const handleCardClick = (index) => {
    if (flipped.length === 2 || flipped.includes(index) || matched.includes(index)) return;
    
    const newFlipped = [...flipped, index];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      if (cards[newFlipped[0]] === cards[newFlipped[1]]) {
        setMatched([...matched, newFlipped[0], newFlipped[1]]);
      }
      setTimeout(() => setFlipped([]), 1000);
    }
  };

  return (
    <div className="text-center w-full">
      <div className="grid grid-cols-4 gap-4 w-64 mx-auto mb-6">
        {cards.map((card, idx) => {
          const isFlipped = flipped.includes(idx) || matched.includes(idx);
          return (
            <motion.div
              key={idx}
              onClick={() => handleCardClick(idx)}
              className={`h-16 w-16 flex items-center justify-center text-2xl font-bold rounded-xl cursor-pointer ${
                isFlipped ? 'bg-neon text-black' : 'bg-white/10 text-transparent'
              } transition-colors`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {isFlipped ? card : '?'}
            </motion.div>
          );
        })}
      </div>
      {matched.length === cards.length && matched.length > 0 && (
        <div className="text-neon font-bold text-xl">You Won!</div>
      )}
    </div>
  );
};

const RockPaperScissors = () => {
  const choices = ['Rock', 'Paper', 'Scissors'];
  const [playerChoice, setPlayerChoice] = useState(null);
  const [computerChoice, setComputerChoice] = useState(null);
  const [result, setResult] = useState('');

  const play = (choice) => {
    const compChoice = choices[Math.floor(Math.random() * choices.length)];
    setPlayerChoice(choice);
    setComputerChoice(compChoice);

    if (choice === compChoice) setResult('Tie!');
    else if (
      (choice === 'Rock' && compChoice === 'Scissors') ||
      (choice === 'Paper' && compChoice === 'Rock') ||
      (choice === 'Scissors' && compChoice === 'Paper')
    ) setResult('You Win!');
    else setResult('You Lose!');
  };

  return (
    <div className="text-center w-full">
      <div className="flex justify-center gap-4 mb-8">
        {choices.map(choice => (
          <button
            key={choice}
            onClick={() => play(choice)}
            className="px-6 py-3 glass hover:glass-neon hover:text-neon rounded-xl font-bold transition-all"
          >
            {choice}
          </button>
        ))}
      </div>
      {playerChoice && (
        <div className="glass p-6 rounded-xl inline-block">
          <p className="text-gray-300">You chose: <span className="text-white font-bold">{playerChoice}</span></p>
          <p className="text-gray-300 mb-4">Computer chose: <span className="text-white font-bold">{computerChoice}</span></p>
          <p className={`text-2xl font-bold ${result.includes('Win') ? 'text-neon' : result.includes('Lose') ? 'text-red-400' : 'text-yellow-400'}`}>
            {result}
          </p>
        </div>
      )}
    </div>
  );
};

const CatchTheBall = () => {
  const [score, setScore] = useState(0);
  const [position, setPosition] = useState({ top: '50%', left: '50%' });

  const moveBall = () => {
    setScore(score + 1);
    setPosition({
      top: `${Math.random() * 80 + 10}%`,
      left: `${Math.random() * 80 + 10}%`,
    });
  };

  return (
    <div className="w-full h-full relative">
      <div className="absolute top-4 left-4 text-xl font-bold text-gray-300">Score: <span className="text-neon">{score}</span></div>
      <motion.button
        animate={{ top: position.top, left: position.left }}
        transition={{ type: "spring", stiffness: 100 }}
        onClick={moveBall}
        className="absolute w-12 h-12 rounded-full bg-gradient-to-r from-neon to-purple-500 shadow-[0_0_15px_#00F0FF] transform -translate-x-1/2 -translate-y-1/2 focus:outline-none"
      />
    </div>
  );
};

const MiniGames = ({ gameType }) => {
  if (gameType === 'Memory Match') return <MemoryMatch />;
  if (gameType === 'Rock Paper Scissors') return <RockPaperScissors />;
  if (gameType === 'Catch the Ball') return <CatchTheBall />;
  return <div>Select a game</div>;
};

export default MiniGames;