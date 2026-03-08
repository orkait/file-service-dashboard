import { Search, Grid3x3, List, Upload, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import useLibraryStore from '@/stores/libraryStore';
import { useNavigate, useParams } from 'react-router-dom';

interface LibraryToolbarProps {
  onRefresh?: () => void;
}

export default function LibraryToolbar({ }: LibraryToolbarProps) {
  const navigate = useNavigate();
  const { id: projectId } = useParams<{ id: string }>();
  const { viewMode, setViewMode, searchQuery, setSearchQuery, setFilterDialogOpen } = useLibraryStore();

  return (
    <div className="flex items-center gap-3 p-4 border-b">
      {/* Search */}
      <div className="relative flex-1 max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search in library..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-9"
        />
      </div>

      {/* Filter Button */}
      <Button
        variant="outline"
        size="sm"
        onClick={() => setFilterDialogOpen(true)}
      >
        <Filter className="h-4 w-4 mr-2" />
        Filter
      </Button>

      {/* View Toggle */}
      <div className="flex items-center gap-1 border rounded-md p-1">
        <Button
          variant={viewMode === 'grid' ? 'default' : 'ghost'}
          size="sm"
          onClick={() => setViewMode('grid')}
          aria-label="Grid view"
        >
          <Grid3x3 className="h-4 w-4" />
        </Button>
        <Button
          variant={viewMode === 'list' ? 'default' : 'ghost'}
          size="sm"
          onClick={() => setViewMode('list')}
          aria-label="List view"
        >
          <List className="h-4 w-4" />
        </Button>
      </div>

      {/* Upload Button */}
      <Button
        onClick={() => navigate(`/project/${projectId}/upload`)}
        size="sm"
      >
        <Upload className="h-4 w-4 mr-2" />
        Upload Files
      </Button>
    </div>
  );
}
