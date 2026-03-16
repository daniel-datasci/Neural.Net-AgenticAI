import React, { useState } from 'react';
import { CheckIcon } from '../components/icons';

const AssetCard: React.FC<{ title: string; type: string; imageUrl: string; isSelected: boolean; onSelect: () => void; }> = ({ title, type, imageUrl, isSelected, onSelect }) => (
    <div 
        className={`bg-white dark:bg-gray-800 rounded-lg overflow-hidden group shadow-md border-2 transition-all duration-200 cursor-pointer ${isSelected ? 'border-brand-violet' : 'border-gray-200 dark:border-gray-700 hover:border-brand-cyan/50'}`}
        onClick={onSelect}
    >
        <div className="relative">
            <img src={imageUrl} alt={title} className="w-full h-48 object-cover" />
            {isSelected && (
                <div className="absolute inset-0 bg-brand-violet/60 flex items-center justify-center">
                    <CheckIcon className="w-12 h-12 text-white" />
                </div>
            )}
        </div>
        <div className="p-4">
            <h3 className="font-semibold text-gray-900 dark:text-white truncate">{title}</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">{type}</p>
        </div>
    </div>
);

const ReviewExportPage: React.FC = () => {
    // Mock Data
    const finalAssets = [
        { id: 1, title: 'Main Poster - Landscape', type: 'JPEG Image', imageUrl: 'https://images.unsplash.com/photo-1619482181514-9378c4146a78?q=80&w=400&h=300&auto=format&fit=crop' },
        { id: 2, title: 'Main Poster - Portrait', type: 'JPEG Image', imageUrl: 'https://images.unsplash.com/photo-1604135319892-684260a9f6ac?q=80&w=300&h=400&auto=format&fit=crop' },
        { id: 3, title: 'Social Media Ad - Square', type: 'MP4 Video', imageUrl: 'https://images.unsplash.com/photo-1599292243440-65989e5a8894?q=80&w=400&h=400&auto=format&fit=crop' },
        { id: 4, title: 'Instagram Story', type: 'MP4 Video', imageUrl: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=300&h=500&auto=format&fit=crop' },
        { id: 5, title: 'Website Banner', type: 'PNG Image', imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=600&h=200&auto=format&fit=crop' },
        { id: 6, title: 'Brand Copy Deck', type: 'PDF Document', imageUrl: 'https://images.unsplash.com/photo-1456325504444-85262a4d35e5?q=80&w=400&h=300&auto=format&fit=crop' },
        { id: 7, title: 'Email Template A', type: 'HTML Document', imageUrl: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?q=80&w=400&h=300&auto=format&fit=crop' },
        { id: 8, title: 'Email Template B', type: 'HTML Document', imageUrl: 'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?q=80&w=400&h=300&auto=format&fit=crop' },
    ];
    
    const [selectedAssets, setSelectedAssets] = useState<number[]>([]);

    const handleSelectAsset = (id: number) => {
        setSelectedAssets(prev => 
            prev.includes(id) 
                ? prev.filter(assetId => assetId !== id) 
                : [...prev, id]
        );
    };

    const handleBulkExport = () => {
        if (selectedAssets.length === 0) {
            alert("Please select at least one asset to export.");
            return;
        }
        const selectedAssetTitles = finalAssets
            .filter(asset => selectedAssets.includes(asset.id))
            .map(asset => asset.title)
            .join('\n - ');
        alert(`Exporting ${selectedAssets.length} assets as a ZIP file:\n - ${selectedAssetTitles}`);
    };

    return (
        <div className="min-h-screen bg-gray-100 dark:bg-gray-800 p-8">
            <div className="container mx-auto">
                 <div className="text-center mb-8">
                    <h1 className="text-4xl font-bold font-display text-gray-900 dark:text-white">Finalize your campaign.</h1>
                    <p className="text-gray-600 dark:text-gray-400 mt-2">Select assets to download, publish directly, or duplicate for a new variation.</p>
                </div>
                
                <div className="flex justify-center space-x-4 mb-10">
                    <button 
                        onClick={handleBulkExport}
                        disabled={selectedAssets.length === 0}
                        className="px-6 py-2 font-semibold text-white bg-green-600 rounded-lg shadow-lg hover:bg-green-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
                    >
                        Download Selected ({selectedAssets.length})
                    </button>
                    <button className="px-6 py-2 font-semibold text-white bg-blue-600 rounded-lg shadow-lg hover:bg-blue-700 transition-colors">Publish to Socials</button>
                    <button className="px-6 py-2 font-semibold text-gray-800 dark:text-white bg-gray-200 dark:bg-gray-600 rounded-lg shadow-lg hover:bg-gray-300 dark:hover:bg-gray-700 transition-colors">Duplicate Campaign</button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {finalAssets.map(asset => (
                        <AssetCard 
                            key={asset.id} 
                            {...asset} 
                            isSelected={selectedAssets.includes(asset.id)}
                            onSelect={() => handleSelectAsset(asset.id)}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ReviewExportPage;