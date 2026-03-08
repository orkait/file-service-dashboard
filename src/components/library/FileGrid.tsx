import { File, Folder, Image, Video, FileText, Music } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import type { FileItem } from '@/types';
import useLibraryStore from '@/stores/libraryStore';
import { formatBytes } from '@/lib/utils';

interface FileGridProps {
  files: FileItem[];
  onFileClick: (file: FileItem) => void;
}

export default function FileGrid({ files, onFileClick }: FileGridProps) {
  const { selectedFiles, toggleSelect } = useLibraryStore();

  const getFileIcon = (mimeType: string) => {
    if (mimeType === 'folder') return <Folder className="h-12 w-12 text-blue-500" />;
    if (mimeType.startsWith('image/')) return <Image className="h-12 w-12 text-green-500" />;
    if (mimeType.startsWith('video/')) return <Video className="h-12 w-12 text-purple-500" />;
    if (mimeType.startsWith('audio/')) return <Music className="h-12 w-12 text-pink-500" />;
    if (mimeType.includes('text') || mimeType.includes('document')) {
      return <FileText className="h-12 w-12 text-orange-500" />;
    }
    return <File className="h-12 w-12 text-gray-500" />;
  };

  const getFileTypeBadge = (mimeType: string) => {
    if (mimeType === 'folder') return 'Folder';
    const type = mimeType.split('/')[0];
    return type.charAt(0).toUpperCase() + type.slice(1);
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4 p-4">
      {files.map((file) => (
        <Card
          key={file.id}
          className="relative group cursor-pointer hover:shadow-lg transition-shadow"
          onClick={() => onFileClick(file)}
        >
          {/* Checkbox */}
          <div
            className="absolute top-2 left-2 z-10"
            onClick={(e) => e.stopPropagation()}
          >
            <Checkbox
              checked={selectedFiles.includes(file.id)}
              onCheckedChange={() => toggleSelect(file.id)}
              aria-label={`Select ${file.name}`}
            />
          </div>

          {/* File Icon/Thumbnail */}
          <div className="flex items-center justify-center h-32 bg-muted">
            {getFileIcon(file.mimeType)}
          </div>

          {/* File Info */}
          <div className="p-3 space-y-1">
            <div className="flex items-start justify-between gap-2">
              <p className="text-sm font-medium truncate flex-1" title={file.name}>
                {file.name}
              </p>
              <Badge variant="secondary" className="text-xs shrink-0">
                {getFileTypeBadge(file.mimeType)}
              </Badge>
            </div>
            {file.mimeType !== 'folder' && (
              <p className="text-xs text-muted-foreground">
                {formatBytes(file.size)}
              </p>
            )}
          </div>
        </Card>
      ))}
    </div>
  );
}
