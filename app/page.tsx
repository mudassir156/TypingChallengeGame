'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { WordList } from '@/components/WordList';
import { TypingInput } from '@/components/TypingInput';
import { Timer } from '@/components/Timer';
import { Score } from '@/components/Score';
import { Results } from '@/components/Results';
import { Leaderboard } from '@/components/Leaderboard';
import { useTypingGame } from '@/hooks/useTypingGame';
import { useLeaderboard } from '@/hooks/useLeaderboard';
import { Play, Pause, Square, RotateCcw } from 'lucide-react';

function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ['#00d4ff', '#a855f7', '#00ff88'];
    const particles = Array.from({ length: 60 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.3,
      vy: -Math.random() * 0.4 - 0.1,
      size: Math.random() * 1.5 + 0.5,
      opacity: Math.random() * 0.4 + 0.1,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));
    let raf: number;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.opacity;
        ctx.fill();
        p.x += p.vx; p.y += p.vy;
        if (p.y < -5) { p.y = canvas.height + 5; p.x = Math.random() * canvas.width; }
        if (p.x < -5) p.x = canvas.width + 5;
        if (p.x > canvas.width + 5) p.x = -5;
      });
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(draw);
    };
    draw();
    const onResize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    window.addEventListener('resize', onResize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', onResize); };
  }, []);
  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none" style={{ zIndex: 0, opacity: 0.6 }} />;
}

function CyberButton({ onClick, children, variant = 'cyan', icon }: {
  onClick: () => void; children: React.ReactNode; variant?: 'cyan'|'violet'|'red'|'ghost'; icon?: React.ReactNode;
}) {
  const s = {
    cyan:   { bg: 'rgba(0,212,255,0.08)',   border: 'rgba(0,212,255,0.4)',   color: '#00d4ff', glow: 'rgba(0,212,255,0.4)' },
    violet: { bg: 'rgba(168,85,247,0.08)',  border: 'rgba(168,85,247,0.4)',  color: '#a855f7', glow: 'rgba(168,85,247,0.4)' },
    red:    { bg: 'rgba(239,68,68,0.08)',   border: 'rgba(239,68,68,0.4)',   color: '#ef4444', glow: 'rgba(239,68,68,0.4)' },
    ghost:  { bg: 'rgba(255,255,255,0.04)', border: 'rgba(255,255,255,0.1)', color: 'rgba(226,232,240,0.6)', glow: 'rgba(255,255,255,0.15)' },
  }[variant];
  return (
    <motion.button onClick={onClick} whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
      className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold uppercase"
      style={{ fontFamily:'var(--font-display)', background:s.bg, border:`1px solid ${s.border}`, color:s.color, letterSpacing:'0.12em' }}
      onMouseEnter={e=>(e.currentTarget.style.boxShadow=`0 0 18px ${s.glow}`)}
      onMouseLeave={e=>(e.currentTarget.style.boxShadow='none')}
    >{icon}{children}</motion.button>
  );
}

