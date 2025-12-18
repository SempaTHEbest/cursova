import React, { useState } from 'react';
import { appleImg, bagImg, searchImg } from '../utils';
import { navLists } from '../constants';
import { useSearch } from '../context/SearchContext';
import { useCart } from '../context/CartContext'; // <--- Імпорт
import { useNavigate, Link } from 'react-router-dom';
import { User, X } from 'lucide-react';

const Navbar = () => {
    const { searchQuery, setSearchQuery } = useSearch();
    const { totalItems } = useCart(); // <--- Беремо кількість
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const navigate = useNavigate();

    const handleSearchChange = (e) => {
        const value = e.target.value;
        setSearchQuery(value);
        if (value.trim().length > 0 && window.location.pathname !== '/store') {
            navigate('/store');
        }
    };

    const clearSearch = () => setSearchQuery('');

    return (
        <header className="w-full py-5 sm:px-10 px-5 flex justify-between items-center bg-black/80 backdrop-blur-lg fixed top-0 z-50 border-b border-gray-800 transition-all">
            <nav className="flex w-full screen-max-width mx-auto items-center">
                <Link to="/" className="cursor-pointer">
                    <img src={appleImg} alt="Apple" width={14} height={18} />
                </Link>

                <div className="flex flex-1 justify-center max-sm:hidden">
                    {navLists.map((nav) => (
                        <Link key={nav} to={`/${nav.toLowerCase()}`} className="px-5 text-sm cursor-pointer text-gray-400 hover:text-white transition-all">
                            {nav}
                        </Link>
                    ))}
                </div>

                <div className="flex items-center gap-7 max-sm:justify-end max-sm:flex-1">
                    {/* Search Section (без змін) */}
                    <div className={`flex items-center transition-all duration-300 ${isSearchOpen ? 'w-48 bg-[#1c1c1e] px-3 py-1 rounded-full' : 'w-6'}`}>
                        <img src={searchImg} alt="search" width={18} height={18} className="cursor-pointer hover:opacity-80 transition" onClick={() => setIsSearchOpen(!isSearchOpen)} />
                        <input type="text" value={searchQuery} placeholder="Search..." className={`bg-transparent text-white text-sm ml-2 outline-none w-full ${isSearchOpen ? 'block' : 'hidden'}`} onChange={handleSearchChange} />
                        {searchQuery && isSearchOpen && <X size={14} className="text-gray-400 cursor-pointer hover:text-white ml-1" onClick={clearSearch} />}
                    </div>

                    {/* 🔥 ОНОВЛЕНА КОРЗИНА */}
                    <Link to="/cart" className="relative cursor-pointer group">
                        <img src={bagImg} alt="bag" width={18} height={18} className="group-hover:opacity-80 transition" />
                        {totalItems > 0 && (
                            <span className="absolute -top-2 -right-2 bg-[#0071e3] text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                                {totalItems}
                            </span>
                        )}
                    </Link>

                    <Link to="/profile" className="text-gray-400 hover:text-white transition transform hover:scale-110">
                        <User width={20} height={20} />
                    </Link>
                </div>
            </nav>
        </header>
    );
};

export default Navbar;