import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import axios from 'axios';
import useAuthStore from '@/stores/authStore';
import useProjectStore from '@/stores/projectStore';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const { setUser } = useAuthStore();
    const { setProject } = useProjectStore();

    const handleLogin = async () => {
        if (loading) return;

        setLoading(true);

        try {
            console.log('Attempting login with:', email);

            const response = await axios.post('http://localhost:8080/api/auth/login', {
                email,
                password,
            });

            console.log('Login response:', response.data);

            const { token, user, projects } = response.data.data;

            // Store token
            localStorage.setItem('token', token);
            axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;

            // Update stores
            setUser(user);

            // Set first project as active
            if (projects && projects.length > 0) {
                setProject(projects[0]);
                navigate(`/project/${projects[0].id}/library`);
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
                                placeholder="admin@anandpal.com"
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

                    <div className="mt-6 space-y-2 text-sm text-muted-foreground">
                        <p className="font-medium">Demo Accounts:</p>
                        <div className="space-y-1 text-xs">
                            <p>• admin@anandpal.com / admin123</p>
                            <p>• editor@anandpal.com / editor123</p>
                            <p>• viewer@anandpal.com / viewer123</p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
