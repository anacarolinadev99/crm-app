import React, { useEffect, useState } from 'react';

function Drawer({
    clientId,
    updateClient,
    deleteClient,
    closeDrawer,
    clientList,
}) {
    let statusClass = '';
    const [clientInfo, setClientInfo] = useState(
        clientList.find((client) => client.id === clientId) || null,
    );
    if (clientInfo.status === 'lead') statusClass = 'status-lead';
    if (clientInfo.status === 'contact') statusClass = 'status-contact';
    if (clientInfo.status === 'client') statusClass = 'status-client';
    if (clientInfo.status === 'lost') statusClass = 'status-lost';

    const [isOpening, setIsOpening] = useState(false);
    const [showInfo, setShowInfo] = useState(false);

    useEffect(() => {
        setClientInfo(
            clientList.find((client) => client.id === clientId) || null,
        );
    }, [clientId, clientList]);

    const handleOpen = () => {
        if (isOpening) {
            setShowInfo(true);
        } else {
            setShowInfo(false);
            closeDrawer();
        }
    };

    useEffect(() => {
        setIsOpening(true);
    }, []);

    return (
        <div className="background-blur">
            <div
                className={`client-info-container ${isOpening ? 'open' : ''}`}
                onTransitionEnd={handleOpen}
            >
                <div
                    className={
                        showInfo ? 'client-info-show' : 'client-info-hide'
                    }
                >
                    <button
                        type="button"
                        className="close-client-info"
                        onClick={() => {
                            setShowInfo(false);
                            setIsOpening(false);
                        }}
                    >
                        <i className="bi bi-x-square" />
                    </button>
                    <div className="client-info">
                        <p className="client-name">
                            <i className="bi bi-person-circle" />
                            <span>{clientInfo.name}</span>
                        </p>
                        <p className="client-email">
                            <i className="bi bi-envelope" />
                            <span>{clientInfo.email}</span>
                        </p>
                        <p className={statusClass}>
                            <i className="bi bi-circle-fill" />
                            <span>{clientInfo.status}</span>
                        </p>
                        <p>
                            <i className="bi bi-card-text" />
                            <span>{clientInfo.note}</span>
                        </p>
                        <p>
                            <i className="bi bi-calendar-day" />
                            <span>{clientInfo.createdAt}</span>
                        </p>
                        <p>
                            <i className="bi bi-arrow-repeat" />
                            <span>{clientInfo.lastUpdateAt}</span>
                        </p>
                    </div>
                    <div className="client-buttons">
                        <button
                            type="button"
                            onClick={() => updateClient(clientInfo)}
                        >
                            <i className="bi bi-pencil-square" />
                        </button>
                        <button
                            type="button"
                            onClick={() => {
                                deleteClient(clientInfo);
                            }}
                        >
                            <i className="bi bi-trash" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Drawer;
