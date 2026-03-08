import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'sonner';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import useLibraryStore from '@/stores/libraryStore';
import LibrarySidebar from './LibrarySidebar';
import LibraryToolbar from './LibraryToolbar';
import EnhancedFileGrid from './EnhancedFileGrid';
import FileList from './FileList';
import BulkActions from './BulkActions';
import FileDetailSheet from './FileDetailSheet';
import FilterDialog from './FilterDialog';
import type { FileItem } from '@/types';
import { isImageFile, isVideoFile, isDocumentFile } from '@/lib/utils';

export default function LibraryTab() {
  const { id: projectId } = useParams<{ id: string }>();
  const {
    files,
    setFiles,
    viewMode,
    selectedFiles,
    searchQuery,
    filters,
    setFolderCounts,
  } = useLibraryStore();
  
  const [loading, setLoading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<FileItem | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);

  useEffect(() => {
    if (projectId) {
      loadFiles();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projectId, filters]);

  const loadFiles = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        `http://localhost:8080/api/projects/${projectId}/files`,
        {
          params: {
            folder: filters.folder || '/',
          },
        }
      );
      
      // Transform S3 response to FileItem format
      const transformedFiles: FileItem[] = response.data.data?.map((file: {
        name: string;
        size: number;
        isFolder: boolean;
        lastModified: string;
      }) => ({
        id: file.name,
        name: file.name.split('/').pop() || file.name,
        size: file.size,
        mimeType: file.isFolder ? 'folder' : 'application/octet-stream',
        folderPath: file.name.substring(0, file.name.lastIndexOf('/')),
        metadata: {},
        uploadedBy: 'unknown',
        createdAt: file.lastModified || new Date().toISOString(),
        updatedAt: file.lastModified || new Date().toISOString(),
      })) || [];
      
      setFiles(transformedFiles);

      // Calculate folder counts
      const counts = {
        all: transformedFiles.length,
        documents: transformedFiles.filter(f => isDocumentFile(f.name)).length,
        images: transformedFiles.filter(f => isImageFile(f.name)).length,
        videos: transformedFiles.filter(f => isVideoFile(f.name)).length,
      };
      setFolderCounts(counts);
    } catch (error: unknown) {
      console.error('Failed to load files:', error);
      toast.error('Failed to load files');
    } finally {
      setLoading(false);
    }
  };

  const handleFileClick = (file: FileItem) => {
    setSelectedFile(file);
    setSheetOpen(true);
  };

  const handleFileUpdate = async (file: FileItem) => {
    // TODO: Implement file metadata update API call
    console.log('Updating file:', file);
    toast.success('File updated successfully');
    setSheetOpen(false);
    loadFiles();
  };

  const handleFileDelete = async (fileIds: string[]) => {
    try {
      for (const fileId of fileIds) {
        await axios.delete(
          `http://localhost:8080/api/projects/${projectId}/files`,
          {
            params: { path: fileId },
          }
        );
      }
      toast.success(`Deleted ${fileIds.length} file(s)`);
      loadFiles();
    } catch (error: unknown) {
      console.error('Failed to delete files:', error);
      toast.error('Failed to delete files');
    }
  };

  // Filter files based on search query
  const filteredFiles = files.filter((file) => {
    if (searchQuery && !file.name.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    return true;
  });

  if (loading && files.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading files...</p>
        </div>
      </div>
    );
  }

  return (
    <SidebarProvider>
      <LibrarySidebar />
      <SidebarInset>
        <div className="space-y-4">
          <LibraryToolbar onRefresh={loadFiles} />

          {selectedFiles.length > 0 && (
            <BulkActions
              selectedCount={selectedFiles.length}
              onDelete={() => handleFileDelete(selectedFiles)}
            />
          )}

          {viewMode === 'grid' ? (
            <EnhancedFileGrid files={filteredFiles} onFileClick={handleFileClick} />
          ) : (
            <FileList files={filteredFiles} onFileClick={handleFileClick} />
          )}

          {filteredFiles.length === 0 && !loading && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No files found</p>
              <p className="text-sm text-muted-foreground mt-2">
                Upload files to get started
              </p>
            </div>
          )}

          <FileDetailSheet
            file={selectedFile}
            open={sheetOpen}
            onClose={() => setSheetOpen(false)}
            onSave={handleFileUpdate}
            canEdit={true}
          />

          <FilterDialog />
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
