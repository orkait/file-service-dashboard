import { Card, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { MoreVertical, Download, Trash, Eye, File, FileText, Image as ImageIcon, FileSpreadsheet, Music, Film, Code, Archive } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { formatBytes } from '@/lib/utils';
import type { FileItem } from '@/types';

interface EnhancedFileCardProps {
  file: FileItem;
  selected: boolean;
  onSelect: () => void;
  onClick: () => void;
}

// Helper function to get file icon and color based on mime type
function getFileIconAndColor(mimeType: string): { icon: typeof File; color: string } {
  const type = mimeType.toLowerCase();

  if (type.startsWith('image/')) {
    return { icon: ImageIcon, color: '#4299E1' };
  } else if (type.startsWith('video/')) {
    return { icon: Film, color: '#ED8936' };
  } else if (type.startsWith('audio/')) {
    return { icon: Music, color: '#805AD5' };
  } else if (type.includes('pdf')) {
    return { icon: FileText, color: '#E53E3E' };
  } else if (type.includes('spreadsheet') || type.includes('excel')) {
    return { icon: FileSpreadsheet, color: '#38A169' };
  } else if (type.includes('document') || type.includes('word') || type.includes('text')) {
    return { icon: FileText, color: '#2B6CB0' };
  } else if (type.includes('json') || type.includes('javascript') || type.includes('typescript') || type.includes('html') || type.includes('css') || type.includes('xml')) {
    return { icon: Code, color: '#319795' };
  } else if (type.includes('zip') || type.includes('rar') || type.includes('archive')) {
    return { icon: Archive, color: '#D69E2E' };
  }

  return { icon: File, color: '#A0AEC0' };
}

export default function EnhancedFileCard({ file, selected, onSelect, onClick }: EnhancedFileCardProps) {
  const { icon: IconComponent, color } = getFileIconAndColor(file.mimeType);

  return (
    <Card
      className="relative group hover:shadow-md transition-shadow cursor-pointer"
      onClick={onClick}
    >
      {/* Checkbox */}
      <div className="absolute top-2 left-2 z-10" onClick={(e) => e.stopPropagation()}>
        <Checkbox checked={selected} onCheckedChange={onSelect} />
      </div>

      {/* Three-dot menu */}
      <div className="absolute top-2 right-2 z-10" onClick={(e) => e.stopPropagation()}>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>
              <Eye className="mr-2 h-4 w-4" />
              View
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Download className="mr-2 h-4 w-4" />
              Download
            </DropdownMenuItem>
            <DropdownMenuItem className="text-destructive">
              <Trash className="mr-2 h-4 w-4" />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <CardContent className="pt-12 pb-4 px-4 text-center space-y-3">
        {/* Large Icon */}
        <div className="flex justify-center">
          <div
            className="w-16 h-16 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: `${color}20` }}
          >
            <IconComponent className="w-8 h-8" style={{ color }} />
          </div>
        </div>

        {/* File Name */}
        <h4 className="font-medium truncate" title={file.name}>
          {file.name}
        </h4>

        {/* Size & Type */}
        <p className="text-sm text-muted-foreground">
          {formatBytes(file.size)} · {file.mimeType.split('/')[0]}
        </p>

        {/* Tags */}
        {file.tags && file.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 justify-center">
            {file.tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        )}

        {/* Modified Time */}
        <p className="text-xs text-muted-foreground">
          Modified {formatDistanceToNow(new Date(file.updatedAt), { addSuffix: true })}
        </p>
      </CardContent>
    </Card>
  );
}
