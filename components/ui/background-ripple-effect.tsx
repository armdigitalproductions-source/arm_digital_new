import React, { useMemo, useState } from "react";

export default function BackgroundRippleEffect() {
  const [hoveredCell, setHoveredCell] = useState<{ row: number; col: number } | null>(null);
  const [rippleKey, setRippleKey] = useState(0);

  const rows = 10;
  const cols = 20;
  const cellSize = 80;

  const cells = useMemo(
    () => Array.from({ length: rows * cols }, (_, idx) => idx),
    [rows, cols]
  );

  const gridStyle = {
    display: "grid",
    gridTemplateColumns: `repeat(${cols}, ${cellSize}px)`,
    gridTemplateRows: `repeat(${rows}, ${cellSize}px)`,
    width: cols * cellSize,
    height: rows * cellSize,
    marginInline: "auto",
  };

  return (
    <div className="absolute inset-0 h-full w-full bg-black overflow-hidden">
      <style>{`
        @keyframes cell-ripple {
          0% {
            opacity: 0;
            box-shadow: 0px 0px 0px 0px rgba(6, 182, 212, 0) inset;
          }
          50% {
            opacity: 1;
            box-shadow: 0px 0px 60px 8px rgba(6, 182, 212, 0.9) inset;
          }
          100% {
            opacity: 0;
            box-shadow: 0px 0px 0px 0px rgba(6, 182, 212, 0) inset;
          }
        }
        
        .cell-ripple {
          animation: cell-ripple var(--duration, 800ms) ease-out var(--delay, 0ms);
        }
      `}</style>
      
      <div className="relative z-10" style={gridStyle}>
        {cells.map((idx) => {
          const rowIdx = Math.floor(idx / cols);
          const colIdx = idx % cols;
          const distance = hoveredCell
            ? Math.hypot(hoveredCell.row - rowIdx, hoveredCell.col - colIdx)
            : 0;
          const delay = hoveredCell ? Math.max(0, distance * 55) : 0;
          const duration = 200 + distance * 80;

          const isRippling = hoveredCell && rippleKey > 0;

          return (
            <div
              key={`${idx}-${rippleKey}`}
              className={`relative border-0 bg-transparent cursor-pointer transition-opacity duration-150 ${
                isRippling ? "cell-ripple" : "opacity-0 hover:opacity-10"
              }`}
              style={{
                "--delay": `${delay}ms`,
                "--duration": `${duration}ms`,
              } as any}
              onMouseEnter={() => {
                setHoveredCell({ row: rowIdx, col: colIdx });
                setRippleKey((k) => k + 1);
              }}
            />
          );
        })}
      </div>
    </div>
  );
}