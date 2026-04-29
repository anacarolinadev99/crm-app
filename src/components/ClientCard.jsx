import React from 'react';

function ClientCard({ client }) {
    return (
        <>
            <p>{client?.name || 'Client'}</p>
            <p>{client?.email || 'Email'}</p>
            <p className={`status status-${client.status}`}>
                <i className="bi bi-circle-fill" />
                <span>{client?.status || 'Status'}</span>
            </p>
        </>
    );
}

export default ClientCard;
