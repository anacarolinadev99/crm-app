import React, { useEffect, useState } from 'react';
import SearchBar from './SearchBar';
import { filterList } from '../utils/utils';
import FilterList from './FilterList';
import ClientList from './ClientList';

function ClientPanel({ clientList, selectClient }) {
    const [clientListFiltered, setClientListFiltered] = useState(clientList);
    const [searchInput, setSearchInput] = useState('');
    const [filterSelected, setFilterSelected] = useState('all');

    useEffect(() => {
        const newClientList = filterList(
            searchInput,
            filterSelected,
            clientList,
        );
        setClientListFiltered(newClientList);
    }, [clientList, searchInput, filterSelected]);

    return (
        <div className="main-container">
            <div className="client-panel-container">
                <h2>Clients</h2>
                <SearchBar setSearchInputValue={setSearchInput} />
                <FilterList
                    selectedFilter={filterSelected}
                    setFilter={setFilterSelected}
                />
            </div>
            <ClientList
                clientList={clientListFiltered}
                selectClient={selectClient}
            />
        </div>
    );
}

export default ClientPanel;
