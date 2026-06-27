import React, { useState, useRef } from 'react';
import { Upload, ImageIcon, Crop, SlidersHorizontal, Film, RotateCw, Layers, Type } from 'lucide-react';
import type { ImageFilters, ToolId } from '../App';

interface Props {
  image: string | null;
  filters: ImageFilters;
  rotation: number;
  flipH: boolean;
  flipV: boolean;
  zoom: number;
  cropActive: boolean;
  onImageUpload: (url: string) => void;
  onToolSelect: (tool: ToolId) => void;
  onOpenFile: () => void;
}

const DESIGN_SHORTCUTS: { label: string; tool: ToolId; icon: React.ElementType }[] = [
  { label: 'Crop', tool: 'crop', icon: Crop },
  { label: 'Adjust', tool: 'adjust', icon: SlidersHorizontal },
  { label: 'Filters', tool: 'filters', icon: Film },
  { label: 'Rotate', tool: 'rotate', icon: RotateCw },
  { label: 'Layers', tool: 'layers', icon: Layers },
  { label: 'Text', tool: 'text', icon: Type },
];

const GRAD = 'linear-gradient(90deg, #A855F7 0%, #3B82F6 100%)';

function buildFilterString(f: ImageFilters) {
  return [
    `brightness(${f.brightness}%)`,
    `contrast(${f.contrast}%)`,
    `saturate(${f.saturation}%)`,
    `hue-rotate(${f.hue}deg)`,
    `blur(${f.blur}px)`,
    `sepia(${f.sepia}%)`,
    `grayscale(${f.grayscale}%)`,
    `invert(${f.invert}%)`,
    `opacity(${f.opacity}%)`,
  ].join(' ');
}

