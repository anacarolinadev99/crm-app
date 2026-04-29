import React, { useEffect, useState } from 'react';

function SearchBar({ setSearchInputValue }) {
    const [inputValue, setInputValue] = useState('');

    useEffect(() => {
        if (inputValue === '') setSearchInputValue('');
    }, [inputValue]);

    return (
        <div className="search-container">
            <input
                type="text"
                id="search-input"
                placeholder="Search customer..."
                onChange={(e) => {
                    if (e.target.value.trim() === '') {
                        e.target.value = '';
                        setInputValue('');
                    } else {
                        setInputValue(e.target.value);
                    }
                }}
            />
            <button
                className="blue-button"
                onClick={() => setSearchInputValue(inputValue)}
            >
                Search
            </button>
        </div>
    );
}

export default SearchBar;
