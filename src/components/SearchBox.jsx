// src/components/SearchBox.jsx
import React, {useEffect, useRef, useState} from "react";

const SearchBox = ({onSelect}) => {
    const [q, setQ] = useState("");
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const controllerRef = useRef(null);
    const debounceRef = useRef(null);

    useEffect(() => {
        if (!q) {
            setResults([]);
            return;
        }
        // debounce 400ms
        clearTimeout(debounceRef.current);
        debounceRef.current = setTimeout(async () => {
            if (controllerRef.current) controllerRef.current.abort();
            controllerRef.current = new AbortController();
            setLoading(true);
            try {
                const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&q=${encodeURIComponent(
                    q
                )}&addressdetails=1&limit=6`;
                const res = await fetch(url, {
                    signal: controllerRef.current.signal,
                    headers: {"User-Agent": "GeoStories/1.0 (+your-email)"}
                });
                if (!res.ok) {
                    setResults([]);
                    setLoading(false);
                    return;
                }
                const json = await res.json();
                setResults(json);
            } catch (e) {
                if (e.name !== "AbortError") console.error(e);
            } finally {
                setLoading(false);
            }
        }, 400);

        return () => {
            clearTimeout(debounceRef.current);
            if (controllerRef.current) controllerRef.current.abort();
        };
    }, [q]);

    return (
        <div>
            <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Search place or address (e.g. Connaught Place)"
            />
            <div className="mt-2 max-h-48 overflow-y-auto">
                {loading && <div className="text-xs text-gray-500">Searching…</div>}
                {results.map((r) => (
                    <div
                        key={r.place_id}
                        onClick={() => {
                            setQ(r.display_name);
                            setResults([]);
                            onSelect && onSelect({
                                lat: parseFloat(r.lat),
                                lng: parseFloat(r.lon),
                                displayName: r.display_name
                            });
                        }}
                        className="p-2 cursor-pointer hover:bg-gray-100 text-sm border-b last:border-b-0"
                    >
                        <div className="font-medium text-sm">{r.display_name}</div>
                        <div className="text-xs text-gray-500">{r.type}</div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SearchBox;
