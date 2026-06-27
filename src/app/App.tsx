import { useState, useCallback, useRef } from 'react';
import { TopNav } from './components/TopNav';
import { LeftToolbar } from './components/LeftToolbar';
import { LeftPropertiesPanel } from './components/LeftPropertiesPanel';
import { CenterCanvas } from './components/CenterCanvas';
import { RightSidebar } from './components/RightSidebar';
import { BottomToolbar } from './components/BottomToolbar';

export interface ImageFilters {
  brightness: number;
  contrast: number;
  saturation: number;
  hue: number;
  blur: number;
  sepia: number;
  grayscale: number;
  invert: number;
  opacity: number;
}

export interface Layer {
  id: string;
  name: string;
  visible: boolean;
  locked: boolean;
  opacity: number;
  blendMode: string;
  selected: boolean;
  thumbnail?: string;
}

export interface HistoryEntry {
  image: string;
  filters: ImageFilters;
  rotation: number;
  flipH: boolean;
  flipV: boolean;
  label: string;
}

const DEFAULT_FILTERS: ImageFilters = {
  brightness: 100,
  contrast: 100,
  saturation: 100,
  hue: 0,
  blur: 0,
  sepia: 0,
  grayscale: 0,
  invert: 0,
  opacity: 100,
};

export type ToolId =
  | 'home' | 'upload' | 'crop' | 'resize' | 'rotate'
  | 'adjust' | 'filters' | 'brush' | 'text'
  | 'stickers' | 'layers' | 'settings';

