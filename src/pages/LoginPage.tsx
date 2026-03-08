import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { login, getProjects } from '@/lib/api';
import useAuthStore from '@/stores/authStore';
import useProjectStore from '@/stores/projectStore';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const { setUser } = useAuthStore();
    const { setProject, setProjects } = useProjectStore();

    const handleLogin = async () => {
        if (loading) return;

        setLoading(true);

        try {
            const data = await login(email, password);

            // Store tokens
            localStorage.setItem('token', data.access_token);
            localStorage.setItem('refresh_token', data.refresh_token);

            // Map backend client to frontend User
            setUser({
                id: data.client.id,
                email: data.client.email,
                name: data.client.name,
                status: data.client.status,
            });

            // Fetch projects separately (backend login doesn't return them)
            const projects = await getProjects();
            const mappedProjects = projects.map(p => ({
                id: p.id,
                name: p.name,
                clientId: p.client_id,
                description: p.description,
                createdAt: p.created_at,
                updatedAt: p.updated_at,
            }));
            setProjects(mappedProjects);

            if (mappedProjects.length > 0) {
                setProject(mappedProjects[0]);
                navigate(`/project/${mappedProjects[0].id}/library`);
            } else {
                navigate('/dashboard');
            }

            toast.success('Login successful!');
        } catch (error: unknown) {
            console.error('Login error:', error);
            const errorMessage = error instanceof Error && 'response' in error
                ? (error as { response?: { data?: { error?: string } } }).response?.data?.error
                : 'Login failed';
            toast.error(errorMessage || 'Login failed');
        } finally {
            setLoading(false);
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleLogin();
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-background p-4">
            <Card className="w-full max-w-md">
                <CardHeader className="space-y-1">
                    <CardTitle className="text-2xl font-bold">Orkait</CardTitle>
                    <CardDescription>
                        Sign in to your account to continue
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <label htmlFor="email" className="text-sm font-medium">
                                Email
                            </label>
                            <Input
                                id="email"
                                type="email"
                                placeholder="you@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                onKeyPress={handleKeyPress}
                                required
                                aria-label="Email address"
                            />
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="password" className="text-sm font-medium">
                                Password
                            </label>
                            <Input
                                id="password"
                                type="password"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                onKeyPress={handleKeyPress}
                                required
                                aria-label="Password"
                            />
                        </div>
                        <Button
                            type="button"
                            className="w-full"
                            disabled={loading}
                            onClick={handleLogin}
                            aria-label="Sign in"
                        >
                            {loading ? 'Signing in...' : 'Sign in'}
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