export default function Home() {
  const { gameState, startGame, pauseGame, resumeGame, endGame, handleWordComplete, handleInputChange, resetGame, GAME_DURATION } = useTypingGame();
  const { scores, addScore } = useLeaderboard();

  const saveScore = () => {
    if (gameState.totalWords > 0 && gameState.wpm > 0)
      addScore({ wpm: gameState.wpm, accuracy: gameState.accuracy, wordsTyped: gameState.totalWords });
  };
  const handleRestart = () => startGame();
  const handleHome = () => resetGame();
  const handleTimeUp = () => saveScore();
  const handleEndGame = () => { endGame(); saveScore(); };
  const isActiveOrPaused = gameState.isGameActive || gameState.isPaused;

  return (
    <main className="relative min-h-screen overflow-x-hidden" style={{ background: '#080b10' }}>
      {/* Backgrounds */}
      <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 0 }}>
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 50%, transparent 40%, rgba(8,11,16,0.8) 100%)' }} />
        <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(rgba(0,212,255,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(0,212,255,0.04) 1px,transparent 1px)', backgroundSize: '60px 60px' }} />
        <div className="absolute top-0 left-0 right-0 h-64" style={{ background: 'linear-gradient(to bottom,rgba(0,212,255,0.04),transparent)' }} />
      </div>
      <ParticleCanvas />

      <div className="relative z-10 container mx-auto max-w-5xl px-4 py-8 md:py-12">

        {/* Header */}
        <motion.div className="text-center mb-10 md:mb-14" initial={{ opacity:0,y:-20 }} animate={{ opacity:1,y:0 }} transition={{ duration:0.6 }}>
          <div className="inline-block relative">
            <motion.div className="absolute -inset-4 rounded-xl pointer-events-none" animate={{ opacity:[0.3,0.6,0.3] }} transition={{ duration:3,repeat:Infinity }}
              style={{ background:'radial-gradient(ellipse,rgba(0,212,255,0.08),transparent 70%)' }} />
            <h1 className="text-4xl md:text-6xl font-black tracking-wider relative"
              style={{ fontFamily:'var(--font-display)', background:'linear-gradient(135deg,#00d4ff 0%,#a855f7 50%,#00d4ff 100%)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text', filter:'drop-shadow(0 0 30px rgba(0,212,255,0.3))' }}>
              TYPEX
            </h1>
          </div>
          <motion.p initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.4 }}
            className="mt-2 text-xs tracking-[0.4em] uppercase"
            style={{ fontFamily:'var(--font-mono)', color:'rgba(0,212,255,0.4)' }}>
            speed typing protocol
          </motion.p>
        </motion.div>

        {/* START SCREEN */}
        <AnimatePresence>
          {!isActiveOrPaused && !gameState.isGameOver && (
            <motion.div key="start" initial={{ opacity:0,scale:0.95 }} animate={{ opacity:1,scale:1 }} exit={{ opacity:0,scale:0.95 }} transition={{ duration:0.4 }} className="flex flex-col items-center gap-10">
              <div className="relative rounded-xl p-8 md:p-12 text-center max-w-md w-full"
                style={{ background:'rgba(13,17,23,0.9)', border:'1px solid rgba(0,212,255,0.2)' }}>
                <div className="absolute top-0 left-0 right-0 h-[1px]" style={{ background:'linear-gradient(90deg,transparent,#00d4ff,#a855f7,transparent)' }} />
                <div className="absolute top-0 left-0 w-4 h-4" style={{ borderTop:'2px solid #00d4ff', borderLeft:'2px solid #00d4ff' }} />
                <div className="absolute top-0 right-0 w-4 h-4" style={{ borderTop:'2px solid #00d4ff', borderRight:'2px solid #00d4ff' }} />
                <div className="absolute bottom-0 left-0 w-4 h-4" style={{ borderBottom:'2px solid #a855f7', borderLeft:'2px solid #a855f7' }} />
                <div className="absolute bottom-0 right-0 w-4 h-4" style={{ borderBottom:'2px solid #a855f7', borderRight:'2px solid #a855f7' }} />
                <motion.div
                  animate={{ y:[0,-10,0], filter:['drop-shadow(0 0 10px rgba(0,212,255,0.4))','drop-shadow(0 0 25px rgba(0,212,255,0.8))','drop-shadow(0 0 10px rgba(0,212,255,0.4))'] }}
                  transition={{ duration:2.5, repeat:Infinity }} className="text-5xl md:text-6xl mb-6">⌨️</motion.div>
                <h2 className="text-xl md:text-2xl font-bold mb-2 tracking-wider" style={{ fontFamily:'var(--font-display)', color:'#e2e8f0' }}>Ready to Type?</h2>
                <p className="text-sm" style={{ fontFamily:'var(--font-mono)', color:'rgba(107,114,128,0.9)' }}>
                  You have <span style={{ color:'#00d4ff', textShadow:'0 0 8px rgba(0,212,255,0.8)' }}>{GAME_DURATION}s</span> to type as many words as possible.
                </p>
                <motion.button onClick={startGame} whileHover={{ scale:1.04 }} whileTap={{ scale:0.96 }}
                  className="mt-8 w-full flex items-center justify-center gap-3 py-4 rounded-lg font-black text-sm uppercase"
                  style={{ fontFamily:'var(--font-display)', background:'linear-gradient(135deg,rgba(0,212,255,0.15),rgba(168,85,247,0.15))', border:'1px solid rgba(0,212,255,0.5)', color:'#00d4ff', letterSpacing:'0.2em' }}
                  onMouseEnter={e=>(e.currentTarget.style.boxShadow='0 0 30px rgba(0,212,255,0.4),0 0 60px rgba(0,212,255,0.1)')}
                  onMouseLeave={e=>(e.currentTarget.style.boxShadow='none')}>
                  <Play className="w-5 h-5" /> Initialize
                </motion.button>
              </div>
              <motion.div className="w-full" initial={{ opacity:0,y:20 }} animate={{ opacity:1,y:0 }} transition={{ delay:0.3 }}>
                <Leaderboard scores={scores} />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ACTIVE / PAUSED */}
        <AnimatePresence>
          {isActiveOrPaused && (
            <motion.div key="game" initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }} className="space-y-6">
              <div className="flex flex-col items-center gap-5">
                <Timer duration={GAME_DURATION} isRunning={gameState.isGameActive} onTimeUp={handleTimeUp} gameKey={gameState.gameKey} />
                <div className="flex gap-2 flex-wrap justify-center">
                  {gameState.isGameActive
                    ? <CyberButton onClick={pauseGame} variant="cyan" icon={<Pause className="w-3.5 h-3.5" />}>Pause</CyberButton>
                    : <CyberButton onClick={resumeGame} variant="cyan" icon={<Play className="w-3.5 h-3.5" />}>Resume</CyberButton>}
                  <CyberButton onClick={handleEndGame} variant="red" icon={<Square className="w-3.5 h-3.5" />}>End Game</CyberButton>
                  <CyberButton onClick={handleRestart} variant="ghost" icon={<RotateCcw className="w-3.5 h-3.5" />}>Restart</CyberButton>
                </div>
              </div>
              <Score wordsTyped={gameState.totalWords} correctWords={gameState.correctWords} wpm={gameState.wpm} isGameActive={gameState.isGameActive} />
              <div className="relative">
                <WordList words={gameState.words} currentWordIndex={gameState.currentWordIndex} userInput={gameState.userInput} />
                <AnimatePresence>
                  {gameState.isPaused && (
                    <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
                      className="absolute inset-0 rounded-lg flex items-center justify-center z-20"
                      style={{ background:'rgba(8,11,16,0.85)', backdropFilter:'blur(6px)' }}>
                      <div className="text-center space-y-2">
                        <motion.div animate={{ scale:[1,1.1,1] }} transition={{ duration:1.5,repeat:Infinity }} className="text-4xl">⏸</motion.div>
                        <p className="text-lg font-bold tracking-widest uppercase" style={{ fontFamily:'var(--font-display)', color:'#00d4ff' }}>Paused</p>
                        <p className="text-xs tracking-wider" style={{ fontFamily:'var(--font-mono)', color:'rgba(107,114,128,0.7)' }}>press resume to continue</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              <TypingInput value={gameState.userInput} onChange={handleInputChange} onComplete={handleWordComplete}
                disabled={!gameState.isGameActive} placeholder={gameState.isPaused ? '// game paused' : '// start typing...'}
                autoFocus={gameState.isGameActive} />
              <div className="relative h-1 rounded-full overflow-hidden" style={{ background:'rgba(0,212,255,0.06)' }}>
                <motion.div className="h-full rounded-full" style={{ background:'linear-gradient(90deg,#00d4ff,#a855f7)' }}
                  animate={{ width:`${(gameState.currentWordIndex/gameState.words.length)*100}%` }}
                  transition={{ type:'spring', stiffness:60 }} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* RESULTS */}
        <AnimatePresence>
          {gameState.isGameOver && (
            <motion.div key="results" initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }} className="space-y-6">
              <Results wpm={gameState.wpm} accuracy={gameState.accuracy} wordsTyped={gameState.totalWords}
                correctWords={gameState.correctWords} mistakes={gameState.totalWords-gameState.correctWords}
                isNewHighScore={gameState.isNewHighScore} onRestart={handleRestart} onHome={handleHome} />
              <motion.div initial={{ opacity:0,y:20 }} animate={{ opacity:1,y:0 }} transition={{ delay:0.5 }}>
                <Leaderboard scores={scores} />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <motion.footer className="relative z-10 border-t py-5 text-center text-xs tracking-widest uppercase"
        style={{ borderColor:'rgba(0,212,255,0.08)', fontFamily:'var(--font-mono)', color:'rgba(107,114,128,0.4)' }}
        initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:1 }}>
        typex © 2026 · speed typing protocol
      </motion.footer>
    </main>
  );
}