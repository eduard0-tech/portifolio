import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-scroll';
import { FaBars, FaTimes } from 'react-icons/fa';
import './Navbar.css';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    const toggleMenu = () => setIsOpen(!isOpen);
    const closeMobileMenu = () => setIsOpen(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const linkHoverVariants = {
        hover: {
            color: '#00d4ff',
            transition: { duration: 0.3 },
        },
    };

    return (
        <motion.nav
            className={`navbar ${scrolled ? 'scrolled' : ''}`}
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
        >
            <div className="navbar-container">
                <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                    <Link to="hero" smooth={true} duration={500} className="nav-logo">
                        LE
                    </Link>
                </motion.div>

                {/* Botão Hamburguer */}
                <motion.div className="hamburger" onClick={toggleMenu} whileTap={{ scale: 0.9 }}>
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={isOpen ? 'times' : 'bars'}
                            initial={{ opacity: 0, rotate: -90 }}
                            animate={{ opacity: 1, rotate: 0 }}
                            exit={{ opacity: 0, rotate: 90 }}
                            transition={{ duration: 0.2 }}
                        >
                            {isOpen ? <FaTimes /> : <FaBars />}
                        </motion.div>
                    </AnimatePresence>
                </motion.div>

                {/* Menu de Navegação */}
                <ul className={isOpen ? 'nav-menu active' : 'nav-menu'}>
                    {['Sobre', 'Projetos', 'Contato'].map((item) => (
                        <li key={item} className="nav-item">
                            <motion.div variants={linkHoverVariants} whileHover="hover">
                                <Link
                                    to={item.toLowerCase()}
                                    spy={true}
                                    smooth={true}
                                    duration={500}
                                    className="nav-link"
                                    onClick={closeMobileMenu}
                                >
                                    {item}
                                </Link>
                            </motion.div>
                        </li>
                    ))}
                </ul>

                {/* Fundo escuro quando o menu mobile está aberto */}
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            className="overlay"
                            onClick={toggleMenu}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                        ></motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.nav>
    );
};

export default Navbar;