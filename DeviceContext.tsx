import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ArrowLeft, Camera, RotateCcw, Trophy } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';

interface NotFoundScreenProps {
  onNavigate: (screen: string) => void;
}

interface GameObject {
  x: number;
  y: number;
  width: number;
  height: number;
}

export function NotFoundScreen({ onNavigate }: NotFoundScreenProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [gameState, setGameState] = useState<'waiting' | 'playing' | 'gameOver'>('waiting');
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    return parseInt(localStorage.getItem('razzi-runner-high-score') || '0');
  });
  
  // Game objects
  const player = useRef<GameObject>({ x: 50, y: 200, width: 40, height: 40 });
  const obstacles = useRef<GameObject[]>([]);
  const ground = useRef(250);
  const velocity = useRef({ x: 0, y: 0 });
  const gameSpeed = useRef(4);
  const jumpForce = useRef(-12);
  const gravity = useRef(0.6);
  const isJumping = useRef(false);
  const animationId = useRef<number>();
  const lastObstacleTime = useRef(0);

  // Game loop
  const gameLoop = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw ground
    ctx.fillStyle = '#E5E7EB';
    ctx.fillRect(0, ground.current, canvas.width, canvas.height - ground.current);
    
    // Draw clouds in background
    ctx.fillStyle = '#F3F4F6';
    for (let i = 0; i < 3; i++) {
      const x = (Date.now() * 0.02 + i * 150) % (canvas.width + 100) - 50;
      drawCloud(ctx, x, 50 + i * 20);
    }
    
    // Update player physics
    if (gameState === 'playing') {
      velocity.current.y += gravity.current;
      player.current.y += velocity.current.y;
      
      // Ground collision
      if (player.current.y >= ground.current - player.current.height) {
        player.current.y = ground.current - player.current.height;
        velocity.current.y = 0;
        isJumping.current = false;
      }
      
      // Update obstacles
      obstacles.current.forEach((obstacle, index) => {
        obstacle.x -= gameSpeed.current;
        if (obstacle.x + obstacle.width < 0) {
          obstacles.current.splice(index, 1);
          setScore(prev => prev + 10);
        }
      });
      
      // Spawn new obstacles
      const now = Date.now();
      if (now - lastObstacleTime.current > 1500 + Math.random() * 1000) {
        obstacles.current.push({
          x: canvas.width,
          y: ground.current - 30,
          width: 25,
          height: 30
        });
        lastObstacleTime.current = now;
      }
      
      // Check collisions
      obstacles.current.forEach(obstacle => {
        if (checkCollision(player.current, obstacle)) {
          setGameState('gameOver');
          if (score > highScore) {
            setHighScore(score);
            localStorage.setItem('razzi-runner-high-score', score.toString());
          }
        }
      });
      
      // Increase speed gradually
      gameSpeed.current = Math.min(4 + score * 0.01, 8);
    }
    
    // Draw player (cute camera)
    drawCamera(ctx, player.current.x, player.current.y);
    
    // Draw obstacles (tripods)
    obstacles.current.forEach(obstacle => {
      drawTripod(ctx, obstacle.x, obstacle.y);
    });
    
    // Draw score
    ctx.fillStyle = '#000';
    ctx.font = 'bold 20px Inter';
    ctx.fillText(`Score: ${score}`, 20, 40);
    ctx.fillText(`Best: ${highScore}`, 20, 65);
    
    // Continue game loop
    if (gameState === 'playing') {
      animationId.current = requestAnimationFrame(gameLoop);
    }
  }, [gameState, score, highScore]);
  
  // Drawing functions
  const drawCamera = (ctx: CanvasRenderingContext2D, x: number, y: number) => {
    // Camera body
    ctx.fillStyle = '#00FFCC';
    ctx.fillRect(x + 5, y + 10, 30, 20);
    
    // Camera lens
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.arc(x + 20, y + 20, 8, 0, Math.PI * 2);
    ctx.fill();
    
    // Lens highlight
    ctx.fillStyle = '#FFF';
    ctx.beginPath();
    ctx.arc(x + 18, y + 18, 3, 0, Math.PI * 2);
    ctx.fill();
    
    // Flash
    ctx.fillStyle = '#FFF';
    ctx.fillRect(x + 8, y + 5, 6, 4);
    
    // Legs (when jumping, show motion lines)
    if (isJumping.current) {
      ctx.strokeStyle = '#00FFCC';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x - 5, y + 35);
      ctx.lineTo(x + 10, y + 25);
      ctx.moveTo(x + 30, y + 25);
      ctx.lineTo(x + 45, y + 35);
      ctx.stroke();
    }
  };
  
  const drawTripod = (ctx: CanvasRenderingContext2D, x: number, y: number) => {
    // Tripod legs
    ctx.strokeStyle = '#4B5563';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x + 12, y + 30);
    ctx.lineTo(x + 5, y + 50);
    ctx.moveTo(x + 12, y + 30);
    ctx.lineTo(x + 12, y + 50);
    ctx.moveTo(x + 12, y + 30);
    ctx.lineTo(x + 19, y + 50);
    ctx.stroke();
    
    // Camera mount
    ctx.fillStyle = '#6B7280';
    ctx.fillRect(x + 8, y, 8, 30);
  };
  
  const drawCloud = (ctx: CanvasRenderingContext2D, x: number, y: number) => {
    ctx.beginPath();
    ctx.arc(x, y, 15, 0, Math.PI * 2);
    ctx.arc(x + 20, y, 20, 0, Math.PI * 2);
    ctx.arc(x + 40, y, 15, 0, Math.PI * 2);
    ctx.fill();
  };
  
  // Collision detection
  const checkCollision = (rect1: GameObject, rect2: GameObject) => {
    return rect1.x < rect2.x + rect2.width &&
           rect1.x + rect1.width > rect2.x &&
           rect1.y < rect2.y + rect2.height &&
           rect1.y + rect1.height > rect2.y;
  };
  
  // Jump function
  const jump = useCallback(() => {
    if (!isJumping.current && gameState === 'playing') {
      velocity.current.y = jumpForce.current;
      isJumping.current = true;
    }
  }, [gameState]);
  
  // Start game
  const startGame = useCallback(() => {
    setGameState('playing');
    setScore(0);
    player.current = { x: 50, y: 200, width: 40, height: 40 };
    obstacles.current = [];
    velocity.current = { x: 0, y: 0 };
    gameSpeed.current = 4;
    isJumping.current = false;
    lastObstacleTime.current = Date.now();
    animationId.current = requestAnimationFrame(gameLoop);
  }, [gameLoop]);
  
  // Reset game
  const resetGame = useCallback(() => {
    setGameState('waiting');
    if (animationId.current) {
      cancelAnimationFrame(animationId.current);
    }
  }, []);
  
  // Keyboard controls
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'ArrowUp') {
        e.preventDefault();
        if (gameState === 'waiting') {
          startGame();
        } else if (gameState === 'playing') {
          jump();
        } else if (gameState === 'gameOver') {
          resetGame();
        }
      }
    };
    
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [gameState, startGame, jump, resetGame]);
  
  // Cleanup animation on unmount
  useEffect(() => {
    return () => {
      if (animationId.current) {
        cancelAnimationFrame(animationId.current);
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="px-4 pt-12 pb-4 bg-background border-b border-border">
        <div className="flex items-center justify-between">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onNavigate('home')}
            className="rounded-full"
          >
            <ArrowLeft size={24} />
          </Button>
          <h1 className="text-lg font-semibold">404 - Page Not Found</h1>
          <div className="w-10" />
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-4 py-8">
        {/* 404 Message */}
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">📸</div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Oops! Page Not Found</h1>
          <p className="text-muted-foreground mb-6">
            This feature is still being developed. While you wait, enjoy our mini photo-runner game!
          </p>
        </div>

        {/* Game Area */}
        <Card className="p-6 w-full max-w-md">
          <div className="text-center mb-4">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Camera className="text-olo" size={20} />
              <h2 className="text-xl font-semibold">Razzi Runner</h2>
            </div>
            <p className="text-sm text-muted-foreground">
              Help the camera jump over obstacles!
            </p>
          </div>

          <div className="relative">
            <canvas
              ref={canvasRef}
              width={400}
              height={300}
              className="w-full border border-border rounded-lg bg-gradient-to-b from-blue-50 to-blue-100 dark:from-gray-800 dark:to-gray-900"
              onClick={gameState === 'waiting' ? startGame : gameState === 'playing' ? jump : resetGame}
            />
            
            {/* Game UI Overlay */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              {gameState === 'waiting' && (
                <div className="text-center bg-background/90 p-4 rounded-lg">
                  <Camera className="text-olo mx-auto mb-2" size={32} />
                  <p className="font-semibold mb-1">Ready to Run?</p>
                  <p className="text-xs text-muted-foreground">Press SPACE or tap to start</p>
                </div>
              )}
              
              {gameState === 'gameOver' && (
                <div className="text-center bg-background/90 p-4 rounded-lg">
                  <div className="text-2xl mb-2">💥</div>
                  <p className="font-semibold mb-1">Game Over!</p>
                  <p className="text-sm mb-2">Score: {score}</p>
                  {score === highScore && score > 0 && (
                    <div className="flex items-center justify-center gap-1 text-yellow-500 mb-2">
                      <Trophy size={16} />
                      <span className="text-xs">New High Score!</span>
                    </div>
                  )}
                  <p className="text-xs text-muted-foreground">Press SPACE or tap to restart</p>
                </div>
              )}
            </div>
          </div>

          {/* Controls */}
          <div className="mt-4 space-y-2">
            <div className="flex gap-2">
              {gameState === 'waiting' && (
                <Button
                  onClick={startGame}
                  className="flex-1 bg-olo hover:bg-olo/90 text-black font-semibold"
                >
                  Start Game
                </Button>
              )}
              
              {gameState === 'playing' && (
                <Button
                  onClick={jump}
                  className="flex-1 bg-olo hover:bg-olo/90 text-black font-semibold"
                >
                  Jump!
                </Button>
              )}
              
              {gameState === 'gameOver' && (
                <Button
                  onClick={resetGame}
                  className="flex-1 bg-olo hover:bg-olo/90 text-black font-semibold"
                >
                  <RotateCcw size={16} className="mr-2" />
                  Play Again
                </Button>
              )}
            </div>
            
            <div className="text-xs text-center text-muted-foreground">
              Use SPACEBAR or ↑ arrow to jump
            </div>
          </div>
        </Card>

        {/* Navigation */}
        <div className="mt-8 space-y-3 w-full max-w-md">
          <Button
            onClick={() => onNavigate('home')}
            variant="outline"
            className="w-full"
          >
            Back to Home
          </Button>
          
          <div className="text-center">
            <p className="text-xs text-muted-foreground">
              Feature coming soon! Follow us for updates.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}