import React from 'react';
import {
  Home, Upload, Crop, Maximize2, RotateCw, SlidersHorizontal,
  Layers, Paintbrush, Film, Type, Smile, Settings,
} from 'lucide-react';
import type { ToolId } from '../App';

interface Props {
  selectedTool: ToolId;
  onToolSelect: (tool: ToolId) => void;
}

const TOOLS: { id: ToolId; icon: React.ElementType; label: string }[] = [
  { id: 'home', icon: Home, label: 'Home' },
  { id: 'upload', icon: Upload, label: 'Upload' },
  { id: 'crop', icon: Crop, label: 'Crop' },
  { id: 'resize', icon: Maximize2, label: 'Resize' },
  { id: 'rotate', icon: RotateCw, label: 'Rotate' },
  { id: 'adjust', icon: SlidersHorizontal, label: 'Adjust' },
  { id: 'filters', icon: Film, label: 'Filters' },
  { id: 'brush', icon: Paintbrush, label: 'Brush' },
  { id: 'text', icon: Type, label: 'Text' },
  { id: 'stickers', icon: Smile, label: 'Stickers' },
  { id: 'layers', icon: Layers, label: 'Layers' },
  { id: 'settings', icon: Settings, label: 'Settings' },
];

export function LeftToolbar({ selectedTool, onToolSelect }: Props) {
  return (
    <div
      className="w-[70px] flex flex-col items-center py-4 gap-1 overflow-y-auto"
      style={{ backgroundColor: '#181C3A', borderRight: '1px solid rgba(255,255,255,0.06)' }}
    >
      {TOOLS.map(({ id, icon: Icon, label }) => {
        const active = selectedTool === id;
        return (
          <button
            key={id}
            onClick={() => onToolSelect(id)}
            title={label}
            className="group relative w-12 h-12 flex flex-col items-center justify-center rounded-xl transition-all duration-200 hover:scale-105"
            style={
              active
                ? { background: 'linear-gradient(135deg, #A855F7 0%, #3B82F6 100%)', boxShadow: '0 4px 16px rgba(168,85,247,0.35)' }
                : { background: 'transparent' }
            }
            onMouseEnter={(e) => {
              if (!active) (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.06)';
            }}
            onMouseLeave={(e) => {
              if (!active) (e.currentTarget as HTMLElement).style.background = 'transparent';
            }}
          >
            <Icon className="w-[18px] h-[18px] text-white" strokeWidth={active ? 2.2 : 1.6} />
            <div
              className="absolute left-[calc(100%+10px)] top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-lg text-xs font-medium whitespace-nowrap pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity z-50"
              style={{ backgroundColor: '#20264D', color: '#C8D0F5', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 4px 12px rgba(0,0,0,0.4)' }}
            >
              {label}
              <div className="absolute right-full top-1/2 -translate-y-1/2 mr-[-1px] w-0 h-0" style={{ borderTop: '4px solid transparent', borderBottom: '4px solid transparent', borderRight: '5px solid #20264D' }} />
            </div>
          </button>
        );
      })}
    </div>
  );
}
