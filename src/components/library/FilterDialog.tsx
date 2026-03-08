import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import useLibraryStore from '@/stores/libraryStore';

export default function FilterDialog() {
  const { filterDialogOpen, setFilterDialogOpen, filters, setFilters } = useLibraryStore();

  const [selectedTypes, setSelectedTypes] = useState<string[]>(filters.type ? [filters.type] : []);
  const [sizeMin, setSizeMin] = useState<string>(filters.sizeMin?.toString() || '');
  const [sizeMax, setSizeMax] = useState<string>(filters.sizeMax?.toString() || '');

  const fileTypes = [
    { id: 'document', label: 'Document' },
    { id: 'image', label: 'Image' },
    { id: 'video', label: 'Video' },
    { id: 'audio', label: 'Audio' },
    { id: 'archive', label: 'Archive' },
  ];

  const toggleType = (type: string) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const handleApply = () => {
    const newFilters = {
      ...filters,
      type: selectedTypes.length > 0 ? selectedTypes.join(',') : undefined,
      sizeMin: sizeMin ? parseInt(sizeMin) : undefined,
      sizeMax: sizeMax ? parseInt(sizeMax) : undefined,
    };
    setFilters(newFilters);
    setFilterDialogOpen(false);
  };

  const handleReset = () => {
    setSelectedTypes([]);
    setSizeMin('');
    setSizeMax('');
    setFilters({});
    setFilterDialogOpen(false);
  };

  return (
    <Dialog open={filterDialogOpen} onOpenChange={setFilterDialogOpen}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Filter Files</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* File Type Filters */}
          <div>
            <Label className="text-sm font-medium mb-2 block">File Type</Label>
            <div className="space-y-2">
              {fileTypes.map((type) => (
                <div key={type.id} className="flex items-center gap-2">
                  <Checkbox
                    id={type.id}
                    checked={selectedTypes.includes(type.id)}
                    onCheckedChange={() => toggleType(type.id)}
                  />
                  <Label htmlFor={type.id} className="cursor-pointer">
                    {type.label}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          {/* Size Range */}
          <div>
            <Label className="text-sm font-medium mb-2 block">File Size (bytes)</Label>
            <div className="flex items-center gap-2">
              <Input
                type="number"
                placeholder="Min"
                value={sizeMin}
                onChange={(e) => setSizeMin(e.target.value)}
                className="flex-1"
              />
              <span className="text-muted-foreground">to</span>
              <Input
                type="number"
                placeholder="Max"
                value={sizeMax}
                onChange={(e) => setSizeMax(e.target.value)}
                className="flex-1"
              />
            </div>
          </div>
        </div>

        <DialogFooter className="flex gap-2">
          <Button variant="outline" onClick={handleReset}>
            Reset
          </Button>
          <Button variant="outline" onClick={() => setFilterDialogOpen(false)}>
            Cancel
          </Button>
          <Button onClick={handleApply}>Apply Filters</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
