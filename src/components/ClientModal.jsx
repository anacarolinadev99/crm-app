import React, { useState } from 'react';
import { validateForm } from '../utils/validators';
import { getFormattedDate } from '../utils/utils';
import FormField from './FormField';

function ClientModal({
    closeModal,
    selectedClient,
    addClient,
    updateClient,
    clientList,
    setFeedbackMessage,
}) {
    const dataFormInitial = {
        name: '',
        email: '',
        status: '',
        note: '',
    };

    const [dataForm, setDataForm] = useState(
        selectedClient
            ? clientList.find((client) => client.id === selectedClient)
            : { ...dataFormInitial },
    );

    const [errorMessages, setErrorMessages] = useState({
        name: null,
        email: null,
        status: null,
    });

    const [loading, setLoading] = useState(false);

    function cleanModal() {
        setDataForm({ ...dataFormInitial });
        setErrorMessages({ name: null, email: null, status: null });
        closeModal();
    }

    const handleOnChange = (key) => (e) => {
        setDataForm((prev) => ({ ...prev, [key]: e.target.value }));
    };

    const handleSave = async (e) => {
        e.preventDefault();
        setLoading(true);

        const typeForm = selectedClient ? 'editClient' : 'newClient';

        const errors = validateForm(
            dataForm.name,
            dataForm.email,
            dataForm.status,
            clientList,
            typeForm,
        );

        setErrorMessages(errors);

        if (Object.values(errors).some((value) => value !== null)) {
            setLoading(false);
            return;
        }

        try {
            if (selectedClient) {
                const dateNow = getFormattedDate();
                const newClient = { ...dataForm, lastUpdateAt: dateNow };
                updateClient(dataForm.id, newClient);
                setFeedbackMessage(`Customer updated successfully.`);
            } else {
                const dateNow = getFormattedDate();
                const newId = crypto.randomUUID();
                const newClient = {
                    ...dataForm,
                    id: newId,
                    createdAt: dateNow,
                    lastUpdateAt: dateNow,
                };
                addClient(newClient);
                setFeedbackMessage(`Customer added successfully.`);
            }
            cleanModal();
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="background-blur client-modal-background">
            <div className="client-modal-container">
                <form className="form-client" onSubmit={(e) => handleSave(e)}>
                    <h2>{selectedClient ? 'Edit Customer' : 'New Customer'}</h2>
                    <FormField
                        id={'client-name'}
                        type={'text'}
                        label={'Name'}
                        value={dataForm.name}
                        required={true}
                        onChange={handleOnChange('name')}
                        errorMessage={errorMessages.name}
                    />
                    <FormField
                        id={'client-email'}
                        type={'email'}
                        label={'E-mail'}
                        value={dataForm.email}
                        required={true}
                        onChange={handleOnChange('email')}
                        errorMessage={errorMessages.email}
                    />
                    <div className="field-form-client">
                        <label htmlFor="client-status">Status</label>
                        <select
                            name="client-status-options"
                            id="client-status"
                            value={dataForm.status || ''}
                            onChange={handleOnChange('status')}
                            required
                        >
                            <option value="" disabled>
                                --
                            </option>
                            <option value="lead">Lead</option>
                            <option value="contact">Contact</option>
                            <option value="client">Client</option>
                            <option value="lost">Lost</option>
                        </select>
                        {errorMessages.status && <p>{errorMessages.status}</p>}
                    </div>
                    <div className="field-form-client">
                        <label htmlFor="client-note">Note</label>
                        <textarea
                            name="client-note"
                            id="client-note"
                            value={dataForm.note}
                            required={false}
                            onChange={handleOnChange('note')}
                        ></textarea>
                    </div>
                    <div className="form-buttons-container">
                        <button type="submit" disabled={loading}>
                            {loading ? 'Saving' : 'Save'}
                        </button>
                        <button type="button" onClick={cleanModal}>
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default ClientModal;
