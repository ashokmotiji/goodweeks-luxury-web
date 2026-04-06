'use client'
import { useEffect, useState } from 'react';
import Navbar from './Navbar';

const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false)
    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 10)
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])
    return (
        <header className={`sticky top-0 z-40 transition-all duration-300 shadow-[0px_2px_15px_0px_#0000001A] ${isScrolled
            ? 'bg-white/80 backdrop-blur-xl'
            : 'bg-white'
            }`}>
            <Navbar />
        </header>
    );
}

export default Header;