import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, RotateCcw, Navigation, Cpu, Target, Zap, Activity, Info, MousePointer2 } from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';
import { NeonButton } from '../components/ui/NeonButton';
import clsx from 'clsx';
import { bfs, dfs, dijkstra, astar, getNodesInShortestPathOrder } from '../algorithms/pathfinding/index';

const START_NODE_ROW = 8;
const START_NODE_COL = 6;
const FINISH_NODE_ROW = 8;
const FINISH_NODE_COL = 22;

const createNode = (col, row) => ({
  col,
  row,
  isStart: row === START_NODE_ROW && col === START_NODE_COL,
  isFinish: row === FINISH_NODE_ROW && col === FINISH_NODE_COL,
  distance: Infinity,
  isVisited: false,
  isWall: false,
  isPath: false,
  previousNode: null,
});

const getInitialGrid = (rows = 15, cols = 30) => {
  const grid = [];
  for (let row = 0; row < rows; row++) {
    const currentRow = [];
    for (let col = 0; col < cols; col++) {
      currentRow.push(createNode(col, row));
    }
    grid.push(currentRow);
  }
  return grid;
};

export default function PathfindingVisualizer() {
  const [grid, setGrid] = useState([]);
  const [mouseIsPressed, setMouseIsPressed] = useState(false);
  const [algorithm, setAlgorithm] = useState('dijkstra');
  const [isPlaying, setIsPlaying] = useState(false);
  const [mode, setMode] = useState('wall'); // 'wall', 'start', 'end'
  const [startNodeInfo, setStartNodeInfo] = useState({row: START_NODE_ROW, col: START_NODE_COL});
  const [finishNodeInfo, setFinishNodeInfo] = useState({row: FINISH_NODE_ROW, col: FINISH_NODE_COL});

  useEffect(() => {
    setGrid(getInitialGrid());
  }, []);

  const algorithmInfo = {
    dijkstra: { title: "Dijkstra's", complexity: 'O(E + V log V)', desc: 'Guarantees the shortest path.' },
    astar: { title: 'A* Search', complexity: 'O(E)', desc: 'Uses heuristics for speed.' },
    bfs: { title: 'BFS', complexity: 'O(V + E)', desc: 'Shortest path on unweighted graphs.' },
    dfs: { title: 'DFS', complexity: 'O(V + E)', desc: 'Does not guarantee shortest path.' },
  };

  const handleMouseDown = (row, col) => {
    if (isPlaying) return;
    setMouseIsPressed(true);
    updateGridState(row, col);
  };

  const handleMouseEnter = (row, col) => {
    if (!mouseIsPressed || isPlaying) return;
    updateGridState(row, col);
  };

  const updateGridState = (row, col) => {
    if (mode === 'wall') {
      setGrid(prev => getNewGridWithWallToggled(prev, row, col));
    } else if (mode === 'start') {
      setGrid(prev => getNewGridWithStartToggled(prev, row, col));
      setStartNodeInfo({row, col});
    } else if (mode === 'end') {
      setGrid(prev => getNewGridWithFinishToggled(prev, row, col));
      setFinishNodeInfo({row, col});
    }
  };

  const resetGrid = () => {
    if (isPlaying) return;
    const newGrid = getInitialGrid();
    newGrid[START_NODE_ROW][START_NODE_COL].isStart = false;
    newGrid[FINISH_NODE_ROW][FINISH_NODE_COL].isFinish = false;
    newGrid[startNodeInfo.row][startNodeInfo.col].isStart = true;
    newGrid[finishNodeInfo.row][finishNodeInfo.col].isFinish = true;
    setGrid(newGrid);
  };

  const visualizeAlgorithm = async () => {
    if (isPlaying) return;
    setIsPlaying(true);
    
    const newGrid = grid.map(row => row.map(node => ({
      ...node, isVisited: false, isPath: false, distance: Infinity, previousNode: null
    })));
    setGrid(newGrid);

    const startNode = newGrid[startNodeInfo.row][startNodeInfo.col];
    const finishNode = newGrid[finishNodeInfo.row][finishNodeInfo.col];

    let generator;
    if (algorithm === 'dijkstra') generator = dijkstra(newGrid, startNode, finishNode);
    else if (algorithm === 'bfs') generator = bfs(newGrid, startNode, finishNode);
    else if (algorithm === 'dfs') generator = dfs(newGrid, startNode, finishNode);
    else if (algorithm === 'astar') generator = astar(newGrid, startNode, finishNode);

    const animate = async () => {
      while (true) {
        const { value, done } = generator.next();
        if (done) break;
        if (value.type === 'visit') {
          setGrid(prev => {
            const nextGrid = [...prev];
            nextGrid[value.node.row] = [...nextGrid[value.node.row]];
            nextGrid[value.node.row][value.node.col] = { ...value.node, isVisited: true };
            return nextGrid;
          });
          await new Promise(r => setTimeout(r, 5));
        }
      }

      const pathGenerator = getNodesInShortestPathOrder(finishNode);
      while (true) {
        const { value, done } = pathGenerator.next();
        if (done) break;
        if (value && value.type === 'path') {
          setGrid(prev => {
            const nextGrid = [...prev];
            nextGrid[value.node.row] = [...nextGrid[value.node.row]];
            nextGrid[value.node.row][value.node.col] = { ...value.node, isPath: true };
            return nextGrid;
          });
          await new Promise(r => setTimeout(r, 20));
        }
      }
      setIsPlaying(false);
    };

    animate();
  };

  return (
    <div className="flex flex-col h-full gap-8 pb-32 lg:pb-0">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2 text-primary">
            <Activity size={18} />
            <span className="text-xs font-bold uppercase tracking-widest">Grid Optimization</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-bold tracking-tight text-white">
            Pathfinding <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Visualizer</span>
          </h1>
        </div>

        <GlassCard className="!p-3 flex items-center gap-4 border-secondary/20">
          <div className="flex flex-col">
            <span className="text-[10px] text-muted font-bold uppercase tracking-tighter">Algorithm</span>
            <span className="text-sm text-secondary font-mono font-bold">{algorithmInfo[algorithm].title}</span>
          </div>
          <div className="w-[1px] h-8 bg-white/10" />
          <div className="flex flex-col">
            <span className="text-[10px] text-muted font-bold uppercase tracking-tighter">Big O</span>
            <span className="text-sm text-accent font-mono font-bold">{algorithmInfo[algorithm].complexity}</span>
          </div>
        </GlassCard>
      </header>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col gap-6">
        <div className="flex-1 relative flex items-center justify-center" onMouseLeave={() => setMouseIsPressed(false)}>
          <GlassCard className="!p-0 border-white/5 shadow-2xl overflow-hidden bg-background">
            <div className="flex flex-col">
              {grid.map((row, rowIdx) => (
                <div key={rowIdx} className="flex">
                  {row.map((node, nodeIdx) => {
                    const { row, col, isFinish, isStart, isWall, isVisited, isPath } = node;
                    return (
                      <div
                        key={`${row}-${col}`}
                        onMouseDown={() => handleMouseDown(row, col)}
                        onMouseEnter={() => handleMouseEnter(row, col)}
                        onMouseUp={() => setMouseIsPressed(false)}
                        className={clsx(
                          'w-6 h-6 sm:w-8 sm:h-8 border-[0.5px] border-white/5 transition-all duration-300 relative group cursor-crosshair',
                          isWall && 'bg-surface scale-90 rounded-sm shadow-inner',
                          isVisited && !isPath && 'bg-primary/20 scale-95 border-primary/10',
                          isPath && 'bg-secondary z-10 shadow-[0_0_15px_rgba(168,85,247,0.8)] scale-100 rounded-[2px]'
                        )}
                      >
                        {isStart && (
                          <div className="absolute inset-0 z-20 flex items-center justify-center bg-success shadow-[0_0_20px_rgba(34,197,94,0.8)] scale-110 rounded-sm">
                            <Navigation size={14} className="text-white fill-white rotate-45" />
                          </div>
                        )}
                        {isFinish && (
                          <div className="absolute inset-0 z-20 flex items-center justify-center bg-error shadow-[0_0_20px_rgba(239,68,68,0.8)] scale-110 rounded-sm">
                            <Target size={14} className="text-white" />
                          </div>
                        )}
                        {!isWall && !isStart && !isFinish && !isVisited && (
                          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-primary/10 transition-opacity" />
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* AI Control Panel */}
        <div className="fixed bottom-24 lg:bottom-12 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2rem)] max-w-4xl lg:relative lg:bottom-0 lg:left-0 lg:translate-x-0 lg:w-full">
          <GlassCard className="!p-4 lg:!p-6 border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
            <div className="flex flex-col lg:flex-row items-center gap-6">
              {/* Toolbelt */}
              <div className="flex items-center gap-2 bg-surface/40 p-1.5 rounded-2xl border border-white/5 w-full lg:w-auto">
                <button 
                  onClick={() => setMode('wall')}
                  className={clsx(
                    "flex-1 lg:w-12 lg:h-12 flex flex-col lg:flex-row items-center justify-center gap-2 py-2 lg:p-0 rounded-xl transition-all",
                    mode === 'wall' ? 'bg-primary/20 text-primary border border-primary/20' : 'text-muted hover:bg-white/5'
                  )}
                >
                  <MousePointer2 size={18} />
                  <span className="lg:hidden text-[10px] font-bold uppercase">Wall</span>
                </button>
                <button 
                  onClick={() => setMode('start')}
                  className={clsx(
                    "flex-1 lg:w-12 lg:h-12 flex flex-col lg:flex-row items-center justify-center gap-2 py-2 lg:p-0 rounded-xl transition-all",
                    mode === 'start' ? 'bg-success/20 text-success border border-success/20' : 'text-muted hover:bg-white/5'
                  )}
                >
                  <Navigation size={18} />
                  <span className="lg:hidden text-[10px] font-bold uppercase">Start</span>
                </button>
                <button 
                  onClick={() => setMode('end')}
                  className={clsx(
                    "flex-1 lg:w-12 lg:h-12 flex flex-col lg:flex-row items-center justify-center gap-2 py-2 lg:p-0 rounded-xl transition-all",
                    mode === 'end' ? 'bg-error/20 text-error border border-error/20' : 'text-muted hover:bg-white/5'
                  )}
                >
                  <Target size={18} />
                  <span className="lg:hidden text-[10px] font-bold uppercase">End</span>
                </button>
                <div className="w-[1px] h-8 bg-white/10 mx-1" />
                <button 
                  onClick={() => {
                    const newGrid = grid.map(row => row.map(node => ({
                      ...node, isWall: Math.random() < 0.3 && !node.isStart && !node.isFinish
                    })));
                    setGrid(newGrid);
                  }}
                  disabled={isPlaying}
                  className="flex-1 lg:px-4 lg:h-12 flex flex-col lg:flex-row items-center gap-2 py-2 lg:p-0 rounded-xl text-muted hover:bg-white/5 disabled:opacity-30 transition-all"
                >
                  <Cpu size={18} />
                  <span className="text-[10px] font-bold uppercase">Maze</span>
                </button>
              </div>

              {/* Algorithm Picker */}
              <div className="flex-1 w-full">
                <select 
                  value={algorithm} 
                  onChange={(e) => setAlgorithm(e.target.value)}
                  disabled={isPlaying}
                  className="w-full bg-surface/40 border border-white/5 rounded-xl px-4 py-3 text-white outline-none font-display font-medium appearance-none"
                >
                  <option value="dijkstra">Dijkstra's Algorithm</option>
                  <option value="astar">A* Search (Heuristic)</option>
                  <option value="bfs">Breadth-First Search</option>
                  <option value="dfs">Depth-First Search</option>
                </select>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 w-full lg:w-auto">
                <NeonButton onClick={resetGrid} variant="outline" className="flex-1 lg:w-auto !p-4">
                  <RotateCcw size={20} />
                </NeonButton>
                <NeonButton 
                  onClick={visualizeAlgorithm} 
                  disabled={isPlaying}
                  className="flex-[2] lg:min-w-[180px] !py-4"
                >
                  <Zap size={20} fill="currentColor" />
                  <span className="font-bold uppercase tracking-widest text-sm">Visualize</span>
                </NeonButton>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}

// Grid Helper Functions
const getNewGridWithWallToggled = (grid, row, col) => {
  const newGrid = [...grid];
  const node = newGrid[row][col];
  if (node.isStart || node.isFinish) return newGrid;
  newGrid[row] = [...newGrid[row]];
  newGrid[row][col] = { ...node, isWall: !node.isWall };
  return newGrid;
};

const getNewGridWithStartToggled = (grid, row, col) => {
  const newGrid = grid.map(r => r.map(n => ({ ...n, isStart: n.row === row && n.col === col, isWall: n.row === row && n.col === col ? false : n.isWall })));
  return newGrid;
};

const getNewGridWithFinishToggled = (grid, row, col) => {
  const newGrid = grid.map(r => r.map(n => ({ ...n, isFinish: n.row === row && n.col === col, isWall: n.row === row && n.col === col ? false : n.isWall })));
  return newGrid;
};

