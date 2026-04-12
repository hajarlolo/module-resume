import React from 'react';

const Navbar = ({ currentPage, setCurrentPage, chapters }) => {
    return (
        <nav className="navbar">
            {chapters && chapters.map(page => (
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
