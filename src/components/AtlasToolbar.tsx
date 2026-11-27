import React from 'react'

interface AtlasToolbarProps {
  viewMode: '2D' | '3D'
  onToggleView: () => void
  layerMode: 'Surface' | 'Underground'
  onToggleLayer: () => void
  depth: number
  onChangeDepth: (d: number) => void
  onReset: () => void
  onFullscreen: () => void
}

export function AtlasToolbar({
  viewMode,
  onToggleView,
  layerMode,
  onToggleLayer,
  depth,
  onChangeDepth,
  onReset,
  onFullscreen,
}: AtlasToolbarProps) {
  return (
    <div className="w-full bg-[var(--almost-black)] border-b border-[var(--paper-white)]/10 px-6 py-4 flex flex-wrap items-center justify-between gap-4 text-xs font-sans text-[var(--paper-white)] select-none">
      <div className="flex items-center space-x-6">
        {/* VIEW MODE */}
        <div className="flex items-center space-x-2">
          <span className="text-[10px] text-[var(--muted-grey)] uppercase tracking-widest">VIEW:</span>
          <button
            onClick={onToggleView}
            className="px-3 py-1 bg-[var(--paper-white)]/10 hover:bg-[var(--electric-blue)] transition-colors font-bold uppercase"
          >
            {viewMode}
          </button>
        </div>

        {/* LAYER MODE */}
        <div className="flex items-center space-x-2">
          <span className="text-[10px] text-[var(--muted-grey)] uppercase tracking-widest">LAYER:</span>
          <button
            onClick={onToggleLayer}
            className="px-3 py-1 bg-[var(--paper-white)]/10 hover:bg-[var(--electric-blue)] transition-colors font-bold uppercase"
          >
            {layerMode}
          </button>
        </div>

        {/* DEPTH CONTROL */}
        <div className="flex items-center space-x-3">
          <span className="text-[10px] text-[var(--muted-grey)] uppercase tracking-widest">DEPTH:</span>
          <input
            type="range"
            min="0"
            max="100"
            value={depth}
            onChange={(e) => onChangeDepth(Number(e.target.value))}
            className="w-24 h-1.5 bg-[var(--paper-white)]/20 appearance-none cursor-pointer accent-[var(--electric-blue)]"
          />
          <span className="font-mono text-[10px]">{depth}m</span>
        </div>
      </div>

      <div className="flex items-center space-x-4">
        <button
          onClick={onReset}
          className="text-[10px] uppercase tracking-widest text-[var(--muted-grey)] hover:text-[var(--paper-white)] transition-colors"
        >
          RESET VIEW
        </button>
        <button
          onClick={onFullscreen}
          className="px-3 py-1 bg-[var(--paper-white)]/10 hover:bg-[var(--electric-blue)] transition-colors text-[10px] uppercase tracking-widest font-bold"
        >
          FULLSCREEN
        </button>
      </div>
    </div>
  )
}
