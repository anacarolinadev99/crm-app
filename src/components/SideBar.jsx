import React, { useState } from 'react';
import Header from './Header';

function SideBar({ addClientData, selectPanel }) {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [showMenuContent, setShowMenuContent] = useState(false);
    const buttonsList = [
        { label: 'Clients', icon: 'bi bi-people-fill' },
        { label: 'Dashboards', icon: 'bi bi-bar-chart-fill' },
    ];

    return (
        <div className={`${isMenuOpen ? 'background-blur' : ''}`}>
            <div className="side-bar-container">
                <button
                    type="button"
                    className={`side-bar-button ${isMenuOpen ? 'open' : 'close'}`}
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    {isMenuOpen ? (
                        <i className="bi bi-arrow-left" />
                    ) : (
                        <i className="bi bi-arrow-right" />
                    )}
                </button>

                <div
                    className={`side-bar-content ${isMenuOpen ? 'menu-visible' : 'menu-hide'}`}
                    onTransitionEnd={() =>
                        isMenuOpen
                            ? setShowMenuContent(true)
                            : setShowMenuContent(false)
                    }
                >
                    <div
                        className={`side-bar-options ${showMenuContent && isMenuOpen ? 'options-show' : 'options-hide'}`}
                    >
                        <Header />
                        <div className="side-bar-options-container">
                            {buttonsList.map((button, index) => (
                                <button
                                    key={`${button.label}-${index}`}
                                    onClick={() => {
                                        selectPanel(
                                            `${button.label.toLowerCase()}`,
                                        );
                                        setIsMenuOpen(false);
                                    }}
                                >
                                    <i className={button.icon} />
                                    <span>{button.label}</span>
                                </button>
                            ))}
                        </div>
                        <button
                            className="addCustomer-button blue-button"
                            onClick={() => {
                                addClientData();
                                setIsMenuOpen(false);
                            }}
                        >
                            <i className='"bi bi-person-plus-fill"' />
                            <span>Add Customer</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default SideBar;
