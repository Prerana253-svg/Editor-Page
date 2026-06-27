import React, { useState } from 'react';
import { Lock, Unlock, FlipHorizontal, FlipVertical, Eye } from 'lucide-react';
import type { ImageFilters, ToolId } from '../App';

interface Props {
  selectedTool: ToolId;
  filters: ImageFilters;
  rotation: number;
  flipH: boolean;
  flipV: boolean;
  selectedFilter: string | null;
  cropActive: boolean;
  onFilterChange: (key: keyof ImageFilters, value: number) => void;
  onRotate: (deg: number) => void;
  onFlip: (axis: 'h' | 'v') => void;
  onApply: () => void;
  onReset: () => void;
  onPresetFilter: (preset: string) => void;
  onUpload: () => void;
  onCropToggle: () => void;
}

const GRAD = 'linear-gradient(90deg, #A855F7 0%, #3B82F6 100%)';

function Slider({ label, value, min, max, step = 1, onChange, unit = '' }: {
  label: string; value: number; min: number; max: number; step?: number;
  onChange: (v: number) => void; unit?: string;
}) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex justify-between items-center">
        <span className="text-xs font-medium" style={{ color: '#C8D0F5' }}>{label}</span>
        <span className="text-xs tabular-nums" style={{ color: '#9CA6C8' }}>{value}{unit}</span>
      </div>
      <div className="relative h-5 flex items-center group">
        <div className="absolute inset-x-0 h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: '#1A1F3C' }}>
          <div className="h-full rounded-full" style={{ width: `${pct}%`, background: GRAD }} />
        </div>
        <input
          type="range"
          min={min} max={max} step={step} value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="absolute inset-x-0 h-5 opacity-0 cursor-pointer w-full"
          style={{ zIndex: 10 }}
        />
        <div
          className="absolute w-4 h-4 rounded-full border-2 border-white shadow-lg pointer-events-none"
          style={{ left: `calc(${pct}% - 8px)`, background: GRAD }}
        />
      </div>
    </div>
  );
}

const CROP_PRESETS = ['Original', 'Square', '4:3', '16:9', 'Portrait', 'Instagram', 'Story', 'Custom'];

const FILTER_PRESETS = [
  { id: 'none', label: 'None' },
  { id: 'vivid', label: 'Vivid' },
  { id: 'matte', label: 'Matte' },
  { id: 'noir', label: 'Noir' },
  { id: 'fade', label: 'Fade' },
  { id: 'chrome', label: 'Chrome' },
  { id: 'warm', label: 'Warm' },
  { id: 'cool', label: 'Cool' },
  { id: 'vintage', label: 'Vintage' },
  { id: 'cinematic', label: 'Film' },
];

