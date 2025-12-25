
import React, { useEffect } from 'react';
import { useTetris } from '../hooks/useTetris';
import { GameStatus, ShapeType } from '../types';
import TetrisGrid from './TetrisGrid';
import PiecePreview from './PiecePreview';

interface GameScreenProps {
  onExit: () => void;
  isMuted: boolean;
  toggleMute: () => void;
}

const GameScreen: React.FC<GameScreenProps> = ({ onExit, isMuted, toggleMute }) => {
  const {
    board,
    currentPiece,
    nextPieces,
    holdPiece,
    score,
    lines,
    level,
    topScore,
    status,
    startGame,
    pauseGame,
    reset,
    move,
    rotate,
    drop,
    hardDrop,
    hold
  } = useTetris();

  // Handle keyboard input
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (status !== GameStatus.PLAYING) {
        if (e.key === 'p' || e.key === 'P') pauseGame();
        return;
      }

      switch (e.key) {
        case 'ArrowLeft':
          move(-1);
          break;
        case 'ArrowRight':
          move(1);
          break;
        case 'ArrowDown':
          drop();
          break;
        case 'ArrowUp':
          rotate();
          break;
        case ' ':
          e.preventDefault();
          hardDrop();
          break;
        case 'c':
        case 'C':
          hold();
          break;
        case 'p':
        case 'P':
        case 'Escape':
          pauseGame();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [status, move, drop, rotate, hardDrop, hold, pauseGame]);

  return (
    <div className="flex flex-col h-screen w-full bg-background-dark text-white font-display overflow-hidden">
      {/* Header */}
      <header className="flex items-center justify-between px-10 py-3 bg-[#111722] border-b border-[#232f48] z-10">
        <div className="flex items-center gap-4">
          <div className="size-8 flex items-center justify-center rounded bg-primary text-white">
            <span className="material-symbols-outlined">grid_view</span>
          </div>
          <h2 className="text-lg font-bold leading-tight tracking-[-0.015em]">
            TETRIS <span className="text-primary font-black">PRO</span>
          </h2>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={toggleMute}
            className="flex gap-2 min-w-[40px] cursor-pointer items-center justify-center rounded-lg h-10 w-10 bg-[#1f2937] text-white hover:bg-[#374151] transition-colors"
          >
            <span className="material-symbols-outlined text-lg">
              {isMuted ? 'volume_off' : 'volume_up'}
            </span>
          </button>
          <button 
            onClick={onExit}
            className="flex min-w-[84px] cursor-pointer items-center justify-center rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold leading-normal hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/20"
          >
            <span className="truncate">Exit</span>
          </button>
        </div>
      </header>

      {/* Main Game Area */}
      <main className="flex-1 flex items-center justify-center p-4 lg:p-8 overflow-hidden">
        <div className="flex flex-col md:flex-row gap-8 w-full max-w-6xl h-full items-start justify-center">
          
          {/* Left Column: Hold & Stats */}
          <aside className="hidden md:flex flex-col gap-4 w-64 shrink-0">
            <div className="bg-[#192233] p-5 rounded-xl border border-[#324467] shadow-sm">
              <h3 className="text-[#92a4c9] text-sm font-bold tracking-wider mb-4">HOLD</h3>
              <div className="flex items-center justify-center h-24 bg-[#0f172a] rounded-lg border border-[#232f48] relative overflow-hidden">
                <PiecePreview shape={holdPiece} />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
              <div className="flex flex-col gap-1 rounded-xl p-5 border border-[#324467] bg-[#192233] shadow-sm">
                <div className="flex items-center gap-2 mb-1">
                  <span className="material-symbols-outlined text-primary text-xl">signal_cellular_alt</span>
                  <p className="text-[#92a4c9] text-xs font-bold uppercase tracking-widest">Level</p>
                </div>
                <p className="text-white tracking-light text-3xl font-black leading-tight font-display">
                  {level.toString().padStart(2, '0')}
                </p>
              </div>
              <div className="flex flex-col gap-1 rounded-xl p-5 border border-[#324467] bg-[#192233] shadow-sm">
                <div className="flex items-center gap-2 mb-1">
                  <span className="material-symbols-outlined text-primary text-xl">layers</span>
                  <p className="text-[#92a4c9] text-xs font-bold uppercase tracking-widest">Lines</p>
                </div>
                <p className="text-white tracking-light text-3xl font-black leading-tight font-display">
                  {lines.toString().padStart(2, '0')}
                </p>
              </div>
            </div>

            <div className="mt-auto text-xs text-slate-500 font-mono">
              <div className="flex justify-between py-1"><span>Rotate</span> <span>↑</span></div>
              <div className="flex justify-between py-1"><span>Move</span> <span>← →</span></div>
              <div className="flex justify-between py-1"><span>Soft Drop</span> <span>↓</span></div>
              <div className="flex justify-between py-1"><span>Hard Drop</span> <span>Space</span></div>
              <div className="flex justify-between py-1"><span>Hold</span> <span>C</span></div>
            </div>
          </aside>

          {/* Center Column: Game Grid */}
          <section className="relative h-[80vh] md:h-full max-h-[700px] aspect-[10/20] bg-[#0f172a] rounded-lg shadow-2xl shadow-black/50 border-[6px] border-[#334155] overflow-hidden">
            <TetrisGrid board={board} currentPiece={currentPiece} status={status} />
            
            {/* Status Overlays */}
            <div className="absolute top-4 right-4 px-3 py-1 bg-black/60 backdrop-blur-sm rounded-full border border-white/10 flex items-center gap-2">
              <div className={`size-2 rounded-full ${status === GameStatus.PLAYING ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></div>
              <span className="text-xs font-bold text-white uppercase tracking-wider">
                {status === GameStatus.PLAYING ? 'Active' : status}
              </span>
            </div>

            {status === GameStatus.GAME_OVER && (
              <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center z-50 text-center p-6 backdrop-blur-md">
                <h2 className="text-4xl font-black text-white mb-2">GAME OVER</h2>
                <p className="text-primary text-xl font-bold mb-8">Score: {score.toLocaleString()}</p>
                <button 
                  onClick={reset}
                  className="px-8 py-3 bg-primary text-white font-bold rounded-xl hover:bg-blue-600 transition-all shadow-lg shadow-blue-500/40"
                >
                  Try Again
                </button>
              </div>
            )}

            {status === GameStatus.PAUSED && (
              <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center z-50 text-center p-6 backdrop-blur-[2px]">
                <button 
                  onClick={pauseGame}
                  className="group size-24 bg-primary text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-all"
                >
                  <span className="material-symbols-outlined text-6xl filled">play_arrow</span>
                </button>
                <p className="mt-4 text-white font-bold tracking-widest uppercase">Paused</p>
              </div>
            )}

            {status === GameStatus.IDLE && (
              <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center z-50 text-center p-6">
                <button 
                  onClick={startGame}
                  className="px-8 py-3 bg-primary text-white font-bold rounded-xl hover:bg-blue-600 transition-all shadow-lg"
                >
                  Start Game
                </button>
              </div>
            )}
          </section>

          {/* Right Column: Score & Next */}
          <aside className="flex flex-col gap-4 w-full md:w-64 shrink-0">
            {/* Score Card */}
            <div className="flex flex-col gap-2 rounded-xl p-6 border border-[#324467] bg-[#192233] shadow-lg relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary/10 rounded-full blur-2xl -mr-10 -mt-10 group-hover:bg-primary/20 transition-all"></div>
              <div className="relative z-10">
                <p className="text-[#92a4c9] text-xs font-bold uppercase tracking-widest mb-1">Score</p>
                <p className="text-white text-4xl font-black leading-none font-display tabular-nums">
                  {score.toLocaleString()}
                </p>
              </div>
              <div className="h-px w-full bg-[#324467] my-2"></div>
              <div className="relative z-10">
                <p className="text-[#92a4c9] text-[10px] font-bold uppercase tracking-widest mb-1">Top Score</p>
                <p className="text-slate-400 text-xl font-bold leading-none font-display tabular-nums">
                  {topScore.toLocaleString()}
                </p>
              </div>
            </div>

            {/* Next Pieces */}
            <div className="bg-[#192233] p-5 rounded-xl border border-[#324467] shadow-sm flex-1 max-h-[300px] flex flex-col">
              <h3 className="text-[#92a4c9] text-sm font-bold tracking-wider mb-4">NEXT</h3>
              <div className="flex flex-col items-center gap-4 flex-1 justify-center py-2">
                <div className="scale-100 opacity-100"><PiecePreview shape={nextPieces[0]} /></div>
                <div className="scale-75 opacity-60"><PiecePreview shape={nextPieces[1]} /></div>
                <div className="scale-50 opacity-30"><PiecePreview shape={nextPieces[2]} /></div>
              </div>
            </div>

            {/* Controls */}
            <div className="grid grid-cols-2 gap-3 mt-auto">
              <button 
                onClick={pauseGame}
                className="flex flex-col items-center justify-center gap-1 h-20 rounded-xl bg-[#232f48] hover:bg-[#324467] text-slate-300 transition-all border border-transparent hover:border-slate-500"
              >
                <span className="material-symbols-outlined text-3xl">
                  {status === GameStatus.PAUSED ? 'play_arrow' : 'pause'}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-widest">
                  {status === GameStatus.PAUSED ? 'Resume' : 'Pause'}
                </span>
              </button>
              <button 
                onClick={reset}
                className="flex flex-col items-center justify-center gap-1 h-20 rounded-xl bg-[#232f48] hover:bg-[#324467] text-slate-300 transition-all border border-transparent hover:border-slate-500"
              >
                <span className="material-symbols-outlined text-3xl">refresh</span>
                <span className="text-[10px] font-bold uppercase tracking-widest">Reset</span>
              </button>
              <button 
                onClick={status === GameStatus.PAUSED ? pauseGame : (status === GameStatus.IDLE ? startGame : undefined)}
                className="col-span-2 flex items-center justify-center gap-2 h-12 rounded-xl bg-primary text-white font-bold hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/25 disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={status === GameStatus.PLAYING || status === GameStatus.GAME_OVER}
              >
                <span className="material-symbols-outlined">play_arrow</span>
                Resume Game
              </button>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
};

export default GameScreen;
