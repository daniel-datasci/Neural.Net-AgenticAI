
import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { SunIcon, MoonIcon, MenuIcon, XIcon } from './icons';

interface HeaderProps {
    isDarkMode: boolean;
    setIsDarkMode: React.Dispatch<React.SetStateAction<boolean>>;
}

const NavItem: React.FC<{ to: string; children: React.ReactNode }> = ({ to, children }) => (
    <NavLink
        to={to}
        className={({ isActive }) =>
            `text-sm font-medium transition-colors duration-200 ${
                isActive ? 'text-brand-cyan' : 'text-gray-300 hover:text-white'
            }`
        }
    >
        {children}
    </NavLink>
);

const Header: React.FC<HeaderProps> = ({ isDarkMode, setIsDarkMode }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { path: '/product', name: 'Product' },
        { path: '/how-it-works', name: 'How It Works' },
        { path: '/pricing', name: 'Pricing' },
        { path: '/about', name: 'About' },
        { path: '/blog', name: 'Blog' },
        { path: '/contact', name: 'Contact' },
    ];

    return (
        <header className={`sticky top-0 z-50 w-full backdrop-blur-lg border-b border-gray-700/50 transition-all duration-300 ${isScrolled ? 'bg-gray-900/95' : 'bg-gray-900/80'}`}>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className={`flex items-center justify-between transition-all duration-300 ${isScrolled ? 'h-14' : 'h-16'}`}>
                    <div className="flex-shrink-0">
                        <Link to="/" className="text-xl font-bold font-display text-transparent bg-clip-text bg-gradient-to-r from-brand-violet to-brand-magenta">
                            Neural.Net
                        </Link>
                    </div>

                    <nav className="hidden md:flex items-center space-x-6">
                        {navLinks.map(link => <NavItem key={link.path} to={link.path}>{link.name}</NavItem>)}
                    </nav>

                    <div className="flex items-center space-x-4">
                        <button
                            onClick={() => setIsDarkMode(!isDarkMode)}
                            className="p-2 rounded-full text-gray-300 hover:text-white hover:bg-gray-700 transition-colors"
                            aria-label="Toggle theme"
                        >
                            {isDarkMode ? <SunIcon className="w-5 h-5" /> : <MoonIcon className="w-5 h-5" />}
                        </button>
                        <div className="hidden md:flex items-center space-x-2">
                             <Link to="/login" className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors">Log In</Link>
                             <Link to="/signup" className="px-4 py-2 text-sm font-medium text-white bg-brand-violet hover:bg-opacity-80 rounded-md transition-colors">Start Creating</Link>
                        </div>
                        <div className="md:hidden">
                            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 rounded-md text-gray-300 hover:text-white">
                                {isMenuOpen ? <XIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {isMenuOpen && (
                <div className="md:hidden px-2 pt-2 pb-3 space-y-1 sm:px-3">
                    {navLinks.map(link => <NavLink key={link.path} to={link.path} className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-gray-700">{link.name}</NavLink>)}
                    <div className="pt-4 pb-3 border-t border-gray-700">
                        <div className="flex items-center px-5">
                             <Link to="/login" className="flex-1 text-center px-4 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors">Log In</Link>
                             <Link to="/signup" className="flex-1 text-center px-4 py-2 text-sm font-medium text-white bg-brand-violet hover:bg-opacity-80 rounded-md transition-colors">Start Creating</Link>
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
};

export default Header;