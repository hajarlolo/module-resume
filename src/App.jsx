import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hole from './pages/Hole';

function App() {
    // Chapitres principaux
    const [currentPage, setCurrentPage] = useState('Fondamentaux de gestion de projet');
    // Sous-navigation : Cours / EFM
    const [currentMode, setCurrentMode] = useState('Cours');

    return (
        <div className="app-container">
            <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />

            <div className="sub-navbar">
                <button
                    className={`sub-nav-item ${currentMode === 'Cours' ? 'active' : ''}`}
                    onClick={() => setCurrentMode('Cours')}
                >
                    Cours / Définitions
                </button>
                <button
                    className={`sub-nav-item ${currentMode === 'EFM' ? 'active' : ''}`}
                    onClick={() => setCurrentMode('EFM')}
                >
                    EFM / Exercices
                </button>
            </div>

            <main className="main-content">
                <Hole currentChapter={currentPage} currentMode={currentMode} />
            </main>
        </div>
    );
}

export default App;
