"use client";
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '/' },
        { name: 'Rooms', href: '/rooms' },
        { name: 'Events', href: '/events' },
        { name: 'Amenities', href: '/amenities' },
        { name: 'Gallery', href: '/gallery' },
        { name: 'Contact', href: '/contact' },
    ];

    return (
        <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'glass py-3 shadow-soft' : 'bg-transparent py-6'}`}>
            <div className="container mx-auto px-6 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2 group relative z-50">
                    <div className={`text-2xl md:text-3xl font-serif font-bold tracking-tight transition-colors duration-300 ${scrolled || isOpen ? 'text-primary' : 'text-white'}`}>
                        Chandradeep <span className="text-secondary group-hover:text-secondary-light transition-colors">Regency</span>
                    </div>
                </Link>

                {/* Desktop Menu - Horizontal */}
                <div className="hidden lg:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className={`text-sm font-medium tracking-wide uppercase hover:text-secondary transition-all relative group ${scrolled ? 'text-primary' : 'text-white/90'}`}
                        >
                            {link.name}
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-secondary transition-all duration-300 group-hover:w-full"></span>
                        </Link>
                    ))}
                </div>

                {/* Right Side Actions */}
                <div className="flex items-center gap-4">
                    <Link href="/booking" className={`hidden sm:flex bg-gradient-gold hover:shadow-glow text-white px-6 py-2.5 rounded-full font-medium transition-all transform hover:-translate-y-0.5 items-center gap-2 text-sm uppercase tracking-wider ${scrolled ? 'opacity-100' : 'opacity-90 hover:opacity-100'}`}>
                        <Calendar size={16} />
                        <span className="hidden md:inline">Book Now</span>
                    </Link>

                    {/* Mobile Menu Button - Only visible on small screens */}
                    <button
                        className={`lg:hidden transition-colors relative z-50 ${scrolled || isOpen ? 'text-primary' : 'text-white'}`}
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="absolute top-0 left-0 w-full min-h-screen bg-white z-40 flex flex-col items-center justify-center lg:hidden"
                    >
                        <div className="flex flex-col items-center gap-8">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className="text-2xl font-serif font-bold text-primary hover:text-secondary transition-colors"
                                    onClick={() => setIsOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <Link
                                href="/booking"
                                className="mt-4 bg-secondary text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg hover:shadow-glow transition-all"
                                onClick={() => setIsOpen(false)}
                            >
                                Book Your Stay
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
