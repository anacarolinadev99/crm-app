import { useEffect, useState } from 'react';

export default function useClients() {
    const [clientList, setClientList] = useState(
        JSON.parse(localStorage.getItem('clientList')) || [],
    );

    const addClient = (newClient) => {
        setClientList((prev) => [...prev, newClient]);
    };

    const updateClient = (id, newClientData) => {
        setClientList((prev) =>
            prev.map((client) => (client.id === id ? newClientData : client)),
        );
    };

    const deleteClient = (id) => {
        setClientList((prev) => prev.filter((client) => client.id !== id));
    };

    useEffect(() => {
        localStorage.setItem('clientList', JSON.stringify(clientList));
    }, [clientList]);

    return { clientList, addClient, updateClient, deleteClient };
}
