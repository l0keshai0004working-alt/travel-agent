import React, { useMemo, useRef, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import * as L from 'leaflet';
import { MapPin } from 'lucide-react';

// Custom Marker Icon (to replace default Leaflet marker)
const createCustomIcon = (active) => {
    return L.divIcon({
        html: `
            <div style="
                background-color: ${active ? '#4F46E5' : '#1F2937'}; 
                color: white; 
                padding: 6px 10px; 
                border-radius: 8px; 
                font-weight: bold;
                box-shadow: 0 4px 10px rgba(0,0,0,0.2);
                border: 2px solid white;
                white-space: nowrap;
                display: flex;
                align-items: center;
                gap: 4px;
            ">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                </svg>
                Pin
            </div>`,
        className: 'leaflet-data-marker',
        iconSize: [24, 24],
        iconAnchor: [12, 24], // Center the icon bottom
    });
};

// Component to handle map center and zoom changes
const MapController = ({ center, zoom }) => {
    const map = useMap();
    useEffect(() => {
        if (center) {
            map.setView(center, zoom, {
                animate: true
            });
        }
    }, [center, zoom, map]);
    return null;
};

const MapView = ({ places, focusCoordinates }) => {
    // Determine the initial center of the map
    const initialCenter = useMemo(() => {
        if (places && places.length > 0) {
            // Calculate centroid of all places if no specific focus
            const latSum = places.reduce((sum, p) => sum + parseFloat(p.lat), 0);
            const lngSum = places.reduce((sum, p) => sum + parseFloat(p.lng), 0);
            return [latSum / places.length, lngSum / places.length];
        }
        return [26.18, 91.75]; // Default center (Guwahati)
    }, [places]);

    const center = focusCoordinates ? [parseFloat(focusCoordinates.lat), parseFloat(focusCoordinates.lng)] : initialCenter;
    const zoom = focusCoordinates ? 14 : 12; // Zoom in aggressively on hover/active place

    return (
        <div className="w-full h-full bg-slate-100 rounded-2xl overflow-hidden shadow-lg border border-slate-200">
            <MapContainer 
                center={initialCenter} 
                zoom={12} 
                scrollWheelZoom={true} 
                className="w-full h-full"
                key={places.length} // Force remount when data changes drastically (day switch)
            >
                {/* Custom Map Controller to adjust view on hover/active change */}
                <MapController center={center} zoom={zoom} />

                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                {places.map((place, index) => (
                    <Marker 
                        key={index} 
                        position={[parseFloat(place.lat), parseFloat(place.lng)]}
                        icon={createCustomIcon(place.active || (focusCoordinates && focusCoordinates.name === place.name))} // Highlight active/hovered
                    >
                        <Popup>
                            <div className="font-semibold text-slate-800">{place.name}</div>
                            <div className="text-sm text-slate-500 mt-1">{place.day}</div>
                        </Popup>
                    </Marker>
                ))}
            </MapContainer>
        </div>
    );
};

export default MapView;