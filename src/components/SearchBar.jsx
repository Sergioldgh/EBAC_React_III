import { useState } from "react";

function SearchBar({ value, onSearch }) {
    const handleSubmit = (e) => {
        e.preventDefault();
        if (value.trim()) {
        onSearch(value.trim());
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Busca un artista..."
                value={value}
                onChange={(e) => onSearch(e.target.value)}
            />
            <button type="submit">Buscar</button>
        </form>
    );
}

export default SearchBar;