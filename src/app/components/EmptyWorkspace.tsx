import { Upload, FolderOpen, ImageIcon } from 'lucide-react';
import { Button } from './ui/button';
import { motion } from 'motion/react';

interface EmptyWorkspaceProps {
  onFileSelect: (file: File) => void;
  isDragging: boolean;
}

export function EmptyWorkspace({ onFileSelect, isDragging }: EmptyWorkspaceProps) {
  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onFileSelect(file);
    }
  };

  return (
    <div className="flex-1 flex items-center justify-center p-8">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl w-full text-center"
      >
        {/* Icon */}
        <div className="mb-6 flex justify-center">
          <div className={`w-24 h-24 rounded-2xl bg-gradient-to-r from-[#A855F7]/20 to-[#3B82F6]/20 flex items-center justify-center transition-all duration-300 ${isDragging ? 'scale-110 shadow-lg shadow-purple-500/30' : ''}`}>
            <ImageIcon className="w-12 h-12 text-[#A855F7]" />
          </div>
        </div>

        {/* Title */}
        <h1 className="text-3xl font-semibold text-white mb-3">
          Start Editing with PixelDen
        </h1>

        {/* Subtitle */}
        <p className="text-[#CBD5FF] mb-8 leading-relaxed">
          Upload an image to begin editing with crop, filters, adjustments,<br />
          layers, text, brush tools, and export-ready controls.
        </p>

        {/* Buttons */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <label htmlFor="file-upload">
            <Button 
              className="bg-gradient-to-r from-[#A855F7] to-[#3B82F6] text-white hover:opacity-90 transition-opacity shadow-lg shadow-purple-500/30 px-8 h-12 text-base cursor-pointer"
              asChild
            >
              <span>
                <Upload className="w-5 h-5 mr-2" />
                Upload Image
              </span>
            </Button>
          </label>
          <input
            id="file-upload"
            type="file"
            accept="image/png,image/jpeg,image/jpg,image/webp,image/svg+xml"
            onChange={handleFileInput}
            className="hidden"
          />
          
          <Button 
            variant="outline"
            className="h-12 px-8 bg-transparent border-white/20 text-[#CBD5FF] hover:bg-white/5 hover:text-white text-base"
          >
            <FolderOpen className="w-5 h-5 mr-2" />
            Browse Templates
          </Button>
        </div>

        {/* Drop Area */}
        <div className={`border-2 border-dashed rounded-2xl p-12 transition-all duration-300 ${
          isDragging 
            ? 'border-[#A855F7] bg-[#A855F7]/10 shadow-lg shadow-purple-500/20' 
            : 'border-white/[0.08] bg-[#181C3A]/50'
        }`}>
          <p className="text-white mb-2">
            Drag & Drop your image here
          </p>
          <p className="text-[#94A3B8] text-sm">
            Supported formats: <span className="text-[#CBD5FF]">PNG • JPG • JPEG • WEBP • SVG</span>
          </p>
          <p className="text-[#94A3B8] text-sm mt-1">
            Maximum file size: <span className="text-[#CBD5FF]">100 MB</span>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
