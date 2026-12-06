import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ChevronRight, Sparkles } from 'lucide-react';
import { NAV_LINKS, Logo } from '../constants';

const Header: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const location = useLocation();
    const isHomePage = location.pathname === '/';

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu on route change
    useEffect(() => {
        setIsOpen(false);
    }, [location.pathname]);

    // Close mobile menu on Escape key
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setIsOpen(false);
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    const headerClass = `
        fixed inset-x-0 top-0 z-50 transition-all duration-300
        ${isHomePage && !isScrolled && !isOpen
            ? 'bg-transparent'
            : 'bg-brand-blue/85 backdrop-blur-xl shadow-lg border-b border-white/10'
        }
    `;

    const linkColor = 'text-white';

    return (
        <>
            <header className={headerClass}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16 md:h-[99px]">
                        <div className="flex-shrink-0 ml-0 md:-ml-12">
                            <Link to="/" onClick={() => setIsOpen(false)}>
                                <Logo />
                            </Link>
                        </div>

                        {/* Desktop Navigation */}
                        <div className="hidden md:block">
                            <nav className="ml-10 flex items-center space-x-2">
                                {NAV_LINKS.map((link) => (
                                    <NavLink
                                        key={link.name}
                                        to={link.path}
                                        className={({ isActive }) => `nav-link-animated ${linkColor} ${isActive ? 'active' : ''}`}
                                    >
                                        {link.name}
                                    </NavLink>
                                ))}
                            </nav>
                        </div>

                        {/* Mobile Menu Button */}
                        <div className="md:hidden">
                            <button
                                onClick={() => setIsOpen(!isOpen)}
                                type="button"
                                className="inline-flex items-center justify-center p-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 backdrop-blur-md text-white transition-all duration-200 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan"
                                aria-controls="mobile-menu"
                                aria-expanded={isOpen}
                            >
                                <span className="sr-only">{isOpen ? 'Close main menu' : 'Open main menu'}</span>
                                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Mobile Backdrop Overlay */}
            <div
                onClick={() => setIsOpen(false)}
                className={`md:hidden fixed inset-0 z-40 bg-night-sky/60 backdrop-blur-sm transition-opacity duration-300 ${
                    isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
                }`}
                aria-hidden="true"
            />

            {/* Mobile Floating Glass Menu */}
            <div
                id="mobile-menu"
                className={`md:hidden fixed left-3 right-3 top-[4.5rem] z-50 rounded-2xl bg-night-sky/90 backdrop-blur-2xl border border-white/15 shadow-2xl overflow-hidden origin-top transition-all duration-300 ${
                    isOpen
                        ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto'
                        : 'opacity-0 -translate-y-3 scale-95 pointer-events-none'
                }`}
            >
                <nav className="p-3 space-y-1.5 max-h-[calc(100dvh-6rem)] overflow-y-auto">
                    {NAV_LINKS.map((link) => (
                        <NavLink
                            key={link.name}
                            to={link.path}
                            onClick={() => setIsOpen(false)}
                            className={({ isActive }) =>
                                `flex items-center justify-between px-4 py-3 rounded-xl text-[15px] font-medium transition-all duration-200 border ${
                                    isActive
                                        ? 'bg-gradient-to-r from-neon-cyan/20 to-electric-blue/15 text-neon-cyan border-neon-cyan/30 font-semibold shadow-sm'
                                        : 'text-gray-200 border-transparent hover:bg-white/10 hover:text-white active:bg-white/15'
                                }`
                            }
                        >
                            {({ isActive }) => (
                                <>
                                    <span>{link.name}</span>
                                    {isActive ? (
                                        <span className="h-2 w-2 rounded-full bg-neon-cyan shadow-[0_0_8px_#06B6D4]" />
                                    ) : (
                                        <ChevronRight className="h-4 w-4 text-gray-400" />
                                    )}
                                </>
                            )}
                        </NavLink>
                    ))}

                    <div className="pt-2 mt-2 border-t border-white/10">
                        <Link
                            to="/contact"
                            onClick={() => setIsOpen(false)}
                            className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-solar-gold to-amber-500 text-night-sky font-bold text-sm tracking-wide flex items-center justify-center gap-2 shadow-lg active:scale-[0.98] transition-transform"
                        >
                            <Sparkles className="h-4 w-4" />
                            Get Free Solar Quote
                        </Link>
                    </div>
                </nav>
            </div>
        </>
    );
};

export default Header;
