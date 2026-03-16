import React from 'react';

const ChartCard: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow-md">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">{title}</h3>
        <div>{children}</div>
    </div>
);

const StatCard: React.FC<{ title: string; value: string; change?: string; isPositive?: boolean }> = ({ title, value, change, isPositive }) => (
    <div className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow-md">
        <p className="text-sm text-gray-500 dark:text-gray-400">{title}</p>
        <p className="text-3xl font-bold text-gray-900 dark:text-white mt-1">{value}</p>
        {change && (
            <p className={`text-sm mt-1 ${isPositive ? 'text-green-500 dark:text-green-400' : 'text-red-500 dark:text-red-400'}`}>
                {change} vs last campaign
            </p>
        )}
    </div>
);

const AnalyticsPage: React.FC = () => {
    return (
        <div className="min-h-screen bg-gray-100 dark:bg-gray-800 p-8">
            <div className="container mx-auto">
                 <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold font-display text-gray-900 dark:text-white">See what resonates.</h1>
                        <p className="text-gray-600 dark:text-gray-400">Analytics for 'Oceanic Dreams' Campaign</p>
                    </div>
                    <button className="px-6 py-2 font-semibold text-white bg-gradient-to-r from-brand-violet to-brand-magenta rounded-lg shadow-lg hover:scale-105 transform transition-transform">
                        Optimize Next Campaign
                    </button>
                </div>
                
                {/* Stat Cards */}
                <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Overall Performance</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <StatCard title="Total Engagement" value="1.2M" change="+15.2%" isPositive={true} />
                    <StatCard title="Conversion Rate" value="4.8%" change="+0.5%" isPositive={true} />
                    <StatCard title="Top Performing Tone" value="Ethereal" />
                </div>
                
                <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Email Campaign Analytics</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <StatCard title="Email Open Rate" value="45.3%" change="+3.1%" isPositive={true} />
                    <StatCard title="Click-Through Rate" value="8.2%" change="+1.8%" isPositive={true} />
                    <StatCard title="Unsubscribe Rate" value="0.2%" change="-0.1%" isPositive={true} />
                </div>

                {/* Charts */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <ChartCard title="Engagement by Tone">
                        <div className="space-y-3">
                            <div className="flex items-center">
                                <span className="w-24 text-gray-600 dark:text-gray-400">Ethereal</span>
                                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4">
                                    <div className="bg-brand-cyan h-4 rounded-full" style={{ width: '75%' }}></div>
                                </div>
                            </div>
                            <div className="flex items-center">
                                <span className="w-24 text-gray-600 dark:text-gray-400">Bold</span>
                                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4">
                                    <div className="bg-brand-magenta h-4 rounded-full" style={{ width: '50%' }}></div>
                                </div>
                            </div>
                            <div className="flex items-center">
                                <span className="w-24 text-gray-600 dark:text-gray-400">Minimalist</span>
                                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4">
                                    <div className="bg-brand-violet h-4 rounded-full" style={{ width: '30%' }}></div>
                                </div>
                            </div>
                        </div>
                    </ChartCard>

                    <ChartCard title="Top Visuals by Clicks">
                         <div className="flex space-x-4">
                            <img src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=200&h=150&auto=format&fit=crop" alt="Top visual 1" className="rounded-md w-1/3" />
                            <img src="https://images.unsplash.com/photo-1516110833944-766d0b6451a8?q=80&w=200&h=150&auto=format&fit=crop" alt="Top visual 2" className="rounded-md w-1/3" />
                            <img src="https://images.unsplash.com/photo-1531297484001-80022131f5a1?q=80&w=200&h=150&auto=format&fit=crop" alt="Top visual 3" className="rounded-md w-1/3" />
                        </div>
                    </ChartCard>
                    
                    <div className="lg:col-span-2">
                        <ChartCard title="Audience Insights">
                            <p className="text-gray-600 dark:text-gray-400">Your campaign resonated most strongly with <span className="text-gray-900 dark:text-white font-semibold">Urban Millennials</span> interested in <span className="text-gray-900 dark:text-white font-semibold">sustainable tech</span> and <span className="text-gray-900 dark:text-white font-semibold">digital art</span>.</p>
                        </ChartCard>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AnalyticsPage;