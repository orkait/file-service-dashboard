import EnhancedFileCard from './EnhancedFileCard';
import useLibraryStore from '@/stores/libraryStore';
import type { FileItem } from '@/types';

interface EnhancedFileGridProps {
  files: FileItem[];
  onFileClick: (file: FileItem) => void;
}

export default function EnhancedFileGrid({ files, onFileClick }: EnhancedFileGridProps) {
  const { selectedFiles, toggleSelect } = useLibraryStore();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 p-4">
      {files.map((file) => (
        <EnhancedFileCard
          key={file.id}
          file={file}
          selected={selectedFiles.includes(file.id)}
          onSelect={() => toggleSelect(file.id)}
          onClick={() => onFileClick(file)}
        />
      ))}
    </div>
  );
}
