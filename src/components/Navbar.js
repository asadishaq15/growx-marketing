'use client';

import { useState, useCallback, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Menu, X } from 'lucide-react';

/**
 * Navbar Component
 * Professional navigation bar with mobile responsiveness and smooth scrolling
 */
export default function Navbar() {
    const router = useRouter();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const pathname = usePathname();

    // Simple scroll to section function
    const scrollToSection = useCallback((sectionId) => {
        // Wait a bit for the page to be fully loaded
        setTimeout(() => {
            if (typeof window !== 'undefined' && typeof document !== 'undefined') {
                const element = document.getElementById(sectionId);
                if (element) {
                    console.log('Element found, scrolling...');
                    // Use scrollIntoView for better compatibility
                    element.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                    // Additional scroll up to account for navbar (adjusted for mobile)
                    setTimeout(() => {
                        const offset = window.innerWidth < 640 ? -64 : -80; // Mobile: 64px, Desktop: 80px
                        window.scrollBy({
                            top: offset,
                            behavior: 'smooth'
                        });
                    }, 100);
                } else {
                    console.log('Element not found:', sectionId);
                }
            }
        }, 100);
        // Close mobile menu after clicking
        setIsMenuOpen(false);
    }, []);

    // Handle scroll effect for navbar background
    useEffect(() => {
        const handleScroll = () => {
            if (typeof window !== 'undefined') {
                setIsScrolled(window.scrollY > 10);
            }
        };

        if (typeof window !== 'undefined') {
            window.addEventListener('scroll', handleScroll);
            return () => window.removeEventListener('scroll', handleScroll);
        }
    }, []);

    // Handle hash navigation when page loads
    useEffect(() => {
        if (typeof window !== 'undefined' && window.location.hash) {
            const sectionId = window.location.hash.substring(1);
            setTimeout(() => {
                scrollToSection(sectionId);
            }, 100);
        }
    }, [scrollToSection]);

    // Toggle mobile menu
    const toggleMenu = useCallback(() => {
        setIsMenuOpen(prev => !prev);
    }, []);

    // Navigation items configuration
    const navigationItems = [
        { id: 'hero', label: 'Home', href: '/' },
        { id: 'aboutus', label: 'About', href: '/aboutus' },
        { id: 'services', label: 'Services', href: '/services' },
        { id: 'products', label: 'Products', href: '/products' },
        { id: 'blog', label: 'Case Studies', href: '/blog' },
        { id: 'roi-calculator', label: 'ROI Calculator', href: '/roi-calculator' },
        { id: 'faq', label: "FAQ's", href: '/faq' },
        { id: 'contact', label: 'Contact', href: '/contact' },

    ];

    // Handle navigation to pages
    const handleNavigation = (sectionId) => {
        const item = navigationItems.find(item => item.id === sectionId);
        if (item) {
            router.push(item.href);
        }
        // Close mobile menu after clicking
        setIsMenuOpen(false);
    };

    // Handle Get Started button click
    const handleGetStarted = () => {
        router.push('/get-started#get-started-form');
        setIsMenuOpen(false);
    };

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md' : 'bg-white'} border-b border-gray-100`}
            role="navigation"
            aria-label="Main navigation"
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center h-16 sm:h-18 lg:h-20">
                    {/* Logo Section */}
                    <div className="flex items-center space-x-4 flex-1 lg:flex-initial">
                        <Link href="/" className="block">
                            <div className="w-16 h-16 sm:w-18 sm:h-18 lg:w-20 lg:h-20 relative">
                                <Image
                                    src="/images/logoupdated.png"
                                    alt="GrowX Marketing Services Logo"
                                    width={80}
                                    height={80}
                                    className="w-full h-full rounded-lg object-cover transition-all duration-300 hover:scale-105"
                                    priority
                                />
                            </div>
                        </Link>
                    </div>

                    {/* Desktop Navigation Links - Centered */}
                    <div className="hidden lg:flex items-center space-x-8 flex-1 justify-center">
                        {navigationItems.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => handleNavigation(item.id)}
                                className={`font-medium transition-colors duration-200 relative group focus:outline-none focus-visible:ring-2 focus-visible:ring-green-600 rounded ${
                                    pathname === item.href ? 'text-green-600 font-semibold' : 'text-gray-600 hover:text-gray-900'
                                }`}
                                aria-label={`Navigate to ${item.label} section`}
                            >
                                {item.label}
                                <div className={`absolute -bottom-1 left-0 h-0.5 bg-green-600 transition-all duration-300 ${
                                    pathname === item.href ? 'w-full' : 'w-0 group-hover:w-full'
                                }`}></div>
                            </button>
                        ))}
                    </div>

                    {/* Get Started Button - Desktop */}
                    <div className="hidden lg:block">
                        <button
                            onClick={handleGetStarted}
                            className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-full font-semibold text-sm transition-all duration-300 hover:scale-105 hover:shadow-lg"
                        >
                            Get Started
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="lg:hidden ml-auto">
                        <button
                            onClick={toggleMenu}
                            className="text-gray-600 hover:text-gray-900 transition-colors duration-200 p-2 focus:outline-none"
                            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
                            aria-expanded={isMenuOpen}
                            aria-controls="mobile-menu"
                        >
                            {isMenuOpen ? (
                                <X className="w-6 h-6" aria-hidden="true" />
                            ) : (
                                <Menu className="w-6 h-6" aria-hidden="true" />
                            )}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                <div
                    id="mobile-menu"
                    className={`lg:hidden transition-all duration-300 ease-in-out ${isMenuOpen ? 'max-h-[calc(100vh-5rem)] opacity-100 overflow-y-auto' : 'max-h-0 opacity-0 overflow-hidden'
                        }`}
                    aria-hidden={!isMenuOpen}
                >
                    <div className="py-3 space-y-1 bg-white border-t border-gray-100 pb-6">
                        {navigationItems.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => handleNavigation(item.id)}
                                className={`block w-full text-left px-4 py-3 font-medium transition-colors duration-200 rounded-lg ${
                                    pathname === item.href
                                        ? 'text-green-600 bg-green-50 font-semibold'
                                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                                }`}
                                aria-label={`Navigate to ${item.label} section`}
                            >
                                {item.label}
                            </button>
                        ))}

                        {/* Get Started Button - Mobile */}
                        <div className="px-4 pt-3 pb-2">
                            <button
                                onClick={handleGetStarted}
                                className="w-full bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-full font-semibold text-sm transition-colors duration-200"
                            >
                                Get Started
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
} 