export function LeftPropertiesPanel({
  selectedTool, filters, rotation, flipH, flipV, selectedFilter, cropActive,
  onFilterChange, onRotate, onFlip, onApply, onReset, onPresetFilter, onUpload, onCropToggle
}: Props) {
  const [aspectLocked, setAspectLocked] = useState(true);
  const [cropPreset, setCropPreset] = useState('Original');

  const hidden = selectedTool === 'home' || selectedTool === 'upload' || selectedTool === 'brush' || selectedTool === 'text' || selectedTool === 'stickers' || selectedTool === 'settings';
  if (hidden) return null;

  const SectionCard = ({ children, title }: { children: React.ReactNode; title?: string }) => (
    <div className="rounded-xl p-4" style={{ backgroundColor: '#20264D', border: '1px solid rgba(255,255,255,0.06)' }}>
      {title && <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: '#9CA6C8' }}>{title}</p>}
      {children}
    </div>
  );

  const GradBtn = ({ onClick, children, disabled }: { onClick?: () => void; children: React.ReactNode; disabled?: boolean }) => (
    <button
      onClick={onClick}
      disabled={disabled}
      className="w-full h-10 rounded-xl text-white text-sm font-semibold transition-all hover:opacity-90 hover:scale-[1.01] disabled:opacity-50"
      style={{ background: GRAD, boxShadow: '0 4px 14px rgba(168,85,247,0.25)' }}
    >
      {children}
    </button>
  );

  const SecondaryBtn = ({ onClick, children }: { onClick?: () => void; children: React.ReactNode }) => (
    <button
      onClick={onClick}
      className="flex-1 h-9 rounded-lg text-sm font-medium transition-all hover:bg-white/5"
      style={{ backgroundColor: '#252B52', color: '#C8D0F5', border: '1px solid rgba(255,255,255,0.06)' }}
      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#313967')}
      onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#252B52')}
    >
      {children}
    </button>
  );

  // CROP PANEL
  if (selectedTool === 'crop' || selectedTool === 'resize') {
    return (
      <div className="w-[300px] flex flex-col gap-3 p-4 overflow-y-auto" style={{ backgroundColor: '#181C3A', borderRight: '1px solid rgba(255,255,255,0.06)' }}>
        <p className="text-white font-semibold text-sm px-1">{selectedTool === 'crop' ? 'Crop' : 'Resize'}</p>

        <SectionCard title="Presets">
          <div className="grid grid-cols-2 gap-1.5">
            {CROP_PRESETS.map((p) => (
              <button
                key={p}
                onClick={() => setCropPreset(p)}
                className="h-8 rounded-lg text-xs font-medium transition-all"
                style={cropPreset === p
                  ? { background: GRAD, color: '#fff' }
                  : { backgroundColor: '#1A1F3C', color: '#C8D0F5' }}
                onMouseEnter={(e) => { if (cropPreset !== p) (e.currentTarget as HTMLElement).style.backgroundColor = '#252B52'; }}
                onMouseLeave={(e) => { if (cropPreset !== p) (e.currentTarget as HTMLElement).style.backgroundColor = '#1A1F3C'; }}
              >
                {p}
              </button>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Dimensions">
          <div className="flex gap-2 items-center">
            <div className="flex-1">
              <p className="text-xs mb-1" style={{ color: '#9CA6C8' }}>Width</p>
              <input type="number" defaultValue={1920} className="w-full h-9 rounded-lg px-3 text-sm text-white outline-none" style={{ backgroundColor: '#1A1F3C', border: '1px solid rgba(255,255,255,0.08)' }} />
            </div>
            <button onClick={() => setAspectLocked(p => !p)} className="mt-5 w-8 h-9 flex items-center justify-center rounded-lg transition-all" style={{ backgroundColor: '#1A1F3C' }}>
              {aspectLocked ? <Lock className="w-3.5 h-3.5" style={{ color: '#A855F7' }} /> : <Unlock className="w-3.5 h-3.5" style={{ color: '#9CA6C8' }} />}
            </button>
            <div className="flex-1">
              <p className="text-xs mb-1" style={{ color: '#9CA6C8' }}>Height</p>
              <input type="number" defaultValue={1080} className="w-full h-9 rounded-lg px-3 text-sm text-white outline-none" style={{ backgroundColor: '#1A1F3C', border: '1px solid rgba(255,255,255,0.08)' }} />
            </div>
          </div>
        </SectionCard>

        <SectionCard title="Rotation">
          <Slider label="Angle" value={rotation % 360} min={-180} max={180} onChange={(v) => onRotate(v - rotation)} unit="°" />
        </SectionCard>

        <div className="flex gap-2">
          <SecondaryBtn onClick={onReset}>Reset</SecondaryBtn>
          <button onClick={onCropToggle} className="flex-1 h-9 rounded-lg text-sm font-semibold text-white transition-all" style={{ background: GRAD }}>
            {cropActive ? 'Apply Crop' : 'Start Crop'}
          </button>
        </div>
      </div>
    );
  }

  // ROTATE PANEL
  if (selectedTool === 'rotate') {
    return (
      <div className="w-[300px] flex flex-col gap-3 p-4 overflow-y-auto" style={{ backgroundColor: '#181C3A', borderRight: '1px solid rgba(255,255,255,0.06)' }}>
        <p className="text-white font-semibold text-sm px-1">Rotate & Flip</p>
        <SectionCard title="Quick Rotate">
          <div className="grid grid-cols-2 gap-2">
            {[{ label: '↺ 90° Left', deg: -90 }, { label: '↻ 90° Right', deg: 90 }, { label: '180°', deg: 180 }, { label: 'Reset', deg: -rotation }].map(({ label, deg }) => (
              <SecondaryBtn key={label} onClick={() => onRotate(deg)}>{label}</SecondaryBtn>
            ))}
          </div>
        </SectionCard>
        <SectionCard title="Fine Rotation">
          <Slider label="Rotation Angle" value={rotation} min={0} max={360} onChange={(v) => onRotate(v - rotation)} unit="°" />
        </SectionCard>
        <SectionCard title="Flip">
          <div className="flex gap-2">
            <button onClick={() => onFlip('h')} className="flex-1 flex items-center justify-center gap-2 h-10 rounded-lg text-sm font-medium transition-all" style={{ backgroundColor: flipH ? '#A855F7' : '#252B52', color: '#fff', border: '1px solid rgba(255,255,255,0.06)' }}>
              <FlipHorizontal className="w-4 h-4" /> Horizontal
            </button>
            <button onClick={() => onFlip('v')} className="flex-1 flex items-center justify-center gap-2 h-10 rounded-lg text-sm font-medium transition-all" style={{ backgroundColor: flipV ? '#A855F7' : '#252B52', color: '#fff', border: '1px solid rgba(255,255,255,0.06)' }}>
              <FlipVertical className="w-4 h-4" /> Vertical
            </button>
          </div>
        </SectionCard>
      </div>
    );
  }

  // ADJUST PANEL
  if (selectedTool === 'adjust') {
    return (
      <div className="w-[300px] flex flex-col gap-3 p-4 overflow-y-auto" style={{ backgroundColor: '#181C3A', borderRight: '1px solid rgba(255,255,255,0.06)' }}>
        <p className="text-white font-semibold text-sm px-1">Adjustments</p>
        <SectionCard title="Light">
          <div className="flex flex-col gap-4">
            <Slider label="Brightness" value={filters.brightness} min={0} max={200} onChange={(v) => onFilterChange('brightness', v)} unit="%" />
            <Slider label="Contrast" value={filters.contrast} min={0} max={200} onChange={(v) => onFilterChange('contrast', v)} unit="%" />
            <Slider label="Exposure" value={filters.opacity} min={10} max={100} onChange={(v) => onFilterChange('opacity', v)} unit="%" />
          </div>
        </SectionCard>
        <SectionCard title="Color">
          <div className="flex flex-col gap-4">
            <Slider label="Saturation" value={filters.saturation} min={0} max={200} onChange={(v) => onFilterChange('saturation', v)} unit="%" />
            <Slider label="Hue Rotate" value={filters.hue} min={-180} max={180} onChange={(v) => onFilterChange('hue', v)} unit="°" />
            <Slider label="Sepia" value={filters.sepia} min={0} max={100} onChange={(v) => onFilterChange('sepia', v)} unit="%" />
          </div>
        </SectionCard>
        <SectionCard title="Effects">
          <div className="flex flex-col gap-4">
            <Slider label="Blur" value={filters.blur} min={0} max={20} step={0.5} onChange={(v) => onFilterChange('blur', v)} unit="px" />
            <Slider label="Grayscale" value={filters.grayscale} min={0} max={100} onChange={(v) => onFilterChange('grayscale', v)} unit="%" />
            <Slider label="Invert" value={filters.invert} min={0} max={100} onChange={(v) => onFilterChange('invert', v)} unit="%" />
          </div>
        </SectionCard>
        <div className="flex gap-2">
          <SecondaryBtn onClick={onReset}>Reset All</SecondaryBtn>
          <button onClick={onApply} className="flex-1 h-9 rounded-lg text-sm font-semibold text-white" style={{ background: GRAD }}>Apply</button>
        </div>
      </div>
    );
  }

  // FILTERS PANEL
  if (selectedTool === 'filters') {
    return (
      <div className="w-[300px] flex flex-col gap-3 p-4 overflow-y-auto" style={{ backgroundColor: '#181C3A', borderRight: '1px solid rgba(255,255,255,0.06)' }}>
        <p className="text-white font-semibold text-sm px-1">Filter Presets</p>
        <SectionCard>
          <div className="grid grid-cols-2 gap-2">
            {FILTER_PRESETS.map(({ id, label }) => (
              <button
                key={id}
                onClick={() => onPresetFilter(id)}
                className="h-16 rounded-xl flex flex-col items-center justify-center gap-1 text-xs font-medium transition-all"
                style={selectedFilter === id
                  ? { background: GRAD, color: '#fff', boxShadow: '0 4px 14px rgba(168,85,247,0.35)' }
                  : { backgroundColor: '#1A1F3C', color: '#C8D0F5', border: '1px solid rgba(255,255,255,0.06)' }}
              >
                <div className="w-8 h-8 rounded-lg" style={{ background: selectedFilter === id ? 'rgba(255,255,255,0.2)' : 'rgba(168,85,247,0.15)' }} />
                {label}
              </button>
            ))}
          </div>
        </SectionCard>
        <SectionCard title="Fine Tune">
          <div className="flex flex-col gap-4">
            <Slider label="Brightness" value={filters.brightness} min={0} max={200} onChange={(v) => onFilterChange('brightness', v)} unit="%" />
            <Slider label="Contrast" value={filters.contrast} min={0} max={200} onChange={(v) => onFilterChange('contrast', v)} unit="%" />
            <Slider label="Saturation" value={filters.saturation} min={0} max={200} onChange={(v) => onFilterChange('saturation', v)} unit="%" />
          </div>
        </SectionCard>
        <div className="flex gap-2">
          <SecondaryBtn onClick={() => { onReset(); }}>Clear</SecondaryBtn>
          <button onClick={onApply} className="flex-1 h-9 rounded-lg text-sm font-semibold text-white" style={{ background: GRAD }}>Apply</button>
        </div>
      </div>
    );
  }

  // LAYERS PANEL
  if (selectedTool === 'layers') {
    return (
      <div className="w-[300px] flex flex-col gap-3 p-4" style={{ backgroundColor: '#181C3A', borderRight: '1px solid rgba(255,255,255,0.06)' }}>
        <p className="text-white font-semibold text-sm px-1">Layers</p>
        <SectionCard>
          <div className="flex items-center gap-3 p-2 rounded-lg" style={{ backgroundColor: 'rgba(168,85,247,0.12)', border: '1px solid rgba(168,85,247,0.3)' }}>
            <div className="w-10 h-10 rounded-lg flex-shrink-0" style={{ background: GRAD }} />
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm font-medium truncate">Background</p>
              <p className="text-xs" style={{ color: '#9CA6C8' }}>100% opacity</p>
            </div>
            <div className="flex gap-1.5">
              <Eye className="w-4 h-4" style={{ color: '#C8D0F5' }} />
              <Lock className="w-4 h-4" style={{ color: '#C8D0F5' }} />
            </div>
          </div>
        </SectionCard>
        <GradBtn onClick={onUpload}>+ Add Layer</GradBtn>
      </div>
    );
  }

  return null;
}
