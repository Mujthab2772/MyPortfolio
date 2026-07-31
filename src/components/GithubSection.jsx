import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiUsers, FiStar, FiGitBranch, FiBookOpen } from 'react-icons/fi';

const GithubSection = () => {
  const [profile, setProfile] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGithubData = async () => {
      try {
        const userRes = await fetch('https://api.github.com/users/Mujthab2772');
        const userData = await userRes.json();
        
        const reposRes = await fetch('https://api.github.com/users/Mujthab2772/repos?sort=updated&per_page=4');
        const reposData = await reposRes.json();

        setProfile(userData);
        setRepos(reposData);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching GitHub data:", error);
        setLoading(false);
      }
    };

    fetchGithubData();
  }, []);

  return (
    <section id="github" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            My <span className="text-neon">GitHub</span>
          </h2>
          <div className="w-24 h-1 bg-neon mx-auto rounded-full"></div>
        </motion.div>

        {!loading && profile && (
          <div className="grid lg:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="glass p-8 rounded-3xl text-center lg:col-span-1 flex flex-col items-center justify-center"
            >
              <div className="w-32 h-32 rounded-full p-1 bg-gradient-to-tr from-neon to-purple-500 mb-6 mx-auto">
                <img src={profile.avatar_url} alt="GitHub Avatar" className="w-full h-full rounded-full object-cover" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">{profile.name || profile.login}</h3>
              <p className="text-gray-400 mb-6">@{profile.login}</p>
              
              <div className="grid grid-cols-2 gap-4 w-full">
                <div className="glass-neon p-4 rounded-xl flex flex-col items-center">
                  <FiUsers className="text-neon mb-2" size={24} />
                  <span className="text-xl font-bold text-white">{profile.followers}</span>
                  <span className="text-xs text-gray-400">Followers</span>
                </div>
                <div className="glass-neon p-4 rounded-xl flex flex-col items-center">
                  <FiBookOpen className="text-neon mb-2" size={24} />
                  <span className="text-xl font-bold text-white">{profile.public_repos}</span>
                  <span className="text-xs text-gray-400">Repos</span>
                </div>
              </div>
              
              <a href={profile.html_url} target="_blank" rel="noreferrer" className="mt-8 px-6 py-2 bg-white/10 hover:bg-neon hover:text-black border border-white/20 hover:border-neon rounded-full font-semibold transition-all duration-300 w-full text-center">
                View Profile
              </a>
            </motion.div>

            <div className="lg:col-span-2 grid md:grid-cols-2 gap-6 min-w-0">
              {repos.length > 0 ? repos.map((repo, idx) => (
                <motion.div
                  key={repo.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="glass p-6 rounded-2xl hover:border-neon/50 transition-colors flex flex-col min-w-0"
                >
                  <div className="flex items-center justify-between mb-4 gap-2">
                    <h4 className="text-lg font-bold text-white truncate min-w-0 flex-1">
                      <a href={repo.html_url} target="_blank" rel="noreferrer" className="hover:text-neon transition-colors">
                        {repo.name}
                      </a>
                    </h4>
                    <div className="flex gap-2 text-xs text-gray-400 shrink-0">
                      <span className="flex items-center"><FiStar className="mr-1" /> {repo.stargazers_count}</span>
                      <span className="flex items-center"><FiGitBranch className="mr-1" /> {repo.forks_count}</span>
                    </div>
                  </div>
                  <p className="text-gray-400 text-sm mb-4 flex-grow line-clamp-3">
                    {repo.description || 'No description available for this repository.'}
                  </p>
                  <div className="flex items-center justify-between text-xs mt-auto pt-4 border-t border-white/10">
                    <span className="text-neon font-mono">{repo.language || 'Markdown'}</span>
                    <span className="text-gray-500">Updated: {new Date(repo.updated_at).toLocaleDateString()}</span>
                  </div>
                </motion.div>
              )) : (
                <div className="col-span-2 glass p-10 rounded-2xl text-center text-gray-400">
                  Loading repositories...
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default GithubSection;