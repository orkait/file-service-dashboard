import { Download, Trash2, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import useLibraryStore from '@/stores/libraryStore';
import PermissionGate from '@/components/shared/PermissionGate';

interface BulkActionsProps {
  selectedCount: number;
  onDelete: () => void;
}

export default function BulkActions({ selectedCount, onDelete }: BulkActionsProps) {
  const { clearSelection } = useLibraryStore();

  return (
    <div className="sticky top-0 z-10 flex items-center justify-between p-3 bg-primary text-primary-foreground rounded-lg shadow-lg">
      <div className="flex items-center gap-2">
        <Badge variant="secondary" className="bg-primary-foreground text-primary">
          {selectedCount} selected
        </Badge>
      </div>

      <div className="flex items-center gap-2">
        <PermissionGate requires="FILE_DOWNLOAD">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => {
              // TODO: Implement bulk download
              console.log('Bulk download');
            }}
          >
            <Download className="h-4 w-4 mr-2" />
            Download
          </Button>
        </PermissionGate>

        <PermissionGate requires="FILE_DELETE">
          <Button
            variant="destructive"
            size="sm"
            onClick={onDelete}
          >
            <Trash2 className="h-4 w-4 mr-2" />
            Delete
          </Button>
        </PermissionGate>

        <Button
          variant="ghost"
          size="sm"
          onClick={clearSelection}
          className="text-primary-foreground hover:bg-primary-foreground/20"
        >
          <X className="h-4 w-4 mr-2" />
          Clear
        </Button>
      </div>
    </div>
  );
}
