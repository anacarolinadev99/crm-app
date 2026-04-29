import React from 'react';

function FilterList({ selectedFilter, setFilter }) {
    const filters = ['All', 'Lead', 'Contact', 'Client', 'Lost'];
    return (
        <div className="filter-container">
            {filters.map((filter) => (
                <button
                    key={filter}
                    onClick={() => setFilter(filter.toLowerCase())}
                    disabled={
                        selectedFilter.toLowerCase() === filter.toLowerCase()
                    }
                >
                    {filter}
                </button>
            ))}
        </div>
    );
}

export default FilterList;
