import React, { useState, useRef } from 'react';
import { MOCK_INVENTORY } from '../constants.ts';
import { Item } from '../types';

interface GridItem extends Item {
  x: number;
  y: number;
}

const COLS = 5;
const ROWS = 6;

const INITIAL_POSITIONS: Record<string, { x: number; y: number }> = {
  'w-01': { x: 1, y: 1 },
  'h-01': { x: 3, y: 1 },
  'h-02': { x: 4, y: 1 },
  'k-01': { x: 1, y: 2 },
  'a-01': { x: 2, y: 2 },
};

const InventoryView: React.FC = () => {
  const [items, setItems] = useState<GridItem[]>(() =>
    MOCK_INVENTORY.map(item => ({
      ...item,
      x: INITIAL_POSITIONS[item.id]?.x || 1,
      y: INITIAL_POSITIONS[item.id]?.y || 1,
    })),
  );

  const [draggedItemId, setDraggedItemId] = useState<string | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const handleDragStart = (e: React.DragEvent, id: string) => {
    setDraggedItemId(id);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const checkCollision = (
    id: string,
    targetX: number,
    targetY: number,
    w: number,
    h: number,
    currentItems: GridItem[],
  ) => {
    if (targetX < 1 || targetX + w - 1 > COLS) return true;
    if (targetY < 1 || targetY + h - 1 > ROWS) return true;

    for (const item of currentItems) {
      if (item.id === id) continue;

      const overlapX = Math.max(item.x, targetX) < Math.min(item.x + item.gridSize.w, targetX + w);
      const overlapY = Math.max(item.y, targetY) < Math.min(item.y + item.gridSize.h, targetY + h);

      if (overlapX && overlapY) return true;
    }
    return false;
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (!draggedItemId || !gridRef.current) return;

    const gridRect = gridRef.current.getBoundingClientRect();
    const cellWidth = gridRect.width / COLS;
    const cellHeight = gridRect.height / ROWS;

    const dropX = e.clientX - gridRect.left;
    const dropY = e.clientY - gridRect.top;

    let col = Math.floor(dropX / cellWidth) + 1;
    let row = Math.floor(dropY / cellHeight) + 1;

    const item = items.find(i => i.id === draggedItemId);
    if (!item) return;

    if (!checkCollision(item.id, col, row, item.gridSize.w, item.gridSize.h, items)) {
      setItems(prev => prev.map(i => (i.id === draggedItemId ? { ...i, x: col, y: row } : i)));
    }

    setDraggedItemId(null);
  };

  const totalSlots = COLS * ROWS;
  const occupiedSlots = items.reduce((acc, item) => acc + item.gridSize.w * item.gridSize.h, 0);

  return (
    <div className="py-6 px-4 flex flex-col items-center justify-center select-none">
      <div className="w-full max-w-xl">
        <h1 className="text-2xl font-tech font-bold text-white mb-6 flex items-center text-shadow-glow">
          INVENTORY MANAGEMENT
        </h1>

        <div className="bg-gray-800/80 p-1 border-t border-l border-gray-600 border-b border-r border-black rounded-sm shadow-[0_0_30px_rgba(0,0,0,0.8)] relative backdrop-blur-sm">
          <div
            ref={gridRef}
            className="grid gap-0.5 bg-black/90 p-1 relative shadow-inner"
            style={{
              gridTemplateColumns: `repeat(${COLS}, 1fr)`,
              gridTemplateRows: `repeat(${ROWS}, 1fr)`,
              aspectRatio: `${COLS}/${ROWS}`,
            }}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
          >
            {Array.from({ length: totalSlots }).map((_, i) => (
              <div
                key={`cell-${i}`}
                className="border border-white/5 bg-white/5 w-full h-full flex items-center justify-center pointer-events-none"
                style={{ gridColumn: (i % COLS) + 1, gridRow: Math.floor(i / COLS) + 1 }}
              >
                <div className="w-0.5 h-0.5 bg-white/10 rounded-full"></div>
              </div>
            ))}

            {items.map((item) => (
              <div
                key={item.id}
                draggable
                onDragStart={(e) => handleDragStart(e, item.id)}
                className={`
                    relative group border border-gray-600 bg-gradient-to-br from-gray-800 to-gray-900 
                    hover:border-white hover:from-gray-700 hover:to-gray-800 hover:shadow-[0_0_15px_rgba(255,255,255,0.2)] 
                    transition-all duration-100 cursor-grab active:cursor-grabbing z-10 flex flex-col items-center justify-center overflow-hidden
                    ${draggedItemId === item.id ? 'opacity-40 scale-95 ring-2 ring-umbrella-blue' : 'opacity-100'}
                  `}
                style={{
                  gridColumnStart: item.x,
                  gridColumnEnd: `span ${item.gridSize.w}`,
                  gridRowStart: item.y,
                  gridRowEnd: `span ${item.gridSize.h}`,
                }}
              >
                {item.quantity > 1 && (
                  <div className="absolute top-1 right-1 z-10 text-[9px] font-bold text-green-400 bg-black/70 px-1 rounded border border-green-900">
                    x{item.quantity}
                  </div>
                )}

                <img
                  src={item.image}
                  alt={item.name}
                  className="max-w-[85%] max-h-[80%] object-contain drop-shadow-[0_4px_4px_rgba(0,0,0,0.8)] pointer-events-none"
                />

                <div className="absolute bottom-0 w-full bg-black/60 text-center py-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-[9px] text-gray-200 font-mono leading-none block truncate px-1">{item.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 flex justify-between items-center bg-black/60 border border-gray-800 p-3 rounded-sm font-mono text-xs">
          <div className="flex items-center gap-4">
            <span className="text-gray-500">
              CAPACITY: <span className="text-white">{occupiedSlots} / {totalSlots}</span>
            </span>
            <div className="h-3 w-px bg-gray-700"></div>
            <span className="text-gray-500">
              WEIGHT: <span className="text-white">14.5 KG</span>
            </span>
          </div>
          <div className="text-umbrella-blue animate-pulse">SYSTEM READY</div>
        </div>
      </div>
    </div>
  );
};

export default InventoryView;
