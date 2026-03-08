import { File, Folder, Image, Video, FileText, Music } from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import type { FileItem } from '@/types';
import useLibraryStore from '@/stores/libraryStore';
import { formatBytes } from '@/lib/utils';
import { format } from 'date-fns';

interface FileListProps {
  files: FileItem[];
  onFileClick: (file: FileItem) => void;
}

export default function FileList({ files, onFileClick }: FileListProps) {
  const { selectedFiles, toggleSelect } = useLibraryStore();

  const getFileIcon = (mimeType: string) => {
    if (mimeType === 'folder') return <Folder className="h-5 w-5 text-blue-500" />;
    if (mimeType.startsWith('image/')) return <Image className="h-5 w-5 text-green-500" />;
    if (mimeType.startsWith('video/')) return <Video className="h-5 w-5 text-purple-500" />;
    if (mimeType.startsWith('audio/')) return <Music className="h-5 w-5 text-pink-500" />;
    if (mimeType.includes('text') || mimeType.includes('document')) {
      return <FileText className="h-5 w-5 text-orange-500" />;
    }
    return <File className="h-5 w-5 text-gray-500" />;
  };

  const getFileTypeBadge = (mimeType: string) => {
    if (mimeType === 'folder') return 'Folder';
    const type = mimeType.split('/')[0];
    return type.charAt(0).toUpperCase() + type.slice(1);
  };

  return (
    <div className="border rounded-lg overflow-hidden">
      {/* Header */}
      <div className="grid grid-cols-12 gap-4 p-3 bg-muted font-medium text-sm border-b">
        <div className="col-span-1"></div>
        <div className="col-span-5">Name</div>
        <div className="col-span-2">Type</div>
        <div className="col-span-2">Size</div>
        <div className="col-span-2">Modified</div>
      </div>

      {/* Rows */}
      <div className="divide-y">
        {files.map((file) => (
          <div
            key={file.id}
            className="grid grid-cols-12 gap-4 p-3 hover:bg-muted/50 cursor-pointer transition-colors"
            onClick={() => onFileClick(file)}
          >
            {/* Checkbox */}
            <div
              className="col-span-1 flex items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <Checkbox
                checked={selectedFiles.includes(file.id)}
                onCheckedChange={() => toggleSelect(file.id)}
                aria-label={`Select ${file.name}`}
              />
            </div>

            {/* Name with Icon */}
            <div className="col-span-5 flex items-center gap-2 min-w-0">
              {getFileIcon(file.mimeType)}
              <span className="truncate" title={file.name}>
                {file.name}
              </span>
            </div>

            {/* Type */}
            <div className="col-span-2 flex items-center">
              <Badge variant="secondary" className="text-xs">
                {getFileTypeBadge(file.mimeType)}
              </Badge>
            </div>

            {/* Size */}
            <div className="col-span-2 flex items-center text-sm text-muted-foreground">
              {file.mimeType !== 'folder' ? formatBytes(file.size) : '-'}
            </div>

            {/* Modified */}
            <div className="col-span-2 flex items-center text-sm text-muted-foreground">
              {format(new Date(file.updatedAt), 'MMM d, yyyy')}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
