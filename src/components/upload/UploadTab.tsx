import { useState } from 'react';
import DropZone from './DropZone';
import FileQueue from './FileQueue';
import useUploadStore from '@/stores/uploadStore';

export default function UploadTab() {
  const { queue } = useUploadStore();
  const [selectedFolder, setSelectedFolder] = useState('/');
  const [isPublic, setIsPublic] = useState(false);

  return (
    <div className="space-y-6 p-6">
      <div>
        <h2 className="text-2xl font-bold">Upload Files</h2>
        <p className="text-muted-foreground mt-1">
          Drag and drop files or click to browse
        </p>
      </div>

      <DropZone
        folder={selectedFolder}
        isPublic={isPublic}
        onFolderChange={setSelectedFolder}
        onPublicChange={setIsPublic}
      />

      {queue.length > 0 && <FileQueue />}
    </div>
  );
}
