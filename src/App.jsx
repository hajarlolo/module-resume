import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Agile from './pages/ApprocheAgile'; // Fixed path for Vercel/deployment compatibility
import CloudNative from './pages/CloudNative';
import BackEndDev from './pages/BackEndDev';
import GestionBD from './pages/GestionBD';
import { modules } from './data/modules';

function App() {
    // Module actuel
    const [currentModuleId, setCurrentModuleId] = useState('agile');
    // Chapitres principaux (initialisé au premier chapitre du premier module)
    const [currentPage, setCurrentPage] = useState(modules[0].chapters[0]);
    // Sous-navigation : Cours / EFM
    const [currentMode, setCurrentMode] = useState('Cours');

    const currentModule = modules.find(m => m.id === currentModuleId);

    return (
        <div className="app-container">
            <Sidebar
                currentModuleId={currentModuleId}
                setCurrentModuleId={setCurrentModuleId}
                setCurrentPage={setCurrentPage}
            />

            <div className="content-wrapper">
                <Navbar
                    currentPage={currentPage}
                    setCurrentPage={setCurrentPage}
                    chapters={currentModule?.chapters || []}
                />

                <div className="sub-navbar">
                    <button
                        className={`sub-nav-item ${currentMode === 'Cours' ? 'active' : ''}`}
                        onClick={() => setCurrentMode('Cours') } hidden
                    >
                    </button>
                    <button
                        className={`sub-nav-item ${currentMode === 'EFM' ? 'active' : ''}`}
                        onClick={() => setCurrentMode('EFM')} hidden
                    >
                    </button>
                </div>

                <main className="main-content">
                    {currentModuleId === 'agile' && (
                        <Agile currentChapter={currentPage} currentMode={currentMode} />
                    )}
                    {currentModuleId === 'cloud-native' && (
                        <CloudNative currentChapter={currentPage} currentMode={currentMode} />
                    )}
                    {currentModuleId === 'backend-dev' && (
                        <BackEndDev currentChapter={currentPage} currentMode={currentMode} />
                    )}
                    {currentModuleId === 'gestion-bd' && (
                        <GestionBD currentChapter={currentPage} currentMode={currentMode} />
                    )}
                </main>
            </div>
        </div>
    );
}

export default App;
