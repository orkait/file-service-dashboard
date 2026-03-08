import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './components/theme-provider';
import { Toaster } from 'sonner';
import LoginPage from './pages/LoginPage';
import ProjectPage from './pages/ProjectPage';
import { useEffect } from 'react';
import axios from 'axios';

function App() {
    useEffect(() => {
        // Setup axios defaults
        const token = localStorage.getItem('token');
        if (token) {
            axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        }

        // Setup axios interceptors
        axios.interceptors.response.use(
            (response) => response,
            async (error) => {
                if (error.response?.status === 401) {
                    // Token expired, redirect to login
                    localStorage.removeItem('token');
                    window.location.href = '/login';
                }
                return Promise.reject(error);
            }
        );
    }, []);

    return (
        <ThemeProvider defaultTheme="dark" storageKey="orkait-theme">
            <BrowserRouter>
                <Routes>
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/project/:id/*" element={<ProjectPage />} />
                    <Route path="/" element={<Navigate to="/login" replace />} />
                </Routes>
            </BrowserRouter>
            <Toaster />
        </ThemeProvider>
    );
}

export default App;
