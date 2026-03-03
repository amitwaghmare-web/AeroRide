import React, { useState, useRef, useEffect } from 'react';
import { Input } from './Input';

const CITIES = [
    "Mumbai", "Delhi", "Bangalore", "Hyderabad", "Ahmedabad", "Chennai", "Kolkata",
    "Surat", "Pune", "Jaipur", "Lucknow", "Kanpur", "Nagpur", "Indore", "Thane",
    "Bhopal", "Visakhapatnam", "Pimpri-Chinchwad", "Patna", "Vadodara", "Ghaziabad",
    "Ludhiana", "Agra", "Nashik", "Faridabad", "Meerut", "Rajkot", "Kalyan-Dombivli",
    "Vasai-Virar", "Varanasi", "Srinagar", "Aurangabad", "Dhanbad", "Amritsar",
    "Navi Mumbai", "Allahabad", "Howrah", "Ranchi", "Gwalior", "Jabalpur", "Coimbatore",
    "Vijayawada", "Jodhpur", "Madurai", "Raipur", "Kota", "Guwahati", "Chandigarh"
];

export const AutocompleteInput = ({ value, onChange, name, ...props }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [suggestions, setSuggestions] = useState([]);
    const wrapperRef = useRef(null);

    useEffect(() => {
        // If value changes from outside or inside, update suggestions
        if (value && isOpen) {
            const filtered = CITIES.filter(city =>
                city.toLowerCase().includes(value.toLowerCase()) && city.toLowerCase() !== value.toLowerCase()
            ).slice(0, 5); // show max 5 suggestions
            setSuggestions(filtered);
        } else {
            setSuggestions([]);
        }
    }, [value, isOpen]);

    useEffect(() => {
        // Handle click outside to close dropdown
        function handleClickOutside(event) {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const handleChange = (e) => {
        setIsOpen(true);
        if (onChange) {
            onChange(e);
        }
    };

    const handleSelect = (city) => {
        if (onChange) {
            onChange({ target: { name, value: city } });
        }
        setIsOpen(false);
    };

    return (
        <div ref={wrapperRef} className="relative w-full">
            <Input
                name={name}
                value={value}
                onChange={handleChange}
                onFocus={() => setIsOpen(true)}
                autoComplete="off"
                {...props}
            />

            {isOpen && suggestions.length > 0 && (
                <div className="absolute z-50 w-full mt-1 bg-white border border-slate-200 rounded-xl shadow-lg max-h-60 overflow-auto animate-in fade-in slide-in-from-top-2">
                    {suggestions.map((city, index) => (
                        <div
                            key={index}
                            className="px-4 py-3 hover:bg-primary-50 hover:text-primary-700 cursor-pointer text-sm font-medium text-slate-700 transition-colors"
                            onClick={() => handleSelect(city)}
                        >
                            <span className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-slate-300"></div>
                                {city}
                            </span>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};
