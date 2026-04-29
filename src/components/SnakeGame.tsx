import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';

const GRID_SIZE = 20;
const CELL_SIZE = 20; // 20x20px cells -> 400x400px board

type Point = { x: number; y: number };

const getRandomFood = (snake: Point[]): Point => {
  let newFood: Point;
  while (true) {
    newFood = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };
    // eslint-disable-next-line no-loop-func
    if (!snake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
      break;
    }
  }
  return newFood;
};

export function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>([
    { x: 10, y: 10 },
    { x: 9, y: 10 },
    { x: 8, y: 10 },
  ]);
  const [food, setFood] = useState<Point>({ x: 15, y: 10 });
  const [dir, setDir] = useState<Point>({ x: 1, y: 0 });
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  const dirRef = useRef(dir);
  const hasTurnedIdRef = useRef(false); // To block multiple turns in one tick

  useEffect(() => {
    dirRef.current = dir;
  }, [dir]);

  // Handle keyboard input
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Prevent default scrolling for arrow keys and space
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }

      if (e.key === ' ' && hasStarted && !gameOver) {
        setIsPaused(p => !p);
        return;
      }

      if (hasTurnedIdRef.current || isPaused || gameOver) return;

      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (dirRef.current.y === 0) {
            setDir({ x: 0, y: -1 });
            hasTurnedIdRef.current = true;
            if (!hasStarted) setHasStarted(true);
          }
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (dirRef.current.y === 0) {
            setDir({ x: 0, y: 1 });
            hasTurnedIdRef.current = true;
            if (!hasStarted) setHasStarted(true);
          }
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (dirRef.current.x === 0) {
            setDir({ x: -1, y: 0 });
            hasTurnedIdRef.current = true;
            if (!hasStarted) setHasStarted(true);
          }
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (dirRef.current.x === 0) {
            setDir({ x: 1, y: 0 });
            hasTurnedIdRef.current = true;
            if (!hasStarted) setHasStarted(true);
          }
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameOver, isPaused, hasStarted]);

  const resetGame = () => {
    const initialSnake = [
      { x: 10, y: 10 },
      { x: 9, y: 10 },
      { x: 8, y: 10 },
    ];
    setSnake(initialSnake);
    setDir({ x: 1, y: 0 });
    dirRef.current = { x: 1, y: 0 };
    setScore(0);
    setGameOver(false);
    setHasStarted(false);
    setFood(getRandomFood(initialSnake));
    setIsPaused(false);
  };

  // Game Loop
  useEffect(() => {
    if (gameOver || isPaused || !hasStarted) return;

    const moveSnake = () => {
      setSnake(prevSnake => {
        const head = prevSnake[0];
        const newHead = {
          x: head.x + dirRef.current.x,
          y: head.y + dirRef.current.y,
        };

        // Collision with walls
        if (
          newHead.x < 0 ||
          newHead.x >= GRID_SIZE ||
          newHead.y < 0 ||
          newHead.y >= GRID_SIZE
        ) {
          setGameOver(true);
          return prevSnake;
        }

        // Collision with self
        if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
          setGameOver(true);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        // Check if food eaten
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(s => s + 10);
          setFood(getRandomFood(newSnake));
        } else {
          newSnake.pop(); // Remove tail
        }

        hasTurnedIdRef.current = false;
        return newSnake;
      });
    };

    // Increase speed slightly as score increases (max speed capped)
    const speed = Math.max(50, 150 - Math.floor(score / 50) * 8);
    const intervalId = setInterval(moveSnake, speed);
    return () => clearInterval(intervalId);
  }, [food, gameOver, isPaused, hasStarted, score]);

  return (
    <div className="flex flex-col items-center">
      <div className="mb-4 flex gap-8 items-center text-cyan-400 font-bold text-2xl drop-shadow-[0_0_10px_rgba(6,182,212,0.8)]">
        <div>SCORE: {score.toString().padStart(4, '0')}</div>
      </div>

      <div
        className="relative bg-slate-950/80 backdrop-blur-sm border-2 border-cyan-500 rounded-sm shadow-[0_0_30px_rgba(6,182,212,0.3)] overflow-hidden"
        style={{ width: GRID_SIZE * CELL_SIZE, height: GRID_SIZE * CELL_SIZE }}
      >
        {/* Grid Lines */}
        <div 
          className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.05)_1px,transparent_1px)]" 
          style={{ backgroundSize: `${CELL_SIZE}px ${CELL_SIZE}px` }}
        />

        {/* Snake */}
        {snake.map((segment, index) => (
          <div
            key={`${segment.x}-${segment.y}-${index}`}
            className={`absolute rounded-sm ${
              index === 0 
                ? 'bg-cyan-300 z-10 shadow-[0_0_15px_rgba(103,232,249,1)]' 
                : 'bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.8)]'
            }`}
            style={{
              width: CELL_SIZE - 2, // -2 for slight gap
              height: CELL_SIZE - 2,
              left: segment.x * CELL_SIZE + 1,
              top: segment.y * CELL_SIZE + 1,
            }}
          />
        ))}

        {/* Food */}
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ repeat: Infinity, duration: 1 }}
          className="absolute bg-pink-500 rounded-full shadow-[0_0_15px_rgba(236,72,153,1)] z-0"
          style={{
            width: CELL_SIZE - 4,
            height: CELL_SIZE - 4,
            left: food.x * CELL_SIZE + 2,
            top: food.y * CELL_SIZE + 2,
          }}
        />

        {/* Game Over Overlay */}
        {gameOver && (
          <div className="absolute inset-0 bg-slate-950/80 flex flex-col items-center justify-center z-20 backdrop-blur-sm">
            <div className="text-pink-500 font-bold text-4xl mb-4 drop-shadow-[0_0_15px_rgba(236,72,153,0.8)] tracking-widest text-center px-4">
              SYSTEM<br/>FAILURE
            </div>
            <button
              onClick={resetGame}
              className="px-6 py-2 bg-transparent border-2 border-cyan-500 text-cyan-400 font-bold rounded-md hover:bg-cyan-500 hover:text-slate-900 transition-colors shadow-[0_0_10px_rgba(6,182,212,0.8)] hover:shadow-[0_0_20px_rgba(6,182,212,1)]"
            >
              REBOOT
            </button>
          </div>
        )}

        {/* Start Overlay */}
        {!hasStarted && !gameOver && (
          <div className="absolute inset-0 flex flex-col items-center justify-center z-20">
            <div className="text-cyan-400 font-bold text-lg text-center animate-pulse bg-slate-950/70 border border-cyan-500/30 px-6 py-3 rounded-md drop-shadow-[0_0_10px_rgba(6,182,212,0.8)] backdrop-blur-sm">
              PRESS ARROW KEYS<br/>TO INITIATE
            </div>
          </div>
        )}

        {/* Pause Overlay */}
        {isPaused && hasStarted && !gameOver && (
          <div className="absolute inset-0 bg-slate-950/50 flex flex-col items-center justify-center z-20 backdrop-blur-md">
            <div className="text-yellow-400 font-bold text-3xl tracking-widest drop-shadow-[0_0_15px_rgba(250,204,21,0.8)]">
              PAUSED
            </div>
          </div>
        )}
      </div>
      
      <div className="mt-4 text-cyan-500/60 text-sm tracking-wider uppercase font-semibold">
        [ Arrows / WASD: Move ] &nbsp; [ Space: Pause ]
      </div>
    </div>
  );
}
