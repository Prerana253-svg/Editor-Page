import { Search, Bell, Upload, Download, User, Aperture } from 'lucide-react';

interface Props {
  hasImage: boolean;
  onImport: () => void;
  onExport: () => void;
  onSave: () => void;
}

const GRAD = 'linear-gradient(90deg, #A855F7 0%, #3B82F6 100%)';

export function TopNav({ hasImage, onImport, onExport, onSave }: Props) {
  return (
    <nav
      className="h-[68px] flex items-center justify-between px-5 flex-shrink-0"
      style={{ backgroundColor: '#181C3A', borderBottom: '1px solid rgba(255,255,255,0.07)' }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 min-w-[160px]">
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center"
          style={{ background: GRAD, boxShadow: '0 4px 14px rgba(168,85,247,0.4)' }}
        >
          <Aperture className="w-5 h-5 text-white" />
        </div>
        <span className="text-white font-bold text-xl tracking-tight">PixelDen</span>
      </div>

      {/* Search */}
      <div className="flex-1 max-w-sm mx-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: '#9CA6C8' }} />
          <input
            type="text"
            placeholder="Search tools, filters, presets..."
            className="w-full pl-10 pr-4 py-2 rounded-xl text-sm outline-none transition-all"
            style={{
              backgroundColor: '#20264D',
              border: '1px solid rgba(255,255,255,0.08)',
              color: '#fff',
            }}
            onFocus={(e) => (e.currentTarget.style.border = '1px solid rgba(168,85,247,0.5)')}
            onBlur={(e) => (e.currentTarget.style.border = '1px solid rgba(255,255,255,0.08)')}
          />
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2.5">
        <button
          onClick={onImport}
          className="flex items-center gap-2 px-4 h-9 rounded-xl text-white text-sm font-semibold transition-all hover:opacity-90 hover:scale-[1.02]"
          style={{ background: GRAD, boxShadow: '0 4px 14px rgba(168,85,247,0.3)' }}
        >
          <Upload className="w-4 h-4" />
          Import
        </button>

        {hasImage && (
          <button
            onClick={onExport}
            className="flex items-center gap-2 px-4 h-9 rounded-xl text-white text-sm font-semibold transition-all hover:opacity-90 hover:scale-[1.02]"
            style={{ background: GRAD, boxShadow: '0 4px 14px rgba(168,85,247,0.3)' }}
          >
            <Download className="w-4 h-4" />
            Export
          </button>
        )}

        <button
          className="w-9 h-9 rounded-xl flex items-center justify-center transition-all hover:bg-white/5"
          style={{ backgroundColor: '#20264D', border: '1px solid rgba(255,255,255,0.08)' }}
        >
          <Bell className="w-4 h-4" style={{ color: '#C8D0F5' }} />
        </button>

        <button
          className="w-9 h-9 rounded-full flex items-center justify-center transition-all hover:scale-105"
          style={{ background: GRAD, boxShadow: '0 2px 10px rgba(168,85,247,0.4)' }}
        >
          <User className="w-4 h-4 text-white" />
        </button>
      </div>
    </nav>
  );
}
