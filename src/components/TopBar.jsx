import React from 'react';
import { useAuth } from './AuthProvider';

const TopBar = ({ currentView, setView }) => {
    const { user, signOut } = useAuth();

    return (
        <div className="bg-white shadow-md p-4 flex justify-between items-center z-50 relative">
            <div className="flex items-center">
                <h1 className="text-xl font-bold text-indigo-600 mr-8">MapTalesIndia</h1>
            </div>

            <div className="flex space-x-4">
                <button
                    onClick={() => setView('map')}
                    className={`px-4 py-2 rounded-full font-medium transition-colors ${
                        currentView === 'map'
                            ? 'bg-indigo-100 text-indigo-700'
                            : 'text-gray-600 hover:bg-gray-100'
                    }`}
                >
                    Add Story
                </button>
                <button
                    onClick={() => setView('posts')}
                    className={`px-4 py-2 rounded-full font-medium transition-colors ${
                        currentView === 'posts'
                            ? 'bg-indigo-100 text-indigo-700'
                            : 'text-gray-600 hover:bg-gray-100'
                    }`}
                >
                    See Added Stories
                </button>
            </div>

            <div className="flex items-center gap-4">
                {user && (
                    <>
                        <div className="flex items-center gap-2">
                            {user.photoURL ? (
                                <img
                                    src={user.photoURL}
                                    alt={user.displayName}
                                    className="w-4 h-4 rounded-full border border-gray-200"
                                />
                            ) : (
                                <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-white text-sm font-bold">
                                    {user.email[0].toUpperCase()}
                                </div>
                            )}
                        </div>
                        <button
                            onClick={signOut}
                            className="text-sm text-gray-500 hover:text-red-600 font-medium"
                        >
                            Sign Out
                        </button>
                    </>
                )}
            </div>
        </div>
    );
};

export default TopBar;
