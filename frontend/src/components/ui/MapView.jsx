import React, { useEffect, useState, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import 'leaflet-routing-machine/dist/leaflet-routing-machine.css';
import 'leaflet-routing-machine';

// Fix for default marker icons in Leaflet with React
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: markerIcon2x,
    iconUrl: markerIcon,
    shadowUrl: markerShadow,
});

// Custom Routing Component
const Routing = ({ source, destination }) => {
    const map = useMap();
    const routingControlRef = useRef(null);

    useEffect(() => {
        if (!map || !source || !destination) return;

        let isMounted = true;

        // Function to geocode and add routing
        const addRoute = async () => {
            try {
                const getCoords = async (query) => {
                    const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}`);
                    const data = await response.json();
                    if (data && data.length > 0) {
                        return L.latLng(data[0].lat, data[0].lon);
                    }
                    return null;
                };

                const sourceCoords = await getCoords(source);
                const destCoords = await getCoords(destination);

                if (!isMounted) return;

                if (sourceCoords && destCoords) {
                    if (routingControlRef.current && map) {
                        try {
                            const plan = routingControlRef.current.getPlan();
                            if (plan) plan.setWaypoints([]);
                            map.removeControl(routingControlRef.current);
                        } catch (e) {
                            console.warn("Routing cleanup warning:", e);
                        }
                    }

                    if (!isMounted) return;

                    routingControlRef.current = L.Routing.control({
                        waypoints: [sourceCoords, destCoords],
                        lineOptions: {
                            styles: [{ color: '#4f46e5', weight: 6, opacity: 0.8 }]
                        },
                        show: false, // Don't show the text directions
                        addWaypoints: false,
                        draggableWaypoints: false,
                        fitSelectedRoutes: true,
                        createMarker: function (i, wp, nWps) {
                            return L.marker(wp.latLng, {
                                icon: L.divIcon({
                                    className: 'custom-div-icon',
                                    html: `<div style="background-color: ${i === 0 ? '#10b981' : '#ef4444'}; width: 12px; height: 12px; border-radius: 50%; border: 2px solid white; box-shadow: 0 0 10px rgba(0,0,0,0.3);"></div>`,
                                    iconSize: [12, 12],
                                    iconAnchor: [6, 6]
                                })
                            });
                        }
                    }).addTo(map);
                }
            } catch (error) {
                console.error('Error in routing:', error);
            }
        };

        addRoute();

        return () => {
            isMounted = false;
            if (routingControlRef.current && map) {
                try {
                    const plan = routingControlRef.current.getPlan();
                    if (plan) plan.setWaypoints([]);
                    map.removeControl(routingControlRef.current);
                } catch (e) {
                    console.warn("Routing cleanup warning:", e);
                }
                routingControlRef.current = null;
            }
        };
    }, [map, source, destination]);

    return null;
};

const MapView = ({ source, destination, height = "400px", className = "" }) => {
    const [center, setCenter] = useState([20.5937, 78.9629]); // Default to India center

    return (
        <div className={`relative rounded-2xl overflow-hidden shadow-card border border-slate-200 ${className}`} style={{ height }}>
            <MapContainer
                center={center}
                zoom={5}
                style={{ height: '100%', width: '100%' }}
                zoomControl={false}
            >
                <TileLayer
                    url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
                />
                {(source && destination) && (
                    <Routing source={source} destination={destination} />
                )}
            </MapContainer>

            {/* Overlay Info */}
            <div className="absolute bottom-4 left-4 z-[1000] bg-white/90 backdrop-blur-md p-3 rounded-xl border border-slate-200 shadow-lg max-w-[200px]">
                <div className="flex items-center gap-2 mb-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                    <span className="text-xs font-semibold text-slate-700 truncate">{source || 'Source'}</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-red-500"></div>
                    <span className="text-xs font-semibold text-slate-700 truncate">{destination || 'Destination'}</span>
                </div>
            </div>
        </div>
    );
};

export default MapView;
