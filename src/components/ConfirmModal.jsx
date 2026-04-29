import React, { useState } from 'react';

function ConfirmModal({
    clientId,
    setSelectedClient,
    setIsDeletePopUpOpen,
    deleteClient,
    clientList,
    setFeedbackMessage,
}) {
    const [loading, setLoading] = useState(false);
    const [clientInfo, setClientInfo] = useState(
        clientList.find((client) => client.id === clientId) || null,
    );

    const closeModal = () => {
        setIsDeletePopUpOpen(false);
        setLoading(false);
    };

    const handleDelete = async (client) => {
        setLoading(true);
        try {
            deleteClient(client.id);
            setSelectedClient(null);
            closeModal();
            setFeedbackMessage('Customer deleted successfully.');
        } catch (error) {
            console.log(error);
        }
    };
    return (
        <div className="background-blur delete-modal">
            <div className="delete-modal-container">
                <h2>Delete Client</h2>
                <p>{`Are you sure you want to delete this client(${clientInfo?.name})? This action cannot be undone.`}</p>
                <div className="delete-modal-buttons-container">
                    <button
                        onClick={() => handleDelete(clientInfo)}
                        disabled={loading}
                    >
                        {loading ? 'Deleting...' : 'Confirm'}
                    </button>
                    <button onClick={() => closeModal()}>Cancel</button>
                </div>
            </div>
        </div>
    );
}

export default ConfirmModal;
