import React, { useState } from 'react';
import { useAuth } from './components/AuthProvider';
import LoginSignup from './components/LoginSignup';
import TopBar from './components/TopBar';
import MapPage from './pages/MapPage';
import PostsPage from './pages/PostsPage';
import CreatePost from './pages/CreatePost';
import { Toaster } from 'react-hot-toast';

const App = () => {
    const { user, loading } = useAuth();
    const [view, setView] = useState('map'); // 'map', 'posts', or 'create-post'
    const [createPostLocation, setCreatePostLocation] = useState(null);

    if (loading) {
        return <div className="flex items-center justify-center h-screen">Loading...</div>;
    }

    if (!user) {
        return <LoginSignup />;
    }

    const renderView = () => {
        switch (view) {
            case 'map':
                return <MapPage setView={setView} setCreatePostLocation={setCreatePostLocation} />;
            case 'posts':
                return <PostsPage />;
            case 'create-post':
                return <CreatePost location={createPostLocation} setView={setView} />;
            default:
                return <MapPage setView={setView} setCreatePostLocation={setCreatePostLocation} />;
        }
    };

    return (
        <div className="flex flex-col h-screen">
            <Toaster position="top-center" reverseOrder={false} />
            <TopBar currentView={view} setView={setView} />
            <main className="flex-grow">
                {renderView()}
            </main>
        </div>
    );
};

export default App;
