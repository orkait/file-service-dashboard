import { useState } from 'react';
import { Copy, Download, Trash2, ExternalLink, Clock } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from 'sonner';
import type { FileItem } from '@/types';
import { formatBytes } from '@/lib/utils';
import { format } from 'date-fns';
import PermissionGate from '@/components/shared/PermissionGate';

interface FileDetailSheetProps {
  file: FileItem | null;
  open: boolean;
  onClose: () => void;
  onSave: (file: FileItem) => void;
  canEdit: boolean;
}

export default function FileDetailSheet({
  file,
  open,
  onClose,
  onSave,
  canEdit,
}: FileDetailSheetProps) {
  const [editedFile, setEditedFile] = useState<FileItem | null>(null);

  if (!file) return null;

  const currentFile = editedFile || file;

  const handleSave = () => {
    if (editedFile) {
      onSave(editedFile);
      setEditedFile(null);
    }
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast.success(`${label} copied to clipboard`);
  };

  const generatePresignedUrl = () => {
    // TODO: Call API to generate presigned URL
    const mockUrl = `https://s3.amazonaws.com/bucket/${file.id}?expires=3600`;
    copyToClipboard(mockUrl, 'Presigned URL');
  };

  return (
    <Sheet open={open} onOpenChange={onClose}>
      <SheetContent className="w-full sm:max-w-lg overflow-y-auto">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <span className="truncate">{currentFile.name}</span>
            <Badge variant="secondary">{currentFile.mimeType.split('/')[0]}</Badge>
          </SheetTitle>
        </SheetHeader>

        <Tabs defaultValue="details" className="mt-4">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="details">Details</TabsTrigger>
            <TabsTrigger value="urls">URLs</TabsTrigger>
          </TabsList>

          <TabsContent value="details" className="space-y-4 mt-4">
            {/* File Preview Placeholder */}
            {currentFile.mimeType.startsWith('image/') && (
              <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                <p className="text-sm text-muted-foreground">Image preview</p>
              </div>
            )}

            {/* Metadata */}
            <div className="space-y-3">
              <div>
                <Label htmlFor="filename">File Name</Label>
                <Input
                  id="filename"
                  value={currentFile.name}
                  onChange={(e) =>
                    setEditedFile({ ...currentFile, name: e.target.value })
                  }
                  disabled={!canEdit}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label>Size</Label>
                  <p className="text-sm text-muted-foreground mt-1">
                    {formatBytes(currentFile.size)}
                  </p>
                </div>
                <div>
                  <Label>Type</Label>
                  <p className="text-sm text-muted-foreground mt-1">
                    {currentFile.mimeType}
                  </p>
                </div>
              </div>

              <div>
                <Label>Folder Path</Label>
                <p className="text-sm text-muted-foreground mt-1">
                  {currentFile.folderPath || '/'}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label>Uploaded By</Label>
                  <p className="text-sm text-muted-foreground mt-1">
                    {currentFile.uploadedBy}
                  </p>
                </div>
                <div>
                  <Label>Created</Label>
                  <p className="text-sm text-muted-foreground mt-1">
                    {format(new Date(currentFile.createdAt), 'MMM d, yyyy')}
                  </p>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="urls" className="space-y-4 mt-4">
            {/* Static URL */}
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <ExternalLink className="h-4 w-4" />
                Static URL (Permanent)
              </Label>
              <div className="flex gap-2">
                <Input
                  value={currentFile.staticUrl || 'Not available for private files'}
                  readOnly
                  className="flex-1"
                />
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() =>
                    currentFile.staticUrl &&
                    copyToClipboard(currentFile.staticUrl, 'Static URL')
                  }
                  disabled={!currentFile.staticUrl}
                >
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                Permanent CDN-backed URL for public files
              </p>
            </div>

            {/* Presigned URL */}
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                Presigned URL (Temporary)
              </Label>
              <div className="flex gap-2">
                <Input
                  value={currentFile.presignedUrl || 'Click generate to create'}
                  readOnly
                  className="flex-1"
                />
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() =>
                    currentFile.presignedUrl &&
                    copyToClipboard(currentFile.presignedUrl, 'Presigned URL')
                  }
                  disabled={!currentFile.presignedUrl}
                >
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
              <Button
                variant="secondary"
                size="sm"
                onClick={generatePresignedUrl}
                className="w-full"
              >
                Generate Presigned URL (1 hour)
              </Button>
              <p className="text-xs text-muted-foreground">
                Temporary secure URL that expires after specified time
              </p>
            </div>
          </TabsContent>
        </Tabs>

        <SheetFooter className="flex gap-2 mt-6">
          <PermissionGate requires="FILE_DOWNLOAD">
            <Button variant="outline" className="flex-1">
              <Download className="h-4 w-4 mr-2" />
              Download
            </Button>
          </PermissionGate>

          <PermissionGate requires="FILE_DELETE">
            <Button variant="destructive" className="flex-1">
              <Trash2 className="h-4 w-4 mr-2" />
              Delete
            </Button>
          </PermissionGate>

          {canEdit && editedFile && (
            <Button onClick={handleSave} className="flex-1">
              Save Changes
            </Button>
          )}
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
