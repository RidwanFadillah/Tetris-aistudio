
import React, { useState } from 'react';

interface HighScoresProps {
  onBack: () => void;
  onPlayAgain: () => void;
}

const MOCK_PLAYERS = [
  { rank: 1, name: 'TetrisGod_99', score: 999999, level: 29, avatar: 'https://picsum.photos/seed/tetris1/100', color: '#FFD700' },
  { rank: 2, name: 'BlockMaster', score: 854200, level: 25, avatar: 'https://picsum.photos/seed/tetris2/100', color: '#C0C0C0' },
  { rank: 3, name: 'T-Spin_Pro', score: 720550, level: 22, avatar: 'https://picsum.photos/seed/tetris3/100', color: '#CD7F32' },
  { rank: 4, name: 'LineClearer42', score: 650100, level: 19, avatar: 'https://picsum.photos/seed/tetris4/100', color: '#94a3b8' },
  { rank: 5, name: 'Casey_Blocks', score: 500890, level: 15, avatar: 'https://picsum.photos/seed/tetris5/100', color: '#94a3b8' },
];

const HighScores: React.FC<HighScoresProps> = ({ onBack, onPlayAgain }) => {
  const [tab, setTab] = useState('All Time');

  return (
    <div className="flex-1 flex flex-col items-center py-10 px-4 md:px-10 lg:px-40 bg-[#111722] relative overflow-hidden min-h-screen">
      {/* Background Decor */}
      <div className="absolute top-20 left-10 opacity-5 pointer-events-none rotate-12">
        <span className="material-symbols-outlined text-9xl text-white">grid_view</span>
      </div>
      <div className="absolute bottom-20 right-10 opacity-5 pointer-events-none -rotate-12">
        <span className="material-symbols-outlined text-9xl text-white">view_quilt</span>
      </div>

      <div className="max-w-[960px] w-full flex-1 z-10 flex flex-col">
        {/* Page Heading */}
        <div className="flex flex-wrap justify-between items-end gap-3 p-4 mb-2">
          <div className="flex flex-col gap-2">
            <h1 className="text-white text-4xl md:text-5xl font-black leading-tight tracking-[-0.033em]">Hall of Fame</h1>
            <p className="text-[#92a4c9] text-base font-normal leading-normal">Top players across the globe. Can you beat them?</p>
          </div>
          <button className="flex items-center justify-center rounded-lg h-10 px-4 bg-[#232f48] text-white text-sm font-bold hover:bg-[#324467] transition-colors">
            Your Stats
          </button>
        </div>

        {/* Tabs */}
        <div className="px-4 pb-6">
          <div className="flex border-b border-[#324467] gap-8">
            {['All Time', 'Weekly', 'Daily'].map((t) => (
              <button 
                key={t}
                onClick={() => setTab(t)}
                className={`group flex flex-col items-center justify-center border-b-[3px] pb-[13px] pt-4 outline-none transition-colors ${
                  tab === t ? 'border-primary text-primary' : 'border-transparent text-[#92a4c9] hover:text-white'
                }`}
              >
                <p className="text-sm font-bold leading-normal tracking-[0.015em]">{t}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className="px-4 py-3 flex-1">
          <div className="overflow-hidden rounded-xl border border-[#324467] bg-[#192233] shadow-lg">
            <table className="w-full text-left border-collapse">
              <thead className="bg-[#232f48]">
                <tr>
                  <th className="px-6 py-4 text-slate-300 w-24 text-sm font-bold uppercase tracking-wider">Rank</th>
                  <th className="px-6 py-4 text-slate-300 w-auto text-sm font-bold uppercase tracking-wider">Player</th>
                  <th className="px-6 py-4 text-slate-300 w-48 text-right text-sm font-bold uppercase tracking-wider">Score</th>
                  <th className="px-6 py-4 text-slate-300 w-32 text-center text-sm font-bold uppercase tracking-wider">Level</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#324467]">
                {MOCK_PLAYERS.map((player) => (
                  <tr key={player.rank} className="group hover:bg-[#232f48] transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span 
                          className="material-symbols-outlined filled"
                          style={{ color: player.color }}
                        >
                          emoji_events
                        </span>
                        <span className="font-black text-lg" style={{ color: player.color }}>{player.rank}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div 
                          className="size-10 rounded-full border-2 bg-cover bg-center"
                          style={{ backgroundImage: `url(${player.avatar})`, borderColor: player.color }}
                        ></div>
                        <span className="text-white font-bold text-base">{player.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right font-mono text-xl text-primary font-bold">
                      {player.score.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary">
                        Lvl {player.level}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-col-reverse sm:flex-row justify-center items-center gap-4 mt-8 mb-12">
          <button 
            onClick={onBack}
            className="flex min-w-[160px] cursor-pointer items-center justify-center rounded-lg h-12 px-6 border border-[#324467] bg-transparent text-white text-base font-bold hover:bg-[#232f48] transition-all"
          >
            <span className="material-symbols-outlined mr-2 text-xl">arrow_back</span>
            Main Menu
          </button>
          <button 
            onClick={onPlayAgain}
            className="flex min-w-[160px] cursor-pointer items-center justify-center rounded-lg h-12 px-6 bg-primary text-white text-base font-bold shadow-lg shadow-primary/25 hover:bg-blue-600 hover:shadow-primary/40 hover:-translate-y-0.5 transition-all"
          >
            <span className="material-symbols-outlined mr-2 text-xl">play_arrow</span>
            Play Again
          </button>
        </div>
      </div>
    </div>
  );
};

export default HighScores;
