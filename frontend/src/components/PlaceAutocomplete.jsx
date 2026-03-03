import React, { useState, useEffect, useRef, useCallback } from 'react';
import { MapPin, Loader2, X, Search } from 'lucide-react';

/**
 * PlaceAutocomplete — powered by Photon (Komoot) geocoding API
 *
 * Professional real-time place search with optional location-bias.
 * When nearLat + nearLon are provided, suggestions are ranked by proximity
 * to those coordinates — used to scope boarding/dropping points to the
 * selected journey city (same approach as RedBus / AbhiBus).
 *
 * Props:
 *  value       – controlled string value
 *  onChange    – (value: string) => void
 *  onSelect    – (displayName: string, lat: number, lon: number) => void
 *  placeholder – string
 *  icon        – Lucide icon component (optional)
 *  iconColor   – CSS color string (default '#6366f1')
 *  borderColor – override border (default '#e2e8f0')
 *  nearLat     – latitude to bias results around (optional)
 *  nearLon     – longitude to bias results around (optional)
 *  id          – optional id attribute
 */
const PlaceAutocomplete = ({
    value = '',
    onChange,
    onSelect,
    placeholder = 'Search place...',
    icon: Icon,
    iconColor = '#6366f1',
    borderColor = '#e2e8f0',
    nearLat,
    nearLon,
    id,
}) => {
    const [suggestions, setSuggestions] = useState([]);
    const [loading, setLoading] = useState(false);
    const [open, setOpen] = useState(false);
    const [activeIdx, setActiveIdx] = useState(-1);
    const debounceRef = useRef(null);
    const abortRef = useRef(null);
    const containerRef = useRef(null);

    // ── Photon geocoding fetch ────────────────────────────────────────────────
    const fetchSuggestions = useCallback(async (query) => {
        if (!query || query.trim().length < 2) {
            setSuggestions([]); setOpen(false); return;
        }
        if (abortRef.current) abortRef.current.abort();
        abortRef.current = new AbortController();
        setLoading(true);

        try {
            // Append location-bias params when coordinates are available
            const biasParams = (nearLat && nearLon)
                ? `&lat=${nearLat}&lon=${nearLon}`
                : '&bbox=68.0,8.0,97.5,37.5'; // India bounding box fallback

            const url = `https://photon.komoot.io/api/?q=${encodeURIComponent(query)}&limit=7&lang=en${biasParams}`;
            const res = await fetch(url, { signal: abortRef.current.signal });
            const data = await res.json();

            const places = (data.features || [])
                .filter(f => {
                    const p = f.properties;
                    // Keep only Indian results
                    return p.country === 'India' || p.countrycode === 'IN';
                })
                .map(f => {
                    const p = f.properties;
                    const [lon, lat] = f.geometry.coordinates;

                    // Build a clean label like "Kachiguda Railway Station, Hyderabad, Telangana"
                    const parts = [
                        p.name,
                        p.street,
                        p.suburb || p.district,
                        p.city || p.town || p.village,
                        p.state,
                    ].filter(Boolean);

                    // Deduplicate consecutive identical parts
                    const seen = new Set();
                    const label = parts.filter(x => {
                        const key = x.trim().toLowerCase();
                        if (seen.has(key)) return false;
                        seen.add(key); return true;
                    }).join(', ');

                    return {
                        id: `${f.properties.osm_id || Math.random()}`,
                        display: label || p.name || 'Unknown',
                        type: p.type || p.osm_value || '',
                        lat,
                        lon,
                    };
                });

            setSuggestions(places);
            setOpen(places.length > 0);
            setActiveIdx(-1);
        } catch (err) {
            if (err.name !== 'AbortError') console.error('Photon API error:', err);
        } finally {
            setLoading(false);
        }
    }, [nearLat, nearLon]);

    // ── Debounced input handler ───────────────────────────────────────────────
    const handleInput = (e) => {
        const val = e.target.value;
        onChange(val);
        clearTimeout(debounceRef.current);
        if (!val.trim()) { setSuggestions([]); setOpen(false); return; }
        debounceRef.current = setTimeout(() => fetchSuggestions(val), 300);
    };

    // ── Select a suggestion ───────────────────────────────────────────────────
    const handleSelect = (place) => {
        onSelect(place.display, place.lat, place.lon);
        setSuggestions([]);
        setOpen(false);
        setActiveIdx(-1);
    };

    // ── Keyboard navigation ───────────────────────────────────────────────────
    const handleKeyDown = (e) => {
        if (!open) return;
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            setActiveIdx(i => Math.min(i + 1, suggestions.length - 1));
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setActiveIdx(i => Math.max(i - 1, 0));
        } else if (e.key === 'Enter' && activeIdx >= 0) {
            e.preventDefault();
            handleSelect(suggestions[activeIdx]);
        } else if (e.key === 'Escape') {
            setOpen(false);
        }
    };

    // ── Close on outside click ────────────────────────────────────────────────
    useEffect(() => {
        const handler = (e) => {
            if (containerRef.current && !containerRef.current.contains(e.target)) {
                setOpen(false);
            }
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, []);

    const handleClear = () => {
        onChange('');
        setSuggestions([]);
        setOpen(false);
    };

    // ── Type badge colours ────────────────────────────────────────────────────
    const typeBadge = (type) => {
        const map = {
            bus_stop: { bg: '#fff7ed', color: '#c2410c', label: 'Bus Stop' },
            bus_station: { bg: '#fff7ed', color: '#c2410c', label: 'Bus Station' },
            railway: { bg: '#eff6ff', color: '#1d4ed8', label: 'Railway' },
            station: { bg: '#eff6ff', color: '#1d4ed8', label: 'Station' },
            city: { bg: '#f0fdf4', color: '#15803d', label: 'City' },
            town: { bg: '#f0fdf4', color: '#15803d', label: 'Town' },
            suburb: { bg: '#faf5ff', color: '#7e22ce', label: 'Area' },
            neighbourhood: { bg: '#faf5ff', color: '#7e22ce', label: 'Area' },
        };
        const entry = map[type];
        if (!entry) return null;
        return (
            <span style={{
                fontSize: '0.7rem', fontWeight: 600, padding: '1px 6px',
                borderRadius: '4px', background: entry.bg, color: entry.color,
                flexShrink: 0, marginLeft: 'auto'
            }}>
                {entry.label}
            </span>
        );
    };

    return (
        <div ref={containerRef} style={{ position: 'relative', width: '100%' }}>

            {/* Left icon */}
            {Icon ? (
                <Icon size={16} style={{
                    position: 'absolute', left: '0.9rem',
                    top: '50%', transform: 'translateY(-50%)',
                    color: iconColor, pointerEvents: 'none', zIndex: 1,
                }} />
            ) : (
                <Search size={15} style={{
                    position: 'absolute', left: '0.9rem',
                    top: '50%', transform: 'translateY(-50%)',
                    color: '#94a3b8', pointerEvents: 'none', zIndex: 1,
                }} />
            )}

            {/* Input */}
            <input
                id={id}
                type="text"
                value={value}
                onChange={handleInput}
                onKeyDown={handleKeyDown}
                onFocus={() => value && suggestions.length > 0 && setOpen(true)}
                placeholder={placeholder}
                autoComplete="off"
                style={{
                    padding: '0.8rem 2.4rem 0.8rem 2.4rem',
                    width: '100%',
                    borderRadius: '10px',
                    border: `1.5px solid ${open ? iconColor : borderColor}`,
                    fontSize: '0.92rem',
                    outline: 'none',
                    background: '#f9fafb',
                    boxSizing: 'border-box',
                    transition: 'border-color 0.2s, box-shadow 0.2s',
                    boxShadow: open ? `0 0 0 3px ${iconColor}22` : 'none',
                    color: '#1e293b',
                }}
            />

            {/* Right: spinner or clear */}
            {loading && (
                <Loader2 size={15} style={{
                    position: 'absolute', right: '0.8rem',
                    top: '50%', transform: 'translateY(-50%)',
                    color: iconColor, animation: 'spin 0.7s linear infinite',
                }} />
            )}
            {!loading && value && (
                <button
                    type="button"
                    onClick={handleClear}
                    style={{
                        position: 'absolute', right: '0.65rem',
                        top: '50%', transform: 'translateY(-50%)',
                        background: 'none', border: 'none', cursor: 'pointer',
                        padding: '2px', display: 'flex', color: '#94a3b8',
                    }}
                >
                    <X size={14} />
                </button>
            )}

            {/* Dropdown */}
            {open && suggestions.length > 0 && (
                <ul style={{
                    position: 'absolute', top: 'calc(100% + 6px)', left: 0, right: 0,
                    background: 'white', borderRadius: '12px',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.14)',
                    border: '1px solid #e2e8f0',
                    listStyle: 'none', margin: 0, padding: '0.35rem 0',
                    zIndex: 9999, maxHeight: '240px', overflowY: 'auto',
                }}>
                    {suggestions.map((place, i) => (
                        <li
                            key={place.id}
                            onMouseDown={() => handleSelect(place)}
                            onMouseEnter={() => setActiveIdx(i)}
                            onMouseLeave={() => setActiveIdx(-1)}
                            style={{
                                display: 'flex', alignItems: 'center', gap: '0.6rem',
                                padding: '0.6rem 1rem', cursor: 'pointer',
                                background: i === activeIdx ? '#f0f9ff' : 'transparent',
                                transition: 'background 0.12s',
                                borderBottom: i < suggestions.length - 1 ? '1px solid #f1f5f9' : 'none',
                            }}
                        >
                            <MapPin size={13} style={{ color: iconColor, flexShrink: 0, marginTop: '1px' }} />
                            <span style={{
                                fontSize: '0.86rem', color: '#1e293b',
                                lineHeight: 1.4, flex: 1, overflow: 'hidden',
                                textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                            }}>
                                {place.display}
                            </span>
                            {typeBadge(place.type)}
                        </li>
                    ))}
                    <li style={{
                        padding: '0.4rem 1rem', fontSize: '0.72rem',
                        color: '#94a3b8', textAlign: 'right',
                        borderTop: '1px solid #f1f5f9',
                    }}>
                        Powered by © OpenStreetMap contributors
                    </li>
                </ul>
            )}
        </div>
    );
};

export default PlaceAutocomplete;
