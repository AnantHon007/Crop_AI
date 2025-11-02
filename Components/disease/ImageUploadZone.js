import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Upload, Camera, ImageIcon } from "lucide-react";

export default function ImageUploadZone({ onImageSelect }) {
  const [dragActive, setDragActive] = React.useState(false);
  const fileInputRef = React.useRef(null);

  const handleDrag = React.useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = React.useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    const files = Array.from(e.dataTransfer.files);
    const imageFile = files.find(file => file.type.startsWith('image/'));
    
    if (imageFile) {
      onImageSelect(imageFile);
    }
  }, [onImageSelect]);

  const handleFileInput = (e) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      onImageSelect(file);
    }
  };

  const handleBrowseClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <Card className="shadow-lg bg-white/80 backdrop-blur-sm border-green-200">
      <CardContent className="p-0">
        <div
          className={`border-2 border-dashed rounded-xl p-12 text-center transition-all duration-300 ${
            dragActive 
              ? "border-green-400 bg-green-50" 
              : "border-green-300 hover:border-green-400 hover:bg-green-50"
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileInput}
            className="hidden"
          />
          
          <div className="space-y-6">
            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto">
              <ImageIcon className="w-12 h-12 text-green-600" />
            </div>
            
            <div>
              <h3 className="text-xl font-bold text-green-800 mb-2">Upload Crop Image</h3>
              <p className="text-green-600 mb-6">
                Drag & drop your crop photo here, or click to browse
              </p>
            </div>

            <div className="flex justify-center gap-4">
              <Button
                onClick={handleBrowseClick}
                className="bg-green-600 hover:bg-green-700"
              >
                <Upload className="w-4 h-4 mr-2" />
                Browse Files
              </Button>
              <Button
                variant="outline"
                onClick={handleBrowseClick}
                className="border-green-300 text-green-700 hover:bg-green-50"
              >
                <Camera className="w-4 h-4 mr-2" />
                Take Photo
              </Button>
            </div>

            <div className="text-sm text-green-500 space-y-1">
              <p>Supported formats: JPG, PNG, JPEG</p>
              <p>For best results, take clear, well-lit photos of affected areas</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}