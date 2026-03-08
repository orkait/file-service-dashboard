import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './components/theme-provider';
import { Toaster } from 'sonner';
import LoginPage from './pages/LoginPage';
import ProjectPage from './pages/ProjectPage';

// Import api module to initialize interceptors on app load
import './lib/api';

function App() {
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
