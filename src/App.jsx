import React, { useEffect, useState } from 'react';
import useClient from './hooks/useClients';
import ClientModal from './components/ClientModal';
import ConfirmModal from './components/ConfirmModal';
import Drawer from './components/Drawer';
import SideBar from './components/SideBar';
import ClientPanel from './components/ClientPanel';
import { orderList } from './utils/utils';

function App() {
    const { clientList, addClient, updateClient, deleteClient } = useClient();
    const [selectedClient, setSelectedClient] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isDeletePopUpOpen, setIsDeletePopUpOpen] = useState(false);
    const [actualPanel, setActualPanel] = useState('clients');

    const [isFeedbackVisible, setIsFeedbackVisible] = useState(false);
    const [feedbackMessage, setFeedbackMessage] = useState('');
    const [showMessage, setShowMessage] = useState(false);

    const addClientData = () => {
        setSelectedClient(null);
        setIsModalOpen(true);
    };

    const updateClientData = (client) => {
        setSelectedClient(client.id);
        setIsModalOpen(true);
    };

    const deleteClientData = (client) => {
        setSelectedClient(client.id);
        setIsDeletePopUpOpen(true);
    };

    useEffect(() => {
        if (feedbackMessage !== '') {
            setIsFeedbackVisible(true);
            setTimeout(() => {
                setFeedbackMessage('');
                setIsFeedbackVisible(false);
            }, 3000);
        }
    }, [feedbackMessage]);

    return (
        <>
            <span
                className={`feedback-container ${isFeedbackVisible ? 'show-feedback' : ''}`}
                onTransitionEnd={() =>
                    isFeedbackVisible
                        ? setShowMessage(true)
                        : setShowMessage(false)
                }
            >
                {showMessage && (
                    <p className={'showMessage'}>{feedbackMessage}</p>
                )}
            </span>

            <SideBar
                addClientData={addClientData}
                selectPanel={setActualPanel}
            />

            {actualPanel === 'clients' && (
                <ClientPanel
                    clientList={orderList(clientList)}
                    selectClient={setSelectedClient}
                />
            )}

            {actualPanel === 'dashboards' && <p>Soon</p>}

            {isModalOpen && (
                <ClientModal
                    closeModal={() => setIsModalOpen(false)}
                    selectedClient={selectedClient}
                    addClient={addClient}
                    updateClient={updateClient}
                    clientList={clientList}
                    setFeedbackMessage={setFeedbackMessage}
                />
            )}

            {isDeletePopUpOpen && (
                <ConfirmModal
                    clientId={selectedClient}
                    setIsDeletePopUpOpen={setIsDeletePopUpOpen}
                    setSelectedClient={setSelectedClient}
                    deleteClient={deleteClient}
                    clientList={clientList}
                    setFeedbackMessage={setFeedbackMessage}
                />
            )}

            {selectedClient && (
                <Drawer
                    clientId={selectedClient}
                    updateClient={updateClientData}
                    deleteClient={deleteClientData}
                    closeDrawer={() => setSelectedClient(null)}
                    clientList={clientList}
                />
            )}
        </>
    );
}

export default App;
