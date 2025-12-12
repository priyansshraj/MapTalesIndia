import React from 'react';
import MapView from '../components/MapView';

const MapPage = ({ setView, setCreatePostLocation }) => {
    const handleCreatePost = (location) => {
        setCreatePostLocation(location);
        setView('create-post');
    };

    return (
        <div className="h-full">
            <MapView onCreatePost={handleCreatePost} />
        </div>
    );
};

export default MapPage;