export default function App() {
  const [selectedTool, setSelectedTool] = useState<ToolId>('home');
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [filters, setFilters] = useState<ImageFilters>(DEFAULT_FILTERS);
  const [rotation, setRotation] = useState(0);
  const [flipH, setFlipH] = useState(false);
  const [flipV, setFlipV] = useState(false);
  const [zoom, setZoom] = useState(100);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [layers, setLayers] = useState<Layer[]>([]);
  const [rightTab, setRightTab] = useState<'layers' | 'history' | 'properties'>('layers');
  const [cropActive, setCropActive] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const pushHistory = useCallback(
    (img: string, f: ImageFilters, r: number, fh: boolean, fv: boolean, label: string) => {
      const entry: HistoryEntry = { image: img, filters: f, rotation: r, flipH: fh, flipV: fv, label };
      setHistory((prev) => {
        const trimmed = prev.slice(0, historyIndex + 1);
        return [...trimmed, entry].slice(-30);
      });
      setHistoryIndex((prev) => Math.min(prev + 1, 29));
    },
    [historyIndex]
  );

  const handleImageUpload = useCallback(
    (imageUrl: string) => {
      const newFilters = { ...DEFAULT_FILTERS };
      const newLayer: Layer = {
        id: Date.now().toString(),
        name: 'Background',
        visible: true,
        locked: false,
        opacity: 100,
        blendMode: 'normal',
        selected: true,
        thumbnail: imageUrl,
      };
      setUploadedImage(imageUrl);
      setFilters(newFilters);
      setRotation(0);
      setFlipH(false);
      setFlipV(false);
      setLayers([newLayer]);
      setHistory([{ image: imageUrl, filters: newFilters, rotation: 0, flipH: false, flipV: false, label: 'Original' }]);
      setHistoryIndex(0);
      setSelectedTool('adjust');
    },
    []
  );

  const handleFilterChange = useCallback(
    (key: keyof ImageFilters, value: number) => {
      setFilters((prev) => ({ ...prev, [key]: value }));
    },
    []
  );

  const handleApplyFilters = useCallback(() => {
    if (!uploadedImage) return;
    pushHistory(uploadedImage, filters, rotation, flipH, flipV, 'Adjust');
  }, [uploadedImage, filters, rotation, flipH, flipV, pushHistory]);

  const handleRotate = useCallback(
    (deg: number) => {
      const newRot = (rotation + deg + 360) % 360;
      setRotation(newRot);
      if (uploadedImage) pushHistory(uploadedImage, filters, newRot, flipH, flipV, `Rotate ${deg > 0 ? '+' : ''}${deg}°`);
    },
    [rotation, uploadedImage, filters, flipH, flipV, pushHistory]
  );

  const handleFlip = useCallback(
    (axis: 'h' | 'v') => {
      if (axis === 'h') {
        setFlipH((p) => {
          if (uploadedImage) pushHistory(uploadedImage, filters, rotation, !p, flipV, 'Flip Horizontal');
          return !p;
        });
      } else {
        setFlipV((p) => {
          if (uploadedImage) pushHistory(uploadedImage, filters, rotation, flipH, !p, 'Flip Vertical');
          return !p;
        });
      }
    },
    [uploadedImage, filters, rotation, flipH, flipV, pushHistory]
  );

  const handleUndo = useCallback(() => {
    if (historyIndex <= 0) return;
    const prev = historyIndex - 1;
    const entry = history[prev];
    setUploadedImage(entry.image);
    setFilters(entry.filters);
    setRotation(entry.rotation);
    setFlipH(entry.flipH);
    setFlipV(entry.flipV);
    setHistoryIndex(prev);
  }, [history, historyIndex]);

  const handleRedo = useCallback(() => {
    if (historyIndex >= history.length - 1) return;
    const next = historyIndex + 1;
    const entry = history[next];
    setUploadedImage(entry.image);
    setFilters(entry.filters);
    setRotation(entry.rotation);
    setFlipH(entry.flipH);
    setFlipV(entry.flipV);
    setHistoryIndex(next);
  }, [history, historyIndex]);

  const handlePresetFilter = useCallback(
    (preset: string) => {
      setSelectedFilter(preset);
      const presets: Record<string, Partial<ImageFilters>> = {
        none: DEFAULT_FILTERS,
        vivid: { brightness: 105, contrast: 115, saturation: 140 },
        matte: { brightness: 108, contrast: 90, saturation: 80, sepia: 10 },
        noir: { grayscale: 100, contrast: 120, brightness: 90 },
        fade: { brightness: 115, contrast: 85, saturation: 75, sepia: 15 },
        chrome: { brightness: 110, contrast: 110, saturation: 90, hue: 10 },
        warm: { brightness: 105, saturation: 110, hue: 15, sepia: 20 },
        cool: { brightness: 102, saturation: 110, hue: -20 },
        vintage: { brightness: 100, contrast: 95, saturation: 80, sepia: 35 },
        cinematic: { brightness: 95, contrast: 130, saturation: 85 },
      };
      const p = presets[preset] || {};
      const newF = { ...DEFAULT_FILTERS, ...p };
      setFilters(newF);
    },
    []
  );

  const handleResetFilters = useCallback(() => {
    setFilters(DEFAULT_FILTERS);
    setRotation(0);
    setFlipH(false);
    setFlipV(false);
    setSelectedFilter(null);
  }, []);

  const handleExport = useCallback(() => {
    if (!uploadedImage) return;
    const canvas = document.createElement('canvas');
    const img = new Image();
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.filter = [
        `brightness(${filters.brightness}%)`,
        `contrast(${filters.contrast}%)`,
        `saturate(${filters.saturation}%)`,
        `hue-rotate(${filters.hue}deg)`,
        `blur(${filters.blur}px)`,
        `sepia(${filters.sepia}%)`,
        `grayscale(${filters.grayscale}%)`,
        `invert(${filters.invert}%)`,
        `opacity(${filters.opacity}%)`,
      ].join(' ');
      ctx.save();
      ctx.translate(canvas.width / 2, canvas.height / 2);
      ctx.rotate((rotation * Math.PI) / 180);
      ctx.scale(flipH ? -1 : 1, flipV ? -1 : 1);
      ctx.drawImage(img, -img.width / 2, -img.height / 2);
      ctx.restore();
      const link = document.createElement('a');
      link.download = 'pixelden-export.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
    };
    img.src = uploadedImage;
  }, [uploadedImage, filters, rotation, flipH, flipV]);

  const handleSave = useCallback(() => {
    if (!uploadedImage) return;
    handleExport();
  }, [uploadedImage, handleExport]);

  const handleOpenFile = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const file = files[0];
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (ev) => {
          if (ev.target?.result) handleImageUpload(ev.target.result as string);
        };
        reader.readAsDataURL(file);
      }
    }
    e.target.value = '';
  };

  const handleLayerUpdate = useCallback((id: string, updates: Partial<Layer>) => {
    setLayers((prev) => prev.map((l) => (l.id === id ? { ...l, ...updates } : l)));
  }, []);

  const handleLayerSelect = useCallback((id: string) => {
    setLayers((prev) => prev.map((l) => ({ ...l, selected: l.id === id })));
  }, []);

  return (
    <div className="h-screen flex flex-col overflow-hidden" style={{ backgroundColor: '#0F1226', fontFamily: 'Inter, sans-serif' }}>
      <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileInput} className="hidden" />

      <TopNav
        hasImage={!!uploadedImage}
        onImport={handleOpenFile}
        onExport={handleExport}
        onSave={handleSave}
      />

      <div className="flex-1 flex overflow-hidden">
        <LeftToolbar selectedTool={selectedTool} onToolSelect={setSelectedTool} />

        {uploadedImage && (
          <LeftPropertiesPanel
            selectedTool={selectedTool}
            filters={filters}
            rotation={rotation}
            flipH={flipH}
            flipV={flipV}
            selectedFilter={selectedFilter}
            onFilterChange={handleFilterChange}
            onRotate={handleRotate}
            onFlip={handleFlip}
            onApply={handleApplyFilters}
            onReset={handleResetFilters}
            onPresetFilter={handlePresetFilter}
            onUpload={handleOpenFile}
            cropActive={cropActive}
            onCropToggle={() => setCropActive((p) => !p)}
          />
        )}

        <CenterCanvas
          image={uploadedImage}
          filters={filters}
          rotation={rotation}
          flipH={flipH}
          flipV={flipV}
          zoom={zoom}
          cropActive={cropActive}
          onImageUpload={handleImageUpload}
          onToolSelect={setSelectedTool}
          onOpenFile={handleOpenFile}
        />

        <RightSidebar
          hasImage={!!uploadedImage}
          layers={layers}
          history={history}
          historyIndex={historyIndex}
          filters={filters}
          rotation={rotation}
          activeTab={rightTab}
          onTabChange={setRightTab}
          onLayerUpdate={handleLayerUpdate}
          onLayerSelect={handleLayerSelect}
          onHistoryRestore={(idx) => {
            const entry = history[idx];
            setUploadedImage(entry.image);
            setFilters(entry.filters);
            setRotation(entry.rotation);
            setFlipH(entry.flipH);
            setFlipV(entry.flipV);
            setHistoryIndex(idx);
          }}
        />
      </div>

      <BottomToolbar
        zoom={zoom}
        onZoomIn={() => setZoom((p) => Math.min(p + 10, 300))}
        onZoomOut={() => setZoom((p) => Math.max(p - 10, 10))}
        onZoomChange={setZoom}
        onFitScreen={() => setZoom(100)}
        onUndo={handleUndo}
        onRedo={handleRedo}
        canUndo={historyIndex > 0}
        canRedo={historyIndex < history.length - 1}
        onSave={handleSave}
        onExport={handleExport}
        hasImage={!!uploadedImage}
      />
    </div>
  );
}
