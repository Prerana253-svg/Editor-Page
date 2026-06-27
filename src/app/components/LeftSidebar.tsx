import { 
  Home, 
  Upload, 
  Crop, 
  SlidersHorizontal, 
  Type, 
  Paintbrush, 
  Layers, 
  Download, 
  Settings 
} from 'lucide-react';

interface LeftSidebarProps {
  selectedTool: string;
  onToolSelect: (tool: string) => void;
}

const tools = [
  { id: 'home', icon: Home, label: 'Home' },
  { id: 'upload', icon: Upload, label: 'Upload' },
  { id: 'crop', icon: Crop, label: 'Crop' },
  { id: 'adjust', icon: SlidersHorizontal, label: 'Adjust' },
  { id: 'text', icon: Type, label: 'Text' },
  { id: 'brush', icon: Paintbrush, label: 'Brush' },
  { id: 'layers', icon: Layers, label: 'Layers' },
  { id: 'export', icon: Download, label: 'Export' },
  { id: 'settings', icon: Settings, label: 'Settings' },
];

export function LeftSidebar({ selectedTool, onToolSelect }: LeftSidebarProps) {
  return (
    <div 
      className="w-[70px] flex flex-col items-center py-6 gap-2"
      style={{ backgroundColor: '#181C3A' }}
    >
      {tools.map((tool) => {
        const Icon = tool.icon;
        const isSelected = selectedTool === tool.id;
        
        return (
          <button
            key={tool.id}
            onClick={() => onToolSelect(tool.id)}
            className="group relative w-12 h-12 flex items-center justify-center rounded-xl transition-all hover:bg-white/5"
            style={isSelected ? {
              background: 'linear-gradient(135deg, #A855F7 0%, #3B82F6 100%)',
            } : undefined}
            title={tool.label}
          >
            <Icon className="w-5 h-5 text-white" />
            
            {/* Tooltip on hover */}
            <div className="absolute left-full ml-2 px-3 py-1.5 bg-gray-900 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50">
              {tool.label}
            </div>
          </button>
        );
      })}
    </div>
  );
}
