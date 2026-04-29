import React, { useEffect, useState } from 'react';
import ClientCard from './ClientCard';

function ClientList({ clientList, selectClient }) {
    const [pageSelected, setPageSelected] = useState(1);
    const qntItemsOnPage = 10;
    const maxPages =
        clientList.length % qntItemsOnPage === 0
            ? Math.trunc(clientList.length / qntItemsOnPage)
            : Math.trunc(clientList.length / qntItemsOnPage) + 1;

    const [pagesArray, setPagesArray] = useState(
        Array.from({ length: maxPages }, (_, i) => i + 1),
    );
    const indexStart = qntItemsOnPage * pageSelected - qntItemsOnPage;
    const indexEnd = qntItemsOnPage * pageSelected;
    const [pageContent, setPageContent] = useState(
        clientList.slice(indexStart, indexEnd),
    );

    useEffect(() => {
        setPageContent(clientList.slice(indexStart, indexEnd));
        setPagesArray(Array.from({ length: maxPages }, (_, i) => i + 1));
    }, [clientList, pageSelected]);

    return clientList.length > 0 ? (
        <div className="clients-list-container">
            <p className="title-List">
                <span>Name</span>
                <span>Email</span>
                <span>Status</span>
            </p>
            <ul>
                {pageContent.map((client) => (
                    <li key={client.id} onClick={() => selectClient(client.id)}>
                        <ClientCard client={client} />
                    </li>
                ))}
            </ul>
            {pagesArray.length > 1 && (
                <div className="pages-container">
                    {pagesArray.map((number) => {
                        if (
                            pageSelected - 1 === number ||
                            pageSelected === number ||
                            pageSelected + 1 === number
                        )
                            return (
                                <button
                                    key={`page-${number}`}
                                    onClick={() => setPageSelected(number)}
                                    disabled={pageSelected === number}
                                >
                                    {number}
                                </button>
                            );
                    })}
                </div>
            )}
        </div>
    ) : (
        <p>No clients found.</p>
    );
}

export default ClientList;
