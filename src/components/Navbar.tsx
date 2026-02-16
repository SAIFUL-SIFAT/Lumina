
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, Search } from 'lucide-react';

interface NavbarProps {
    onMenuToggle: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onMenuToggle }) => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className={`fixed top-0 left-0 right-0 z-50 px-6 py-4 transition-all duration-300 ${scrolled ? 'bg-black/80 backdrop-blur-md border-b border-white/10' : 'bg-transparent'
                }`}
        >
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                <div className="flex items-center gap-8">
                    <a href="#" className="text-2xl font-black tracking-tighter">LUMINA</a>
                    <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-400">
                        <a href="#" className="hover:text-white transition-colors">Vision</a>
                        <a href="#" className="hover:text-white transition-colors">Products</a>
                        <a href="#" className="hover:text-white transition-colors">Docs</a>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <button className="p-2 text-gray-400 hover:text-white transition-colors">
                        <Search size={20} />
                    </button>
                    <button
                        onClick={onMenuToggle}
                        className="flex items-center gap-2 bg-white/5 hover:bg-white/10 px-4 py-2 rounded-full border border-white/10 transition-colors"
                    >
                        <span className="text-sm font-semibold uppercase tracking-wider hidden sm:block">Menu</span>
                        <Menu size={20} />
                    </button>
                </div>
            </div>
        </motion.nav>
    );
};

export default Navbar;
