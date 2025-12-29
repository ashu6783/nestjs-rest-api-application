import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export const Landing = () => {
    const navigate = useNavigate();
    const { isAuthenticated } = useAuth();

    useEffect(() => {
        const timer = setTimeout(() => {
            // Redirect to notes if authenticated, otherwise to login
            navigate(isAuthenticated ? '/notes' : '/login', { replace: true });
        }, 3000); // 3 seconds

        return () => clearTimeout(timer);
    }, [navigate, isAuthenticated]);

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 flex items-center justify-center">
            <div className="text-center">
                <h1 className="text-7xl md:text-8xl font-bold text-white mb-6 animate-pulse">
                    Notes Mania
                </h1>
                <p className="text-2xl md:text-3xl text-white/90 font-light">
                    Powered by NestJS as Backend
                </p>
                <div className="mt-8">
                    <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-white"></div>
                </div>
            </div>
        </div>
    );
};

