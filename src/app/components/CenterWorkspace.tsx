import { useState, useRef } from 'react';
import { Upload as UploadIcon } from 'lucide-react';

interface CenterWorkspaceProps {
  image: string | null;
  onImageUpload: (imageUrl: string) => void;
}

export function CenterWorkspace({ image, onImageUpload }: CenterWorkspaceProps) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFile(files[0]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFile(files[0]);
    }
  };

  const handleFile = (file: File) => {
    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        if (e.target?.result) {
          onImageUpload(e.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  if (image) {
    return (
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="relative max-w-full max-h-full">
          <img 
            src={image} 
            alt="Uploaded" 
            className="max-w-full max-h-[calc(100vh-200px)] object-contain rounded-lg"
            style={{ boxShadow: '0 0 0 1px rgba(255,255,255,0.08)' }}
          />
        </div>
      </div>
    );
  }

  return (
    <div 
      className="flex-1 flex items-center justify-center p-8"
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <div 
        className="flex flex-col items-center justify-center gap-6 max-w-md w-full p-12 rounded-2xl transition-all"
        style={{
          backgroundColor: isDragging ? '#20264D' : 'transparent',
          border: isDragging ? '2px dashed #A855F7' : '2px dashed rgba(255,255,255,0.1)',
        }}
      >
        {/* Upload Icon */}
        <div 
          className="w-24 h-24 rounded-full flex items-center justify-center"
          style={{ background: 'linear-gradient(135deg, #A855F7 0%, #3B82F6 100%)' }}
        >
          <UploadIcon className="w-12 h-12 text-white" />
        </div>

        {/* Heading */}
        <div className="text-center">
          <h2 className="text-white mb-2" style={{ fontSize: '18px', fontWeight: 700 }}>
            Upload Your Image
          </h2>
          <p style={{ color: '#C9D2FF', fontSize: '14px' }}>
            Start editing your photos with focused design tools.
          </p>
        </div>

        {/* Upload Button */}
        <button
          onClick={handleUploadClick}
          className="px-8 py-3 text-white rounded-xl transition-all hover:shadow-lg hover:scale-105"
          style={{
            background: 'linear-gradient(135deg, #A855F7 0%, #3B82F6 100%)',
            fontSize: '15px',
            fontWeight: 600,
            boxShadow: '0 4px 14px rgba(168, 85, 247, 0.3)',
          }}
        >
          Upload Image
        </button>

        {/* Drag & Drop Text */}
        <p 
          className="cursor-pointer hover:underline"
          style={{ color: '#C9D2FF', fontSize: '14px' }}
          onClick={handleUploadClick}
        >
          Drag & Drop Image Here
        </p>

        {/* Supported Formats */}
        <p style={{ color: '#C9D2FF', fontSize: '12px', opacity: 0.7 }}>
          Supported formats: PNG • JPG • JPEG • WEBP
        </p>

        {/* Hidden File Input */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/png,image/jpeg,image/jpg,image/webp"
          onChange={handleFileInput}
          className="hidden"
        />
      </div>
    </div>
  );
}