export function CenterCanvas({
  image, filters, rotation, flipH, flipV, zoom,
  cropActive,
  onImageUpload, onToolSelect, onOpenFile,
}: Props) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file?.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (ev) => { if (ev.target?.result) onImageUpload(ev.target.result as string); };
      reader.readAsDataURL(file);
    }
  };

  const imgStyle: React.CSSProperties = {
    filter: buildFilterString(filters),
    transform: `rotate(${rotation}deg) scaleX(${flipH ? -1 : 1}) scaleY(${flipV ? -1 : 1})`,
    transition: 'filter 0.2s ease, transform 0.25s ease',
    maxWidth: '100%',
    maxHeight: '100%',
    objectFit: 'contain',
    borderRadius: '8px',
    boxShadow: '0 20px 60px rgba(0,0,0,0.6)',
  };

  return (
    <div
      className="flex-1 flex flex-col overflow-hidden relative"
      style={{ backgroundColor: '#0F1226' }}
      onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
    >
      <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={(e) => {
        const file = e.target.files?.[0];
        if (file) {
          const reader = new FileReader();
          reader.onload = (ev) => { if (ev.target?.result) onImageUpload(ev.target.result as string); };
          reader.readAsDataURL(file);
        }
        e.target.value = '';
      }} />

      {/* Design shortcuts bar */}
      {image && (
        <div
          className="flex-shrink-0 px-4 py-2.5 overflow-x-auto"
          style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}
        >
          <div className="flex gap-2 w-max">
            {DESIGN_SHORTCUTS.map(({ label, tool, icon: Icon }) => (
              <button
                key={tool}
                onClick={() => onToolSelect(tool)}
                className="flex items-center gap-1.5 px-3.5 h-8 rounded-full text-xs font-medium whitespace-nowrap transition-all hover:scale-[1.03]"
                style={{
                  backgroundColor: '#20264D',
                  color: '#C8D0F5',
                  border: '1px solid rgba(168,85,247,0.2)',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = GRAD;
                  (e.currentTarget as HTMLElement).style.color = '#fff';
                  (e.currentTarget as HTMLElement).style.border = '1px solid transparent';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = '#20264D';
                  (e.currentTarget as HTMLElement).style.color = '#C8D0F5';
                  (e.currentTarget as HTMLElement).style.border = '1px solid rgba(168,85,247,0.2)';
                }}
              >
                <Icon className="w-3 h-3" />
                {label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Canvas area */}
      <div className="flex-1 relative flex items-center justify-center p-8 overflow-hidden">
        {/* Checkerboard base for canvas */}
        {image && (
          <div
            className="absolute inset-8 rounded-xl opacity-30"
            style={{
              backgroundImage: 'repeating-conic-gradient(#1a1f3c 0% 25%, #0f1226 0% 50%)',
              backgroundSize: '24px 24px',
            }}
          />
        )}

        {/* Drag overlay */}
        {isDragging && (
          <div
            className="absolute inset-0 flex items-center justify-center z-20"
            style={{ backgroundColor: 'rgba(168,85,247,0.12)', border: '2px dashed #A855F7' }}
          >
            <div className="text-center">
              <Upload className="w-12 h-12 mx-auto mb-3" style={{ color: '#A855F7' }} />
              <p className="text-white text-lg font-semibold">Drop image here</p>
            </div>
          </div>
        )}

        {/* Crop overlay */}
        {image && cropActive && (
          <div className="absolute inset-8 z-10 pointer-events-none">
            <div className="absolute inset-8 border-2 border-white" style={{ boxShadow: '0 0 0 9999px rgba(0,0,0,0.5)' }}>
              {/* Rule of thirds */}
              {[1, 2].map((i) => (
                <div key={`v${i}`} className="absolute top-0 bottom-0" style={{ left: `${(i / 3) * 100}%`, width: '1px', backgroundColor: 'rgba(255,255,255,0.35)' }} />
              ))}
              {[1, 2].map((i) => (
                <div key={`h${i}`} className="absolute left-0 right-0" style={{ top: `${(i / 3) * 100}%`, height: '1px', backgroundColor: 'rgba(255,255,255,0.35)' }} />
              ))}
              {/* Corner handles */}
              {[[-2, -2], [undefined, -2], [-2, undefined], [undefined, undefined]].map(([t, l], idx) => (
                <div key={idx} className="absolute w-4 h-4 border-white" style={{ top: t !== undefined ? t : undefined, bottom: t !== undefined ? undefined : -2, left: l !== undefined ? l : undefined, right: l !== undefined ? undefined : -2, borderTopWidth: t !== undefined ? 3 : 0, borderBottomWidth: t !== undefined ? 0 : 3, borderLeftWidth: l !== undefined ? 3 : 0, borderRightWidth: l !== undefined ? 0 : 3 }} />
              ))}
            </div>
          </div>
        )}

        {/* Image */}
        {image ? (
          <div
            className="relative flex items-center justify-center"
            style={{ transform: `scale(${zoom / 100})`, transformOrigin: 'center', transition: 'transform 0.2s ease', maxWidth: '100%', maxHeight: '100%' }}
          >
            <img src={image} alt="Canvas" style={imgStyle} draggable={false} />
          </div>
        ) : (
          /* Empty state */
          <div className="relative z-10 text-center max-w-md">
            <div
              className="w-24 h-24 mx-auto mb-6 rounded-3xl flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, rgba(168,85,247,0.2) 0%, rgba(59,130,246,0.2) 100%)', border: '1px solid rgba(168,85,247,0.2)' }}
            >
              <ImageIcon className="w-12 h-12" style={{ color: '#A855F7' }} />
            </div>
            <h2 className="text-white text-2xl font-bold mb-2">Drop your image here</h2>
            <p className="mb-6 text-sm" style={{ color: '#9CA6C8' }}>Drag & Drop or Browse from your computer</p>

            <button
              onClick={onOpenFile}
              className="flex items-center gap-2 mx-auto px-8 h-11 rounded-xl text-white font-semibold transition-all hover:opacity-90 hover:scale-[1.02] mb-5"
              style={{ background: GRAD, boxShadow: '0 6px 20px rgba(168,85,247,0.35)' }}
            >
              <Upload className="w-4 h-4" />
              Import Image
            </button>

            <p className="text-xs" style={{ color: '#9CA6C8' }}>
              PNG • JPG • JPEG • WEBP • SVG • HEIC&nbsp;&nbsp;·&nbsp;&nbsp;Max 100MB
            </p>

            <div
              className="mt-6 border rounded-xl p-6 text-sm"
              style={{ borderColor: 'rgba(255,255,255,0.07)', color: '#9CA6C8' }}
              onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
            >
              <Upload className="w-6 h-6 mx-auto mb-2 opacity-40" style={{ color: '#A855F7' }} />
              Drag & Drop anywhere to start
            </div>
          </div>
        )}
      </div>

      {/* Zoom indicator */}
      {image && (
        <div
          className="absolute bottom-4 right-4 px-3 py-1.5 rounded-lg text-xs font-medium"
          style={{ backgroundColor: '#20264D', color: '#C8D0F5', border: '1px solid rgba(255,255,255,0.08)' }}
        >
          {zoom}%
        </div>
      )}
    </div>
  );
}
