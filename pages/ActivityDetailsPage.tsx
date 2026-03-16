import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { fakeActivities, workflowMock, asciiDiagram } from '../data/mockData';

const WorkflowStep: React.FC<typeof workflowMock[0]> = ({ agent, status, duration, output }) => {
    const isWarning = status.startsWith('⚠');
    const isSuccess = status.startsWith('✔');
    
    const getStatusColor = () => {
        if (isWarning) return 'text-yellow-400 border-yellow-500';
        if (isSuccess) return 'text-green-400 border-green-500';
        return 'text-gray-400 border-gray-500';
    };

    return (
        <li className="mb-4 ml-6">
            <span className={`absolute flex items-center justify-center w-6 h-6 rounded-full -left-3 ring-8 ring-gray-100 dark:ring-gray-800 ${getStatusColor()}`}>
                {isWarning ? '⚠' : isSuccess ? '✔' : '•'}
            </span>
            <div className="p-4 bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-gray-900 dark:text-white">{agent}</h3>
                    <span className="text-sm font-normal text-gray-500 dark:text-gray-400">{duration}</span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-300">{output}</p>
            </div>
        </li>
    );
};


const ActivityDetailsPage: React.FC = () => {
    const { campaignId } = useParams();
    const campaign = fakeActivities.find(c => c.id === campaignId);

    if (!campaign) {
        return (
            <div className="min-h-screen bg-gray-100 dark:bg-gray-800 p-8 text-center">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Campaign not found.</h1>
                <Link to="/dashboard" className="mt-4 inline-block text-brand-cyan hover:underline">&larr; Back to Dashboard</Link>
            </div>
        );
    }
    
    return (
        <div className="min-h-screen bg-gray-100 dark:bg-gray-800 p-4 sm:p-8">
            <div className="container mx-auto">
                <div className="mb-8">
                    <Link to="/dashboard" className="text-sm text-brand-cyan hover:underline">&larr; Back to Dashboard</Link>
                    <h1 className="text-4xl font-bold font-display text-gray-900 dark:text-white mt-2">{campaign.product}</h1>
                    <p className="text-gray-500 dark:text-gray-400">{campaign.platform} &bull; Tone: {campaign.tone}</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column: Images & Diagram */}
                    <div className="lg:col-span-1 space-y-8">
                         <div>
                            <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Generated Images</h2>
                            <div className="grid grid-cols-2 gap-4">
                                {campaign.images.map((img, index) => (
                                    <img key={index} src={img} alt={`Generated image ${index + 1}`} className="rounded-lg shadow-md object-cover aspect-square" />
                                ))}
                            </div>
                        </div>
                        <div>
                            <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Agentic Workflow</h2>
                            <div className="bg-gray-900 text-green-400 font-mono text-xs p-4 rounded-lg overflow-x-auto">
                                <pre>{asciiDiagram}</pre>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Workflow Log */}
                    <div className="lg:col-span-2">
                        <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Workflow Log</h2>
                        <ol className="relative border-l border-gray-200 dark:border-gray-700">
                            {workflowMock.map((step, index) => (
                                <WorkflowStep key={index} {...step} />
                            ))}
                        </ol>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ActivityDetailsPage;
