import React, { useState, useRef, useEffect } from 'react';

const commandsInfo = {
  help: 'Available commands: about, services, skills, projects, github, contact, resume, clear',
  about: 'I am Muhammed Mujthab, a Full Stack MERN Developer from Kerala, India.',
  services: 'I build Full Stack Web Apps, E-Commerce platforms, and more. Check out the Services section!',
  skills: 'React, Node.js, Express, MongoDB, Tailwind CSS, TypeScript, PostgreSQL',
  projects: 'Check out the Projects section above to see my work!',
  github: 'https://github.com/Mujthab2772',
  contact: 'Email me at: mousinaj@gmail.com',
  resume: 'Downloading resume... (simulated)',
};

const Terminal = () => {
  const [history, setHistory] = useState([
    { type: 'output', text: 'Welcome to Mujthab\'s terminal.' },
    { type: 'output', text: 'Type "help" to see available commands.' }
  ]);
  const [input, setInput] = useState('');
  const terminalRef = useRef(null);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [history]);

  const handleCommand = (e) => {
    if (e.key === 'Enter') {
      const cmd = input.trim().toLowerCase();
      let response = '';

      if (cmd === 'clear') {
        setHistory([]);
        setInput('');
        return;
      }

      if (commandsInfo[cmd]) {
        response = commandsInfo[cmd];
      } else if (cmd === '') {
        response = '';
      } else {
        response = `Command not found: ${cmd}. Type "help" for a list of commands.`;
      }

      setHistory(prev => [
        ...prev,
        { type: 'input', text: input },
        ...(response ? [{ type: 'output', text: response }] : [])
      ]);
      setInput('');
    }
  };

  return (
    <div className="bg-[#1e1e1e] rounded-xl overflow-hidden shadow-2xl border border-gray-700 font-mono text-sm">
      <div className="bg-[#323233] px-4 py-2 flex items-center">
        <div className="flex space-x-2">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
        </div>
        <div className="mx-auto text-gray-400 text-xs">mujthab@portfolio:~</div>
      </div>
      
      <div ref={terminalRef} className="p-2 sm:p-4 h-64 sm:h-80 overflow-y-auto bg-opacity-90 scroll-smooth">
        {history.map((line, idx) => (
          <div key={idx} className="mb-2">
            {line.type === 'input' ? (
              <div>
                <span className="text-green-400 hidden sm:inline">mujthab@portfolio</span>
                <span className="text-white hidden sm:inline">:</span>
                <span className="text-blue-400 hidden sm:inline">~</span>
                <span className="text-green-400 sm:hidden">~</span>
                <span className="text-white">$ {line.text}</span>
              </div>
            ) : (
              <div className="text-gray-300 whitespace-pre-wrap">{line.text}</div>
            )}
          </div>
        ))}
        
        <div className="flex">
          <span className="text-green-400 hidden sm:inline">mujthab@portfolio</span>
          <span className="text-white hidden sm:inline">:</span>
          <span className="text-blue-400 hidden sm:inline">~</span>
          <span className="text-green-400 sm:hidden">~</span>
          <span className="text-white mr-2">$</span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleCommand}
            className="flex-1 bg-transparent outline-none text-white font-mono"
            autoFocus
          />
        </div>
      </div>
    </div>
  );
};

export default Terminal;