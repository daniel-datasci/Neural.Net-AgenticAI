
import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { BehanceIcon, InstagramIcon, LinkedInIcon, XIcon } from './icons';

const Footer: React.FC = () => {
    const footerRef = useRef<HTMLElement>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.unobserve(entry.target);
                }
            },
            {
                root: null,
                rootMargin: '0px',
                threshold: 0.1,
            }
        );

        const currentRef = footerRef.current;
        if (currentRef) {
            observer.observe(currentRef);
        }

        return () => {
            if (currentRef) {
                observer.unobserve(currentRef);
            }
        };
    }, []);

    return (
        <footer 
            ref={footerRef}
            className={`bg-gray-900 border-t border-gray-800 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
                    <div className="col-span-2 md:col-span-2">
                        <h2 className="text-2xl font-bold font-display text-transparent bg-clip-text bg-gradient-to-r from-brand-violet to-brand-magenta">Neural.Net</h2>
                        <p className="mt-2 text-gray-400 max-w-xs">Where creativity learns.</p>
                        <div className="flex space-x-4 mt-6">
                            <a href="#" className="text-gray-400 hover:text-brand-cyan"><BehanceIcon className="w-6 h-6" /></a>
                            <a href="#" className="text-gray-400 hover:text-brand-cyan"><InstagramIcon className="w-6 h-6" /></a>
                            <a href="#" className="text-gray-400 hover:text-brand-cyan"><LinkedInIcon className="w-6 h-6" /></a>
                            <a href="#" className="text-gray-400 hover:text-brand-cyan"><XIcon className="w-6 h-6" /></a>
                        </div>
                    </div>
                    <div>
                        <h3 className="text-sm font-semibold text-gray-200 tracking-wider uppercase">Product</h3>
                        <ul className="mt-4 space-y-2">
                            <li><Link to="/product" className="text-base text-gray-400 hover:text-white">Studio Overview</Link></li>
                            <li><Link to="/how-it-works" className="text-base text-gray-400 hover:text-white">How It Works</Link></li>
                            <li><Link to="/pricing" className="text-base text-gray-400 hover:text-white">Pricing</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-sm font-semibold text-gray-200 tracking-wider uppercase">Company</h3>
                        <ul className="mt-4 space-y-2">
                            <li><Link to="/about" className="text-base text-gray-400 hover:text-white">About Us</Link></li>
                            <li><Link to="/blog" className="text-base text-gray-400 hover:text-white">Blog</Link></li>
                            <li><Link to="/contact" className="text-base text-gray-400 hover:text-white">Contact</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-sm font-semibold text-gray-200 tracking-wider uppercase">Legal</h3>
                        <ul className="mt-4 space-y-2">
                            <li><a href="#" className="text-base text-gray-400 hover:text-white">Terms of Service</a></li>
                            <li><a href="#" className="text-base text-gray-400 hover:text-white">Privacy Policy</a></li>
                        </ul>
                    </div>
                </div>
                <div className="mt-8 border-t border-gray-800 pt-8 text-center text-gray-500">
                    <p>&copy; {new Date().getFullYear()} Neural.Net. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;