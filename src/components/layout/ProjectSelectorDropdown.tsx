import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { FolderKanban } from 'lucide-react';
import useProjectStore from '@/stores/projectStore';
import { useNavigate } from 'react-router-dom';

export default function ProjectSelectorDropdown() {
  const navigate = useNavigate();
  const { project, projects, setProject } = useProjectStore();

  const handleProjectChange = (projectId: string) => {
    const selected = projects.find((p) => p.id === projectId);
    if (selected) {
      setProject(selected);
      navigate(`/project/${projectId}`);
    }
  };

  if (!project) return null;

  return (
    <Select value={project.id} onValueChange={handleProjectChange}>
      <SelectTrigger className="w-[200px]">
        <div className="flex items-center gap-2">
          <FolderKanban className="h-4 w-4" />
          <SelectValue placeholder="Select project" />
        </div>
      </SelectTrigger>
      <SelectContent>
        {projects.length > 0 ? (
          projects.map((proj) => (
            <SelectItem key={proj.id} value={proj.id}>
              {proj.name}
            </SelectItem>
          ))
        ) : (
          <SelectItem value={project.id}>{project.name}</SelectItem>
        )}
      </SelectContent>
    </Select>
  );
}
