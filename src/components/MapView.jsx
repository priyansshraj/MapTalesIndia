import React, { useState, useEffect, useCallback } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { api } from '../api';
// import toast from 'react-hot-toast';

import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

const INDIA_BOUNDS = [
    [4, 68],   // Southwest coordinates (Lat, Lng)
    [35, 98]   // Northeast coordinates (Lat, Lng)
];

const MapEvents = ({ onMapClick }) => {
    useMapEvents({
        click(e) {
            onMapClick(e.latlng);
        },
    });
    return null;
};

const StoryMarkers = ({ stories }) => {
    return (
        <>
            {stories.map(story => (
                <Marker key={story._id} position={[story.location.coordinates[1], story.location.coordinates[0]]}>
                    <Popup>
                        <div className="min-w-[200px]">
                            <p className="font-bold text-md mb-1">{story.title}</p>
                            {story.imageUrl && <img src={story.imageUrl} alt={story.title} className="w-full h-24 object-cover rounded-md my-2" />}
                            <p className="text-sm text-gray-600 line-clamp-2">{story.text}</p>
                        </div>
                    </Popup>
                </Marker>
            ))}
        </>
    );
};

const MapView = ({ onCreatePost }) => {
    const [tempMarker, setTempMarker] = useState(null);
    const [address, setAddress] = useState('');
    const [loadingAddress, setLoadingAddress] = useState(false);
    const [stories, setStories] = useState([]);

    const fetchStories = useCallback(async (map) => {
        const bounds = map.getBounds();
        const bbox = `${bounds.getWest()},${bounds.getSouth()},${bounds.getEast()},${bounds.getNorth()}`;
        try {
            const fetchedStories = await api.get(`/stories/get?bbox=${bbox}`);
            setStories(fetchedStories);
        } catch (error) {
            // toast.error("Could not fetch stories."); // Suppress error on initial load if bounds are weird
            console.error(error);
        }
    }, []);

    const MapBoundsUpdater = () => {
        const map = useMap();
        useEffect(() => {
            fetchStories(map); // Initial fetch
        }, [map]);

        useMapEvents({
            moveend: () => fetchStories(map),
        });
        return null;
    };

    const handleMapClick = async (latlng) => {
        setTempMarker(latlng);
        setAddress('');
        setLoadingAddress(true);

        try {
            const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latlng.lat}&lon=${latlng.lng}`);
            const data = await response.json();
            setAddress(data.display_name || 'Unknown location');
        } catch (error) {
            console.error('Error fetching address:', error);
            setAddress('Error fetching address');
        } finally {
            setLoadingAddress(false);
        }
    };

    return (
        <MapContainer 
            center={[22.0, 82.0]} 
            zoom={5} 
            minZoom={5}
            maxBounds={INDIA_BOUNDS}
            maxBoundsViscosity={1.0}
            style={{ height: '100%', width: '100%' }}
        >
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <MapEvents onMapClick={handleMapClick} />
            <MapBoundsUpdater />
            <StoryMarkers stories={stories} />
            {tempMarker && (
                <Marker position={tempMarker}>
                    <Popup>
                        <div className="min-w-[200px]">
                            <p className="font-semibold mb-2">Selected Location</p>
                            <p className="text-sm text-gray-600 mb-3">
                                {loadingAddress ? 'Loading address...' : address}
                            </p>
                            <button
                                onClick={() => onCreatePost({ ...tempMarker, address })}
                                className="w-full bg-indigo-600 text-white py-1 px-3 rounded text-sm hover:bg-indigo-700 transition-colors"
                            >
                                Create Post Here
                            </button>
                        </div>
                    </Popup>
                </Marker>
            )}
        </MapContainer>
    );
};

export default MapView;
