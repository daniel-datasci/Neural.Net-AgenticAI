

import React from 'react';
import { Link } from 'react-router-dom';
import { fakeAnalytics, fakeCampaigns, fakeQuote } from '../data/mockData';
import { DuplicateIcon } from '../components/icons';

const StatCard: React.FC<{ title: string; value: string | number; }> = ({ title, value }) => (
    <div className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow-md border border-gray-200 dark:border-gray-800">
        <p className="text-sm text-gray-500 dark:text-gray-400 uppercase tracking-wider">{title}</p>
        <p className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-brand-violet to-brand-cyan mt-1">{value}</p>
    </div>
);

type CampaignStatus = 'Completed' | 'Generating' | 'Draft';

interface Campaign {
    id: string;
    name: string;
    lastUpdated: string;
    status: CampaignStatus;
}

const StatusBadge: React.FC<{ status: CampaignStatus }> = ({ status }) => {
    const baseClasses = 'px-2.5 py-0.5 text-xs font-medium rounded-full inline-block';
    const statusClasses = {
        Completed: 'bg-green-100 dark:bg-green-500/20 text-green-800 dark:text-green-300',
        Generating: 'bg-blue-100 dark:bg-blue-500/20 text-blue-800 dark:text-blue-300',
        Draft: 'bg-gray-100 dark:bg-gray-700/50 text-gray-800 dark:text-gray-300',
    };
    return <span className={`${baseClasses} ${statusClasses[status]}`}>{status}</span>;
};

const CampaignCard: React.FC<{ campaign: Campaign }> = ({ campaign }) => {
    return (
        <div className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow-md border border-gray-200 dark:border-gray-800 flex flex-col justify-between space-y-4">
            <div>
                <div className="flex justify-between items-start">
                    <h3 className="font-bold text-lg text-gray-900 dark:text-white mr-2">{campaign.name}</h3>
                    <StatusBadge status={campaign.status} />
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Last updated: {campaign.lastUpdated}</p>
            </div>
            <div className="flex items-center space-x-2">
                <Link to={`/workspace/${campaign.id}`} className="flex-1 text-center px-4 py-2.5 text-sm font-semibold text-white bg-gray-800 hover:bg-gray-700 rounded-md transition-colors">
                    View Workspace
                </Link>
                <button className="p-2.5 text-gray-400 bg-gray-800 hover:bg-gray-700 rounded-md transition-colors" aria-label="Duplicate campaign">
                    <DuplicateIcon className="w-5 h-5 text-white" />
                </button>
            </div>
        </div>
    );
};

const DashboardPage: React.FC = () => {
    return (
        <div className="min-h-screen bg-gray-100 dark:bg-gray-800 p-4 sm:p-8">
            <div className="container mx-auto">
                 <div className="mb-4">
                    <Link to="/" className="inline-flex items-center text-sm font-semibold text-brand-cyan hover:underline">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                        Back to Home
                    </Link>
                </div>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold font-display text-gray-900 dark:text-white">Your Studio Dashboard</h1>
                        <p className="text-gray-600 dark:text-gray-400 mt-1 italic text-brand-magenta">{fakeQuote}</p>
                    </div>
                    <Link to="/campaign-builder" className="mt-4 sm:mt-0 px-6 py-2 font-semibold text-white bg-gradient-to-r from-brand-violet to-brand-magenta rounded-lg shadow-lg hover:scale-105 transform transition-transform">
                        New Campaign
                    </Link>
                </div>
                
                {/* Analytics Stats */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6 mb-8">
                    <StatCard title="Total Campaigns" value={fakeAnalytics.totalCampaigns} />
                    <StatCard title="Images Generated" value={fakeAnalytics.totalImagesGenerated} />
                    <StatCard title="Avg. Gen Time" value={fakeAnalytics.averageGenerationTime} />
                    <StatCard title="Brand Compliance" value={fakeAnalytics.brandComplianceScore} />
                    <StatCard title="Legal Clearance" value={fakeAnalytics.legalClearanceRate} />
                    <StatCard title="Active Users" value={fakeAnalytics.activeUsers} />
                </div>
                
                <div className="border-b border-gray-200 dark:border-gray-700 my-8"></div>

                {/* Recent Campaigns */}
                <div>
                    <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Recent Campaigns</h2>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {fakeCampaigns.map(campaign => (
                            <CampaignCard key={campaign.id} campaign={campaign} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashboardPage;