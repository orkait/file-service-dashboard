import { useEffect } from 'react';
import { useParams, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import ProjectHeader from '@/components/layout/ProjectHeader';
import LibraryTab from '@/components/library/LibraryTab';
import UploadTab from '@/components/upload/UploadTab';
import AnalyticsTab from '@/components/analytics/AnalyticsTab';
import APIKeysTab from '@/components/api-keys/APIKeysTab';
import UsersTab from '@/components/users/UsersTab';
import useAuthStore from '@/stores/authStore';
import useProjectStore from '@/stores/projectStore';
import { getProject } from '@/lib/api';
import { toast } from 'sonner';

export default function ProjectPage() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { user } = useAuthStore();
    const { project, setProject } = useProjectStore();

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) {
            navigate('/login');
            return;
        }

        if (id) {
            loadProject(id);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [id, navigate]);

    const loadProject = async (projectId: string) => {
        try {
            const data = await getProject(projectId);
            setProject({
                id: data.id,
                name: data.name,
                clientId: data.client_id,
                description: data.description,
                createdAt: data.created_at,
                updatedAt: data.updated_at,
            });
        } catch (error: unknown) {
            console.error('Failed to load project:', error);
            toast.error('Failed to load project');
            navigate('/login');
        }
    };

    if (!user || !project) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
                    <p className="text-muted-foreground">Loading project...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex flex-col">
            <ProjectHeader />

            <div className="flex-1 container mx-auto p-6">
                <Tabs defaultValue="library" className="space-y-6">
                    <TabsList className="grid w-full grid-cols-5 lg:w-auto lg:inline-grid">
                        <TabsTrigger value="library" onClick={() => navigate(`/project/${id}/library`)}>
                            Library
                        </TabsTrigger>
                        <TabsTrigger value="upload" onClick={() => navigate(`/project/${id}/upload`)}>
                            Upload
                        </TabsTrigger>
                        <TabsTrigger value="analytics" onClick={() => navigate(`/project/${id}/analytics`)}>
                            Analytics
                        </TabsTrigger>
                        <TabsTrigger value="api-keys" onClick={() => navigate(`/project/${id}/api-keys`)}>
                            API Keys
                        </TabsTrigger>
                        <TabsTrigger value="team" onClick={() => navigate(`/project/${id}/team`)}>
                            Team
                        </TabsTrigger>
                    </TabsList>

                    <Routes>
                        <Route index element={<Navigate to="library" replace />} />
                        <Route path="library" element={<LibraryTab />} />
                        <Route path="upload" element={<UploadTab />} />
                        <Route path="analytics" element={<AnalyticsTab />} />
                        <Route path="api-keys" element={<APIKeysTab />} />
                        <Route path="team" element={<UsersTab />} />
                    </Routes>
                </Tabs>
            </div>
        </div>
    );
}
