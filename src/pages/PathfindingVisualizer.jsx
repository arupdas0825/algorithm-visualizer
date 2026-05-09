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
  const [mode, setMode] = useState('wall'); 
  const [startNodeInfo, setStartNodeInfo] = useState({row: 8, col: 6});
  const [finishNodeInfo, setFinishNodeInfo] = useState({row: 8, col: 22});

  const getResponsiveGridSize = useCallback(() => {
    const width = window.innerWidth;
    if (width < 640) return { rows: 15, cols: 20 };
    if (width < 1024) return { rows: 20, cols: 35 };
    return { rows: 22, cols: 45 };
  }, []);

  useEffect(() => {
    const { rows, cols } = getResponsiveGridSize();
    setGrid(getInitialGrid(rows, cols));
  }, [getResponsiveGridSize]);

  const algorithmInfo = {
    dijkstra: { title: "Dijkstra's", complexity: 'O(E + V log V)', desc: 'Optimal Pathfinding' },
    astar: { title: 'A* Search', complexity: 'O(E)', desc: 'Heuristic Optimization' },
    bfs: { title: 'BFS', complexity: 'O(V + E)', desc: 'Layer Exploration' },
    dfs: { title: 'DFS', complexity: 'O(V + E)', desc: 'Depth Traversal' },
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
    else if (algorithm === 'astar') generator = astar(newGrid, startNode, finishNode, finishNode);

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
          await new Promise(r => setTimeout(r, 2));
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
          await new Promise(r => setTimeout(r, 15));
        }
      }
      setIsPlaying(false);
    };

    animate();
  };

  return (
    <div className="flex flex-col flex-1 gap-8 max-w-[1600px] mx-auto w-full min-h-screen">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-6">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2 text-secondary">
            <div className="w-2 h-2 rounded-full bg-secondary animate-pulse shadow-[0_0_8px_hsl(var(--secondary))]" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em]">AI Navigation Simulator</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-bold tracking-tight text-white">
            Pathfinding <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary via-accent to-primary">Intelligence</span>
          </h1>
        </div>

        <GlassCard className="!p-4 py-3 flex items-center gap-6 border-white/5 bg-white/[0.02]">
          <div className="flex flex-col">
            <span className="text-[9px] text-white/30 font-black uppercase tracking-widest mb-1">Efficiency</span>
            <span className="text-base text-secondary font-mono font-bold">{algorithmInfo[algorithm].complexity}</span>
          </div>
          <div className="w-[1px] h-10 bg-white/10" />
          <div className="flex flex-col">
            <span className="text-[9px] text-white/30 font-black uppercase tracking-widest mb-1">Status</span>
            <span className="text-base text-accent font-mono font-bold">{isPlaying ? 'Executing...' : 'Standby'}</span>
          </div>
        </GlassCard>
      </header>

      {/* Interactive Grid Canvas */}
      <div className="flex-1 flex flex-col gap-6 px-6 mb-48">
        <div className="flex-1 relative flex items-center justify-center p-4" onMouseLeave={() => setMouseIsPressed(false)}>
          <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 via-transparent to-primary/5 blur-3xl opacity-20 pointer-events-none" />
          <div className="glass-panel border-white/10 shadow-[0_0_100px_rgba(0,0,0,0.5)] rounded-2xl overflow-hidden p-1 bg-black/40">
            <div className="flex flex-col bg-black/20">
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
                          'w-4 h-4 sm:w-6 sm:h-6 md:w-7 md:h-7 border-[0.5px] border-white/5 transition-all duration-300 relative group cursor-crosshair',
                          isWall && 'bg-white/20 scale-90 rounded-sm shadow-[inset_0_0_10px_rgba(0,0,0,0.5)]',
                          isVisited && !isPath && 'bg-secondary/10 scale-95 animate-pulse',
                          isPath && 'bg-primary z-10 shadow-[0_0_20px_rgba(99,102,241,0.8)] scale-100 rounded-[2px]'
                        )}
                      >
                        {isStart && (
                          <div className="absolute inset-0 z-20 flex items-center justify-center bg-secondary shadow-[0_0_25px_rgba(168,85,247,1)] scale-110 rounded-sm">
                            <Navigation size={14} className="text-white fill-white rotate-45" />
                          </div>
                        )}
                        {isFinish && (
                          <div className="absolute inset-0 z-20 flex items-center justify-center bg-error shadow-[0_0_25px_rgba(239,68,68,1)] scale-110 rounded-sm">
                            <Target size={14} className="text-white" />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Floating AI Insight Dock */}
        <div className="max-w-3xl mx-auto w-full">
          <GlassCard className="border-secondary/10 bg-secondary/5 py-4 px-6 rounded-[2rem]">
            <div className="flex items-center gap-6">
              <div className="w-12 h-12 rounded-2xl bg-secondary/20 text-secondary flex items-center justify-center flex-shrink-0 shadow-[0_0_20px_rgba(168,85,247,0.3)]">
                <Cpu size={24} />
              </div>
              <div className="flex-1">
                <h4 className="text-[10px] font-black text-secondary uppercase tracking-[0.2em] mb-1">Intelligence Status</h4>
                <p className="text-white/70 text-sm leading-relaxed font-medium">
                  {isPlaying ? `Mapping optimal trajectory using ${algorithmInfo[algorithm].title}...` : `System idle. Select algorithm and define start/end vectors.`}
                </p>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>

      {/* Premium Floating Control Dock */}
      <div className="fixed bottom-24 lg:bottom-12 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-5xl">
        <GlassCard className="!p-6 border-white/10 shadow-[0_25px_80px_rgba(0,0,0,0.6)] backdrop-blur-3xl rounded-[3rem]">
          <div className="flex flex-col lg:flex-row items-center gap-8">
            {/* Toolbelt & Mode Toggle */}
            <div className="flex items-center gap-3 bg-white/5 p-2 rounded-2xl border border-white/10 w-full lg:w-auto">
              {[
                { id: 'wall', icon: MousePointer2, label: 'Wall', color: 'primary' },
                { id: 'start', icon: Navigation, label: 'Start', color: 'secondary' },
                { id: 'end', icon: Target, label: 'End', color: 'error' }
              ].map(t => (
                <button 
                  key={t.id}
                  onClick={() => setMode(t.id)}
                  className={clsx(
                    "flex-1 lg:w-14 lg:h-14 flex items-center justify-center rounded-xl transition-all",
                    mode === t.id 
                      ? (t.id === 'wall' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 
                         t.id === 'start' ? 'bg-secondary text-white shadow-lg shadow-secondary/20' : 
                         'bg-error text-white shadow-lg shadow-error/20')
                      : 'text-white/40 hover:bg-white/10'
                  )}
                >
                  <t.icon size={22} />
                </button>
              ))}
              <div className="w-[1px] h-10 bg-white/10 mx-2" />
              <button 
                onClick={() => {
                  const newGrid = grid.map(row => row.map(node => ({
                    ...node, isWall: Math.random() < 0.3 && !node.isStart && !node.isFinish
                  })));
                  setGrid(newGrid);
                }}
                disabled={isPlaying}
                className="px-6 h-14 flex items-center gap-3 rounded-xl text-white/60 hover:text-white hover:bg-white/10 transition-all disabled:opacity-20 font-bold uppercase tracking-widest text-[10px]"
              >
                <Cpu size={18} />
                <span>Maze Gen</span>
              </button>
            </div>

            {/* Algorithm Selector */}
            <div className="flex-1 w-full">
              <label className="text-[10px] font-black text-white/30 uppercase tracking-widest ml-1 mb-2 block">Computational Core</label>
              <select 
                value={algorithm} 
                onChange={(e) => setAlgorithm(e.target.value)}
                disabled={isPlaying}
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white outline-none font-bold text-sm cursor-pointer disabled:opacity-50 appearance-none hover:bg-white/10 transition-colors"
              >
                <option value="dijkstra">Dijkstra's Optimization</option>
                <option value="astar">A* Heuristic Search</option>
                <option value="bfs">Breadth-First Expansion</option>
                <option value="dfs">Depth-First Traversal</option>
              </select>
            </div>

            {/* Action Group */}
            <div className="flex items-center gap-4 w-full lg:w-auto">
              <NeonButton 
                onClick={() => setGrid(getInitialGrid(grid.length, grid[0].length))} 
                variant="outline" 
                className="flex-1 lg:flex-none !w-16 !h-16 rounded-2xl border-white/5"
              >
                <RotateCcw size={22} />
              </NeonButton>
              <NeonButton 
                onClick={visualizeAlgorithm} 
                disabled={isPlaying}
                className="flex-[2] lg:min-w-[200px] !h-16 rounded-2xl shadow-xl shadow-secondary/20 bg-secondary hover:bg-secondary/80"
              >
                <Zap size={22} fill="currentColor" />
                <span className="font-black text-sm uppercase tracking-[0.2em] ml-3">Visualize</span>
              </NeonButton>
            </div>
          </div>
        </GlassCard>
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

