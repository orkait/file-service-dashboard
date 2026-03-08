import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import StorageMeter from '@/components/shared/StorageMeter';
import useLibraryStore from '@/stores/libraryStore';
import useProjectStore from '@/stores/projectStore';
import { Search, FileText, Image, Video, FolderOpen } from 'lucide-react';

export default function LibrarySidebar() {
  const { tags, selectedTags, toggleTag, folderCounts, setFilters } = useLibraryStore();
  const { project } = useProjectStore();

  const folders = [
    { id: 'all', name: 'All Files', icon: FolderOpen, count: folderCounts.all || 0 },
    { id: 'documents', name: 'Documents', icon: FileText, count: folderCounts.documents || 0 },
    { id: 'images', name: 'Images', icon: Image, count: folderCounts.images || 0 },
    { id: 'videos', name: 'Videos', icon: Video, count: folderCounts.videos || 0 },
  ];

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="relative px-2 py-2">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search files..." className="pl-9" />
        </div>
      </SidebarHeader>

      <SidebarContent>
        {/* FOLDERS Section */}
        <SidebarGroup>
          <SidebarGroupLabel>FOLDERS</SidebarGroupLabel>
          <SidebarMenu>
            {folders.map((folder) => (
              <SidebarMenuItem key={folder.id}>
                <SidebarMenuButton onClick={() => setFilters({ folder: folder.id })}>
                  <folder.icon className="h-4 w-4" />
                  <span>{folder.name}</span>
                  <Badge variant="secondary" className="ml-auto">
                    {folder.count}
                  </Badge>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>

        {/* TAGS Section */}
        <SidebarGroup>
          <SidebarGroupLabel>TAGS</SidebarGroupLabel>
          <div className="flex flex-wrap gap-2 px-2">
            {tags.map((tag) => (
              <Button
                key={tag.id}
                variant={selectedTags.includes(tag.id) ? 'default' : 'outline'}
                size="sm"
                onClick={() => toggleTag(tag.id)}
              >
                {tag.name}
              </Button>
            ))}
          </div>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        {project && (
          <div className="px-4 pb-4">
            <StorageMeter
              used={project.storageUsed}
              quota={project.storageQuota || 10737418240}
            />
          </div>
        )}
      </SidebarFooter>
    </Sidebar>
  );
}
