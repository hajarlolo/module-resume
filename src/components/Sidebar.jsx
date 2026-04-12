import React from 'react';
import { modules } from '../data/modules';

const Sidebar = ({ currentModuleId, setCurrentModuleId, setCurrentPage }) => {
    return (
        <aside className="sidebar">
            <div className="sidebar-header">
                <h2>Mes Modules</h2>
            </div>
            <div className="sidebar-content">
                {modules.map(module => (
                    <button
                        key={module.id}
                        className={`sidebar-item ${currentModuleId === module.id ? 'active' : ''}`}
                        onClick={() => {
                            setCurrentModuleId(module.id);
                            // Reset chapter to the first one of the new module
                            setCurrentPage(module.chapters[0]);
                        }}
                    >
                        <span className="module-icon">📚</span>
                        <span className="module-title">{module.title}</span>
                    </button>
                ))}
            </div>
        </aside>
    );
};

export default Sidebar;
