import React, {useRef, useState} from "react";
import {MapContainer, Marker, Popup, TileLayer, useMapEvents,} from "react-leaflet";
import L from "leaflet";
import AddStorySheet from "./AddStorySheet";

import "leaflet/dist/leaflet.css";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: new URL(
        "leaflet/dist/images/marker-icon-2x.png",
        import.meta.url
    ).href,
    iconUrl: new URL("leaflet/dist/images/marker-icon.png", import.meta.url).href,
    shadowUrl: new URL(
        "leaflet/dist/images/marker-shadow.png",
        import.meta.url
    ).href,
});

const INDIA_CENTER = [20.5937, 78.9629];

const MapClickHandler = ({onMapClick}) => {
    useMapEvents({
        click: (e) => {
            onMapClick(e.latlng);
        },
    });

    return null;
};

const MapPage = () => {
    const [isSheetOpen, setIsSheetOpen] = useState(false);
    const [tempMarker, setTempMarker] = useState(null); // { lat, lng }
    const mapRef = useRef(null);

    const handleMapClick = (latlng) => {
        setTempMarker({lat: latlng.lat, lng: latlng.lng});
        setIsSheetOpen(true);
    };

    const handleOpenSheet = () => {
        setIsSheetOpen(true);
    };

    const handleCloseSheet = () => {
        setIsSheetOpen(false);
    };

    // Called when user selects a location from search in the sheet
    const handleSearchLocationSelect = ({lat, lng}) => {
        setTempMarker({lat, lng});
        setIsSheetOpen(true);

        if (mapRef.current) {
            mapRef.current.flyTo([lat, lng], 15);
        }
    };

    // Later this will call backend with Firebase token etc.
    const handleSubmitStory = async (storyData) => {
        // For now just log it
        console.log("Story submitted (mock):", storyData);
        // After posting, you can clear marker or keep it
        setIsSheetOpen(false);
    };

    return (
        <div className="w-full h-screen">
            <MapContainer
                center={INDIA_CENTER}
                zoom={5}
                className="w-full h-full"
                ref={mapRef}
                style={{ zIndex: 0 }}
            >
                <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"/>
                <MapClickHandler onMapClick={handleMapClick}/>

                {tempMarker && (
                    <Marker position={[tempMarker.lat, tempMarker.lng]}>
                        <Popup>
                            <div className="text-sm">
                                <p className="font-semibold">New Story Location</p>
                                <p className="text-xs text-gray-500">
                                    Lat: {tempMarker.lat.toFixed(4)} | Lng:{" "}
                                    {tempMarker.lng.toFixed(4)}
                                </p>
                                <p className="mt-1 text-xs text-gray-400">
                                    You can fill story details in the panel on the right.
                                </p>
                            </div>
                        </Popup>
                    </Marker>
                )}
            </MapContainer>

            {/* Floating Add Story button */}
            <button
                className="fixed bottom-6 right-6 z-20 rounded-full bg-indigo-600 text-white px-5 py-3 shadow-lg hover:bg-indigo-700 active:scale-95 transition"
                onClick={handleOpenSheet}
            >
                + Add Story
            </button>

            {/* Side sheet */}
            <AddStorySheet
                isOpen={isSheetOpen}
                onClose={handleCloseSheet}
                tempMarker={tempMarker}
                onSearchLocationSelect={handleSearchLocationSelect}
                onSubmitStory={handleSubmitStory}
            />
        </div>
    );
};

export default MapPage;
