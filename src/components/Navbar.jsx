import React from 'react';

const Navbar = ({ currentPage, setCurrentPage }) => {
    // Chapitres du module HOLE
    const pages = [
        'Fondamentaux de gestion de projet',
        'Planifier un projet',
        'Approche Agile',
        'Gestion des versions',
        'Qualité du code',
        'DevOps CI/CD',
    ];

    return (
        <nav className="navbar">
            {pages.map(page => (
                <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`nav-item ${currentPage === page ? 'active' : ''}`}
                >
                    {page}
                </button>
            ))}
        </nav>
    );
};

export default Navbar;
