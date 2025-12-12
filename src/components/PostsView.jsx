import React, { useState, useEffect } from 'react';
import { api } from '../api';
import toast from 'react-hot-toast';

const PostsView = () => {
    const [stories, setStories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedStory, setSelectedStory] = useState(null);

    useEffect(() => {
        const fetchStories = async () => {
            try {
                setLoading(true);
                const fetchedStories = await api.get('/stories/get');
                setStories(fetchedStories);
            } catch (error) {
                toast.error('Failed to fetch stories.');
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        fetchStories();
    }, []);

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto p-4">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Recent Stories</h2>
            
            {stories.length === 0 ? (
                <p className="text-gray-500">No stories found. Be the first to add one!</p>
            ) : (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {stories.map(story => (
                        <div 
                            key={story._id} 
                            onClick={() => setSelectedStory(story)}
                            className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow cursor-pointer border border-gray-100"
                        >
                            {story.imageUrl && <img src={story.imageUrl} alt={story.title} className="w-full h-32 object-cover rounded-md mb-3" />}
                            <h3 className="font-bold text-lg text-indigo-600 mb-2 truncate">{story.title}</h3>
                            <p className="text-gray-600 text-sm mb-3 line-clamp-3">{story.text}</p>
                            
                            <div className="mt-auto pt-3 border-t border-gray-100 flex justify-between items-center text-xs text-gray-500">
                                <span>{new Date(story.createdAt).toLocaleDateString()}</span>
                            </div>
                            <div className="mt-2 text-xs text-gray-400 truncate">
                                📍 {story.address}
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Story Detail Modal */}
            {selectedStory && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" onClick={() => setSelectedStory(null)}>
                    <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6" onClick={e => e.stopPropagation()}>
                        <div className="flex justify-between items-start mb-4">
                            <h2 className="text-2xl font-bold text-gray-800">{selectedStory.title}</h2>
                            <button 
                                onClick={() => setSelectedStory(null)}
                                className="text-gray-500 hover:text-gray-700 text-xl font-bold"
                            >
                                ×
                            </button>
                        </div>
                        
                        {selectedStory.imageUrl && <img src={selectedStory.imageUrl} alt={selectedStory.title} className="w-full h-64 object-cover rounded-lg mb-4" />}

                        <div className="mb-4 text-sm text-gray-500 flex flex-wrap gap-x-4 gap-y-2">
                            <span>📅 {new Date(selectedStory.createdAt).toLocaleString()}</span>
                            <span>📍 {selectedStory.address}</span>
                        </div>

                        <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">
                            {selectedStory.text}
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default PostsView;
