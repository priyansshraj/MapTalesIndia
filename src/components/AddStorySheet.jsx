import React, {useState} from "react";

const AddStorySheet = ({
                           isOpen,
                           onClose,
                           tempMarker,
                           onSearchLocationSelect,
                           onSubmitStory,
                       }) => {
    const [tab, setTab] = useState("click"); // "click" | "search"
    const [searchTerm, setSearchTerm] = useState("");
    const [searchResults, setSearchResults] = useState([]);
    const [searchLoading, setSearchLoading] = useState(false);
    const [searchError, setSearchError] = useState("");

    const [title, setTitle] = useState("");
    const [story, setStory] = useState("");

    if (!isOpen) return null;

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!searchTerm.trim()) return;

        try {
            setSearchLoading(true);
            setSearchError("");
            setSearchResults([]);

            const res = await fetch(
                `https://nominatim.openstreetmap.org/search?format=jsonv2&q=${encodeURIComponent(
                    searchTerm.trim()
                )}&limit=5`
            );
            const data = await res.json();
            setSearchResults(data || []);
        } catch (err) {
            console.error(err);
            setSearchError("Failed to search. Try again.");
        } finally {
            setSearchLoading(false);
        }
    };

    const handleChooseResult = (item) => {
        const lat = parseFloat(item.lat);
        const lng = parseFloat(item.lon);

        onSearchLocationSelect({lat, lng});
        setTab("click"); // switch back to click tab to show selected location
        setSearchResults([]);
        setSearchTerm("");
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!tempMarker) {
            alert("Select a location by clicking the map or using search.");
            return;
        }
        if (!title.trim() || !story.trim()) {
            alert("Please fill title and story.");
            return;
        }

        const payload = {
            title: title.trim(),
            text: story.trim(),
            lat: tempMarker.lat,
            lng: tempMarker.lng,
        };

        onSubmitStory?.(payload);
        // Reset fields (optional)
        setTitle("");
        setStory("");
    };

    return (
        <div
            className="fixed inset-y-0 right-0 z-30 w-full sm:w-[380px] md:w-[420px] bg-white shadow-xl border-l border-gray-200 flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200">
                <h2 className="text-lg font-semibold">Add Memory</h2>
                <button
                    className="text-gray-500 hover:text-gray-700 text-xl"
                    onClick={onClose}
                >
                    ×
                </button>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-gray-200 text-sm">
                <button
                    className={`flex-1 py-2 ${
                        tab === "click"
                            ? "border-b-2 border-indigo-600 text-indigo-600 font-medium"
                            : "text-gray-500"
                    }`}
                    onClick={() => setTab("click")}
                >
                    Click on Map
                </button>
                <button
                    className={`flex-1 py-2 ${
                        tab === "search"
                            ? "border-b-2 border-indigo-600 text-indigo-600 font-medium"
                            : "text-gray-500"
                    }`}
                    onClick={() => setTab("search")}
                >
                    Search Place
                </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto px-4 py-3 space-y-4">
                {tab === "click" && (
                    <div>
                        <p className="text-sm text-gray-600 mb-2">
                            Zoom and click on the map to choose the exact spot of your
                            memory.
                        </p>
                        {tempMarker ? (
                            <div className="p-3 bg-gray-50 rounded border border-gray-200 text-xs">
                                <div className="font-medium text-gray-800 mb-1">
                                    Selected location:
                                </div>
                                <div className="text-gray-700">
                                    Lat: {tempMarker.lat.toFixed(5)} <br/>
                                    Lng: {tempMarker.lng.toFixed(5)}
                                </div>
                            </div>
                        ) : (
                            <div className="p-3 bg-yellow-50 text-xs text-yellow-800 border border-yellow-200 rounded">
                                Click on the map to drop a marker, or use the Search tab to find
                                a place.
                            </div>
                        )}
                    </div>
                )}

                {tab === "search" && (
                    <div>
                        <p className="text-sm text-gray-600 mb-2">
                            Search for a place or address, then choose one from the list.
                        </p>
                        <form onSubmit={handleSearch} className="flex gap-2 mb-2">
                            <input
                                className="flex-1 border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                placeholder="e.g. India Gate, New Delhi"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                            <button
                                type="submit"
                                className="px-3 py-2 text-sm rounded bg-indigo-600 text-white hover:bg-indigo-700 disabled:bg-gray-300"
                                disabled={searchLoading}
                            >
                                {searchLoading ? "..." : "Search"}
                            </button>
                        </form>
                        {searchError && (
                            <p className="text-xs text-red-500 mb-2">{searchError}</p>
                        )}
                        <div className="space-y-1 max-h-40 overflow-y-auto text-xs">
                            {searchResults.map((item) => (
                                <button
                                    key={item.place_id}
                                    type="button"
                                    className="w-full text-left p-2 border border-gray-200 rounded hover:bg-gray-50"
                                    onClick={() => handleChooseResult(item)}
                                >
                                    <div className="font-medium text-gray-800">
                                        {item.display_name}
                                    </div>
                                    <div className="text-gray-500">
                                        Lat: {parseFloat(item.lat).toFixed(5)}, Lng:{" "}
                                        {parseFloat(item.lon).toFixed(5)}
                                    </div>
                                </button>
                            ))}
                            {searchResults.length === 0 && !searchLoading && (
                                <p className="text-gray-400">
                                    No results yet. Try searching for a place.
                                </p>
                            )}
                        </div>
                    </div>
                )}

                {/* Story form */}
                <div className="border-t border-gray-200 pt-3 mt-3">
                    <form onSubmit={handleSubmit} className="space-y-3">
                        <div>
                            <label className="block text-xs font-medium text-gray-700">
                                Title
                            </label>
                            <input
                                className="mt-1 w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                placeholder="A night at Marine Drive"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-medium text-gray-700">
                                Story
                            </label>
                            <textarea
                                className="mt-1 w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                rows={3}
                                maxLength={300}
                                placeholder="Write a short memory (max 300 characters)"
                                value={story}
                                onChange={(e) => setStory(e.target.value)}
                            />
                            <p className="mt-1 text-[11px] text-gray-400">
                                {story.length}/300 characters
                            </p>
                        </div>

                        {/* Later: image upload, tags, anonymity, etc. */}
                        <button
                            type="submit"
                            className="w-full mt-1 px-4 py-2 text-sm rounded bg-indigo-600 text-white hover:bg-indigo-700 disabled:bg-gray-300"
                            disabled={!tempMarker}
                        >
                            Save Story (mock)
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AddStorySheet;
