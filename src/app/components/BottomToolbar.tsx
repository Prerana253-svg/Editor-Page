import React from 'react';
import { ZoomIn, ZoomOut, Undo2, Redo2, Maximize, Save, Download } from 'lucide-react';

interface Props {
  zoom: number;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onZoomChange: (v: number) => void;
  onFitScreen: () => void;
  onUndo: () => void;
  onRedo: () => void;
  canUndo: boolean;
  canRedo: boolean;
  onSave: () => void;
  onExport: () => void;
  hasImage: boolean;
}

const GRAD = 'linear-gradient(90deg, #A855F7 0%, #3B82F6 100%)';

function IconBtn({ onClick, title, disabled, children }: { onClick: () => void; title: string; disabled?: boolean; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      title={title}
      disabled={disabled}
      className="w-9 h-9 flex items-center justify-center rounded-lg transition-all hover:bg-white/6 disabled:opacity-30"
      style={{ color: '#C8D0F5' }}
    >
      {children}
    </button>
  );
}

const SEP = () => <div className="w-px h-6 mx-1" style={{ backgroundColor: 'rgba(255,255,255,0.08)' }} />;

export function BottomToolbar({
  zoom, onZoomIn, onZoomOut, onZoomChange, onFitScreen,
  onUndo, onRedo, canUndo, canRedo, onSave, onExport, hasImage,
}: Props) {
  return (
    <div
      className="h-14 flex items-center justify-center gap-1 px-4 flex-shrink-0"
      style={{ backgroundColor: '#181C3A', borderTop: '1px solid rgba(255,255,255,0.07)' }}
    >
      {/* Undo / Redo */}
      <IconBtn onClick={onUndo} title="Undo" disabled={!canUndo}>
        <Undo2 className="w-4 h-4" />
      </IconBtn>
      <IconBtn onClick={onRedo} title="Redo" disabled={!canRedo}>
        <Redo2 className="w-4 h-4" />
      </IconBtn>

      <SEP />

      {/* Zoom controls */}
      <IconBtn onClick={onZoomOut} title="Zoom Out">
        <ZoomOut className="w-4 h-4" />
      </IconBtn>

      {/* Zoom slider */}
      <div className="relative flex items-center w-24 h-5">
        <div className="absolute inset-x-0 h-1 rounded-full overflow-hidden" style={{ backgroundColor: '#20264D' }}>
          <div className="h-full rounded-full" style={{ width: `${((zoom - 10) / 290) * 100}%`, background: GRAD }} />
        </div>
        <input
          type="range" min={10} max={300} value={zoom}
          onChange={(e) => onZoomChange(Number(e.target.value))}
          className="absolute inset-x-0 h-5 opacity-0 cursor-pointer w-full"
        />
        <div
          className="absolute w-3.5 h-3.5 rounded-full border-2 border-white pointer-events-none"
          style={{ left: `calc(${((zoom - 10) / 290) * 100}% - 7px)`, background: GRAD }}
        />
      </div>

      <IconBtn onClick={onZoomIn} title="Zoom In">
        <ZoomIn className="w-4 h-4" />
      </IconBtn>

      {/* Zoom % label */}
      <button
        onClick={onFitScreen}
        title="Fit to screen (100%)"
        className="w-12 text-center text-xs font-semibold rounded-lg py-1 transition-all hover:bg-white/5 tabular-nums"
        style={{ color: '#C8D0F5' }}
      >
        {zoom}%
      </button>

      <IconBtn onClick={onFitScreen} title="Fit to Screen">
        <Maximize className="w-4 h-4" />
      </IconBtn>

      <SEP />

      {/* Save & Export */}
      {hasImage && (
        <>
          <button
            onClick={onSave}
            className="flex items-center gap-1.5 px-4 h-9 rounded-xl text-white text-sm font-semibold transition-all hover:opacity-90"
            style={{ background: GRAD, boxShadow: '0 4px 14px rgba(168,85,247,0.25)' }}
          >
            <Save className="w-3.5 h-3.5" />
            Save
          </button>

          <button
            onClick={onExport}
            className="flex items-center gap-1.5 px-4 h-9 rounded-xl text-white text-sm font-semibold transition-all hover:opacity-90"
            style={{ background: GRAD, boxShadow: '0 4px 14px rgba(168,85,247,0.25)' }}
          >
            <Download className="w-3.5 h-3.5" />
            Export
          </button>
        </>
      )}
    </div>
  );
}
