import { useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Upload, Folder, Lock, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Card } from '@/components/ui/card';
import useUploadStore from '@/stores/uploadStore';
import { toast } from 'sonner';

interface DropZoneProps {
  folder: string;
  isPublic: boolean;
  onFolderChange: (folder: string) => void;
  onPublicChange: (isPublic: boolean) => void;
}

export default function DropZone({
  folder,
  isPublic,
  onFolderChange,
  onPublicChange,
}: DropZoneProps) {
  const { id: projectId } = useParams<{ id: string }>();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const { addToQueue, startUpload } = useUploadStore();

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
    
    const files = Array.from(e.dataTransfer.files);
    handleFiles(files);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      handleFiles(files);
    }
  };

  const handleFiles = (files: File[]) => {
    if (!projectId) {
      toast.error('No project selected');
      return;
    }

    files.forEach((file) => {
      const queueItem = addToQueue(file, folder, isPublic);
      // Start upload immediately
      startUpload(queueItem.id, projectId);
    });

    toast.success(`Added ${files.length} file(s) to upload queue`);
  };

  return (
    <Card className="p-6">
      <div className="space-y-4">
        {/* Folder Selection */}
        <div className="space-y-2">
          <Label htmlFor="folder" className="flex items-center gap-2">
            <Folder className="h-4 w-4" />
            Upload to Folder
          </Label>
          <Input
            id="folder"
            value={folder}
            onChange={(e) => onFolderChange(e.target.value)}
            placeholder="/"
          />
        </div>

        {/* Public/Private Toggle */}
        <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
          <div className="flex items-center gap-2">
            {isPublic ? (
              <Globe className="h-4 w-4 text-green-500" />
            ) : (
              <Lock className="h-4 w-4 text-orange-500" />
            )}
            <div>
              <Label htmlFor="public-toggle" className="cursor-pointer">
                {isPublic ? 'Public Files' : 'Private Files'}
              </Label>
              <p className="text-xs text-muted-foreground">
                {isPublic
                  ? 'Files will be publicly accessible via static URL'
                  : 'Files require authentication to access'}
              </p>
            </div>
          </div>
          <Switch
            id="public-toggle"
            checked={isPublic}
            onCheckedChange={onPublicChange}
          />
        </div>

        {/* Drop Zone */}
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`
            border-2 border-dashed rounded-lg p-12 text-center transition-colors cursor-pointer
            ${isDragging ? 'border-primary bg-primary/5' : 'border-muted-foreground/25'}
          `}
          onClick={() => fileInputRef.current?.click()}
        >
          <Upload className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
          <p className="text-lg font-medium mb-2">
            Drop files here or click to browse
          </p>
          <p className="text-sm text-muted-foreground">
            Supports all file types • Max 100MB per file
          </p>
          <input
            ref={fileInputRef}
            type="file"
            multiple
            onChange={handleFileSelect}
            className="hidden"
            aria-label="File upload input"
          />
        </div>

        <Button
          variant="outline"
          className="w-full"
          onClick={() => fileInputRef.current?.click()}
        >
          <Upload className="h-4 w-4 mr-2" />
          Select Files
        </Button>
      </div>
    </Card>
  );
}
