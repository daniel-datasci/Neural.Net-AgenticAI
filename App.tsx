

import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';

import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ProductPage from './pages/ProductPage';
import HowItWorksPage from './pages/HowItWorksPage';
import PricingPage from './pages/PricingPage';
import ContactPage from './pages/ContactPage';
import BlogPage from './pages/BlogPage';
import BlogPostPage from './pages/BlogPostPage';
import AuthPage from './pages/AuthPage';
import DashboardPage from './pages/DashboardPage';
import CampaignBuilderPage from './pages/CampaignBuilderPage';
import WorkspacePage from './pages/WorkspacePage';
import ReviewExportPage from './pages/ReviewExportPage';
import AnalyticsPage from './pages/AnalyticsPage';
import ProfileSettingsPage from './pages/ProfileSettingsPage';
import Header from './components/Header';
import Footer from './components/Footer';
import ActivityDetailsPage from './pages/ActivityDetailsPage';

const App: React.FC = () => {
    const [isDarkMode, setIsDarkMode] = useState(() => {
        // The initial theme is set by a script in index.html to prevent FOUC.
        // This state initializer should be in sync with that logic.
        return document.documentElement.classList.contains('dark');
    });
    const location = useLocation();

    useEffect(() => {
        if (isDarkMode) {
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        }
    }, [isDarkMode]);

    const isAppPage = location.pathname.startsWith('/dashboard') ||
                      location.pathname.startsWith('/campaign-builder') ||
                      location.pathname.startsWith('/campaign/') ||
                      location.pathname.startsWith('/workspace') ||
                      location.pathname.startsWith('/review-export') ||
                      location.pathname.startsWith('/analytics') ||
                      location.pathname.startsWith('/profile');

    return (
        <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-sans transition-colors duration-300">
            {!isAppPage && <Header isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />}
            <main>
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/product" element={<ProductPage />} />
                    <Route path="/how-it-works" element={<HowItWorksPage />} />
                    <Route path="/pricing" element={<PricingPage />} />
                    <Route path="/contact" element={<ContactPage />} />
                    <Route path="/blog" element={<BlogPage />} />
                    <Route path="/blog/:slug" element={<BlogPostPage />} />
                    <Route path="/login" element={<AuthPage initialMode="login" />} />
                    <Route path="/signup" element={<AuthPage initialMode="signup" />} />
                    
                    {/* App Routes */}
                    <Route path="/dashboard" element={<DashboardPage />} />
                    <Route path="/campaign/:campaignId" element={<ActivityDetailsPage />} />
                    <Route path="/campaign-builder" element={<CampaignBuilderPage />} />
                    <Route path="/workspace" element={<WorkspacePage />} />
                    <Route path="/workspace/:campaignId" element={<WorkspacePage />} />
                    <Route path="/review-export" element={<ReviewExportPage />} />
                    <Route path="/analytics" element={<AnalyticsPage />} />
                    <Route path="/profile" element={<ProfileSettingsPage />} />
                </Routes>
            </main>
            {!isAppPage && <Footer />}
        </div>
    );
};

export default App;