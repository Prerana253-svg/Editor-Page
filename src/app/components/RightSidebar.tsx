import React, { useState } from 'react';
import { Eye, EyeOff, Lock, Unlock, Clock, Image, Sliders, RotateCw } from 'lucide-react';
import type { Layer, HistoryEntry, ImageFilters } from '../App';

interface Props {
  hasImage: boolean;
  layers: Layer[];
  history: HistoryEntry[];
  historyIndex: number;
  filters: ImageFilters;
  rotation: number;
  activeTab: 'layers' | 'history' | 'properties';
  onTabChange: (tab: 'layers' | 'history' | 'properties') => void;
  onLayerUpdate: (id: string, updates: Partial<Layer>) => void;
  onLayerSelect: (id: string) => void;
  onHistoryRestore: (idx: number) => void;
}

const BLEND_MODES = ['Normal', 'Multiply', 'Screen', 'Overlay', 'Darken', 'Lighten', 'Color Dodge', 'Color Burn', 'Soft Light', 'Hard Light', 'Difference', 'Exclusion'];

const GRAD = 'linear-gradient(90deg, #A855F7 0%, #3B82F6 100%)';

export function RightSidebar({
  hasImage, layers, history, historyIndex, filters, rotation,
  activeTab, onTabChange, onLayerUpdate, onLayerSelect, onHistoryRestore,
}: Props) {
  const [expandedLayer, setExpandedLayer] = useState<string | null>(null);

  const tabs: { id: 'layers' | 'history' | 'properties'; icon: React.ElementType; label: string }[] = [
    { id: 'layers', icon: Image, label: 'Layers' },
    { id: 'history', icon: Clock, label: 'History' },
    { id: 'properties', icon: Sliders, label: 'Info' },
  ];

  return (
    <div
      className="w-[260px] flex flex-col flex-shrink-0"
      style={{ backgroundColor: '#181C3A', borderLeft: '1px solid rgba(255,255,255,0.06)' }}
    >
      {/* Tab bar */}
      <div className="flex flex-shrink-0" style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
        {tabs.map(({ id, icon: Icon, label }) => (
          <button
            key={id}
            onClick={() => onTabChange(id)}
            className="flex-1 flex flex-col items-center gap-1 py-3 text-xs font-medium transition-all"
            style={activeTab === id
              ? { color: '#A855F7', borderBottom: '2px solid #A855F7' }
              : { color: '#9CA6C8', borderBottom: '2px solid transparent' }}
          >
            <Icon className="w-4 h-4" />
            {label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-3">
        {/* LAYERS TAB */}
        {activeTab === 'layers' && (
          <div className="flex flex-col gap-2">
            {!hasImage ? (
              <div className="text-center py-8">
                <Image className="w-8 h-8 mx-auto mb-2 opacity-30" style={{ color: '#9CA6C8' }} />
                <p className="text-sm" style={{ color: '#9CA6C8' }}>No layers yet</p>
              </div>
            ) : layers.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-sm" style={{ color: '#9CA6C8' }}>Upload an image to see layers</p>
              </div>
            ) : (
              layers.map((layer) => (
                <div key={layer.id}>
                  <div
                    onClick={() => { onLayerSelect(layer.id); setExpandedLayer(expandedLayer === layer.id ? null : layer.id); }}
                    className="flex items-center gap-2.5 p-2.5 rounded-xl cursor-pointer transition-all"
                    style={{
                      backgroundColor: layer.selected ? 'rgba(168,85,247,0.12)' : '#20264D',
                      border: layer.selected ? '1px solid rgba(168,85,247,0.35)' : '1px solid rgba(255,255,255,0.05)',
                    }}
                  >
                    <div
                      className="w-10 h-10 rounded-lg flex-shrink-0 overflow-hidden"
                      style={{ backgroundImage: 'repeating-conic-gradient(#1a1f3c 0% 25%, #0f1226 0% 50%)', backgroundSize: '8px 8px' }}
                    >
                      {layer.thumbnail && (
                        <img src={layer.thumbnail} alt="" className="w-full h-full object-cover" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-xs font-medium truncate">{layer.name}</p>
                      <p className="text-xs mt-0.5" style={{ color: '#9CA6C8' }}>{layer.opacity}% · {layer.blendMode}</p>
                    </div>
                    <div className="flex gap-1.5">
                      <button
                        onClick={(e) => { e.stopPropagation(); onLayerUpdate(layer.id, { visible: !layer.visible }); }}
                        className="w-6 h-6 flex items-center justify-center rounded transition-all hover:bg-white/5"
                      >
                        {layer.visible
                          ? <Eye className="w-3.5 h-3.5" style={{ color: '#C8D0F5' }} />
                          : <EyeOff className="w-3.5 h-3.5" style={{ color: '#9CA6C8' }} />}
                      </button>
                      <button
                        onClick={(e) => { e.stopPropagation(); onLayerUpdate(layer.id, { locked: !layer.locked }); }}
                        className="w-6 h-6 flex items-center justify-center rounded transition-all hover:bg-white/5"
                      >
                        {layer.locked
                          ? <Lock className="w-3.5 h-3.5" style={{ color: '#A855F7' }} />
                          : <Unlock className="w-3.5 h-3.5" style={{ color: '#9CA6C8' }} />}
                      </button>
                    </div>
                  </div>

                  {/* Expanded layer options */}
                  {expandedLayer === layer.id && (
                    <div className="mt-1.5 p-3 rounded-xl" style={{ backgroundColor: '#1A1F3C', border: '1px solid rgba(255,255,255,0.05)' }}>
                      <div className="mb-3">
                        <p className="text-xs mb-1.5 font-medium" style={{ color: '#9CA6C8' }}>Opacity</p>
                        <div className="flex items-center gap-2">
                          <div className="flex-1 relative h-4 flex items-center">
                            <div className="absolute inset-x-0 h-1 rounded-full" style={{ backgroundColor: '#0F1226' }}>
                              <div className="h-full rounded-full" style={{ width: `${layer.opacity}%`, background: GRAD }} />
                            </div>
                            <input
                              type="range" min={0} max={100} value={layer.opacity}
                              onChange={(e) => onLayerUpdate(layer.id, { opacity: Number(e.target.value) })}
                              className="absolute inset-x-0 h-4 opacity-0 cursor-pointer w-full"
                            />
                          </div>
                          <span className="text-xs w-8 text-right tabular-nums" style={{ color: '#C8D0F5' }}>{layer.opacity}%</span>
                        </div>
                      </div>
                      <div>
                        <p className="text-xs mb-1.5 font-medium" style={{ color: '#9CA6C8' }}>Blend Mode</p>
                        <select
                          value={layer.blendMode}
                          onChange={(e) => onLayerUpdate(layer.id, { blendMode: e.target.value })}
                          className="w-full h-8 rounded-lg px-2 text-xs text-white outline-none"
                          style={{ backgroundColor: '#20264D', border: '1px solid rgba(255,255,255,0.08)' }}
                        >
                          {BLEND_MODES.map((m) => <option key={m} value={m.toLowerCase()}>{m}</option>)}
                        </select>
                      </div>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        )}

        {/* HISTORY TAB */}
        {activeTab === 'history' && (
          <div className="flex flex-col gap-1.5">
            {history.length === 0 ? (
              <div className="text-center py-8">
                <Clock className="w-8 h-8 mx-auto mb-2 opacity-30" style={{ color: '#9CA6C8' }} />
                <p className="text-sm" style={{ color: '#9CA6C8' }}>No history yet</p>
              </div>
            ) : (
              [...history].reverse().map((entry, revIdx) => {
                const idx = history.length - 1 - revIdx;
                const isCurrent = idx === historyIndex;
                return (
                  <button
                    key={idx}
                    onClick={() => onHistoryRestore(idx)}
                    className="flex items-center gap-3 p-2.5 rounded-lg text-left transition-all w-full"
                    style={{
                      backgroundColor: isCurrent ? 'rgba(168,85,247,0.12)' : 'transparent',
                      border: isCurrent ? '1px solid rgba(168,85,247,0.3)' : '1px solid transparent',
                    }}
                  >
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: isCurrent ? GRAD : '#20264D' }}>
                      <RotateCw className="w-3.5 h-3.5 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium truncate" style={{ color: isCurrent ? '#fff' : '#C8D0F5' }}>{entry.label}</p>
                      <p className="text-xs" style={{ color: '#9CA6C8' }}>Step {idx + 1}</p>
                    </div>
                    {isCurrent && <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: '#A855F7' }} />}
                  </button>
                );
              })
            )}
          </div>
        )}

        {/* PROPERTIES TAB */}
        {activeTab === 'properties' && (
          <div className="flex flex-col gap-3">
            {!hasImage ? (
              <div className="text-center py-8">
                <Sliders className="w-8 h-8 mx-auto mb-2 opacity-30" style={{ color: '#9CA6C8' }} />
                <p className="text-sm" style={{ color: '#9CA6C8' }}>Upload an image to see properties</p>
              </div>
            ) : (
              <>
                <Section title="Transform">
                  <Row label="Rotation" value={`${rotation}°`} />
                </Section>
                <Section title="Adjustments">
                  <Row label="Brightness" value={`${filters.brightness}%`} />
                  <Row label="Contrast" value={`${filters.contrast}%`} />
                  <Row label="Saturation" value={`${filters.saturation}%`} />
                  <Row label="Hue" value={`${filters.hue}°`} />
                  <Row label="Blur" value={`${filters.blur}px`} />
                  <Row label="Grayscale" value={`${filters.grayscale}%`} />
                  <Row label="Sepia" value={`${filters.sepia}%`} />
                  <Row label="Invert" value={`${filters.invert}%`} />
                  <Row label="Opacity" value={`${filters.opacity}%`} />
                </Section>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl p-3" style={{ backgroundColor: '#20264D', border: '1px solid rgba(255,255,255,0.05)' }}>
      <p className="text-xs font-semibold uppercase tracking-wider mb-2.5" style={{ color: '#9CA6C8' }}>{title}</p>
      <div className="flex flex-col gap-1.5">{children}</div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between items-center">
      <span className="text-xs" style={{ color: '#9CA6C8' }}>{label}</span>
      <span className="text-xs font-medium tabular-nums" style={{ color: '#C8D0F5' }}>{value}</span>
    </div>
  );
}
