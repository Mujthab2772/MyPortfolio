import React from 'react';
import { motion } from 'framer-motion';

const Preloader = () => {
  return (
    <div className="fixed inset-0 z-[9999] bg-dark flex flex-col items-center justify-center">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, yoyo: Infinity }}
        className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-neon to-blue-500 tracking-widest"
      >
        {"<M.M />"}
      </motion.div>
      <div className="mt-8 w-48 h-1 bg-grayDark rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ duration: 2, ease: "easeInOut" }}
          className="h-full bg-neon shadow-[0_0_10px_#00F0FF]"
        />
      </div>
    </div>
  );
};

export default Preloader;