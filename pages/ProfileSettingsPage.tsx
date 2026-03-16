import React, { useState, useRef } from 'react';
import { TemplateIcon } from '../components/icons';

type Tab = 'profile' | 'notifications' | 'preferences';

const ProfileSettingsPage: React.FC = () => {
    const [activeTab, setActiveTab] = useState<Tab>('profile');
    const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [profileData, setProfileData] = useState({
        name: 'Orion',
        bio: 'Digital Painter',
        styles: 'Ethereal, Sci-Fi, Abstract',
        dribbble: 'https://dribbble.com/orion',
    });
    const [notificationSettings, setNotificationSettings] = useState({
        performanceAlerts: true,
        collaborationUpdates: true,
        quietHours: false,
    });

    const templates = {
        tech: { bio: 'Tech Innovator & Futurist', styles: 'Clean, Minimalist, Data-driven' },
        fashion: { bio: 'Fashion Designer & Stylist', styles: 'Bold, Avant-garde, Editorial' },
        food: { bio: 'Food Blogger & Recipe Developer', styles: 'Warm, Rustic, Appetizing' },
    };

    const mostUsedTemplate = {
        id: 'tech',
        name: 'Tech Innovator',
        description: 'For product launches, startups, and tech-focused content.'
    };

    const previouslyUsedTemplates = [
        { id: 'fashion', name: 'Fashion Designer' },
        { id: 'food', name: 'Food Blogger' },
    ];


    const applyTemplate = (template: keyof typeof templates) => {
        setProfileData(prev => ({
            ...prev,
            bio: templates[template].bio,
            styles: templates[template].styles,
        }));
    };

    const handleProfileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target;
        setProfileData(prev => ({ ...prev, [id]: value }));
    };

    const handleNotificationToggle = (setting: keyof typeof notificationSettings) => {
        setNotificationSettings(prev => ({
            ...prev,
            [setting]: !prev[setting],
        }));
    };

    const handleAvatarChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            setAvatarPreview(URL.createObjectURL(file));
        }
    };

    const handleAvatarButtonClick = () => {
        fileInputRef.current?.click();
    };
    
    const handleExitAccount = () => {
        if (window.confirm('Are you sure you want to permanently delete your account? This action cannot be undone.')) {
            alert('Account deletion initiated. (This is a simulation)');
            // In a real app, this would trigger an API call and likely redirect the user.
        }
    };

    const TabButton: React.FC<{ tabName: Tab; label: string }> = ({ tabName, label }) => (
        <button
            onClick={() => setActiveTab(tabName)}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${activeTab === tabName ? 'bg-brand-violet text-white' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'}`}
        >
            {label}
        </button>
    );

    const FormInput: React.FC<{ id: string, label: string, value: string, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void }> = ({ id, label, value, onChange }) => (
        <div>
            <label htmlFor={id} className="block text-sm font-medium text-gray-600 dark:text-gray-400">{label}</label>
            <input type="text" id={id} name={id} value={value} onChange={onChange} className="mt-1 block w-full bg-gray-50 dark:bg-gray-800 border-gray-300 dark:border-gray-700 rounded-md shadow-sm py-2 px-3 text-gray-900 dark:text-white focus:outline-none focus:ring-brand-cyan focus:border-brand-cyan" />
        </div>
    );

    const Toggle: React.FC<{ label: string; description: string; isChecked: boolean; onToggle: () => void; }> = ({ label, description, isChecked, onToggle }) => {
        const id = label.replace(/\s+/g, '-').toLowerCase();
        return (
            <div className="flex items-center justify-between py-2">
                <div>
                    <p className="font-medium text-gray-900 dark:text-white">{label}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{description}</p>
                </div>
                <label htmlFor={id} className="relative inline-flex items-center cursor-pointer">
                    <input 
                        type="checkbox" 
                        id={id} 
                        className="sr-only peer"
                        checked={isChecked}
                        onChange={onToggle}
                    />
                     <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-brand-magenta"></div>
                </label>
            </div>
        );
    };

    return (
        <div className="min-h-screen bg-gray-100 dark:bg-gray-800 p-8">
            <div className="container mx-auto max-w-4xl">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold font-display text-gray-900 dark:text-white">Profile & Settings</h1>
                    <p className="text-gray-600 dark:text-gray-400">Manage your creative identity and preferences.</p>
                </div>

                <div className="flex space-x-2 border-b border-gray-200 dark:border-gray-700 mb-8">
                    <TabButton tabName="profile" label="Profile" />
                    <TabButton tabName="notifications" label="Notifications" />
                    <TabButton tabName="preferences" label="Preferences" />
                </div>
                
                <div className="bg-white dark:bg-gray-900 p-8 rounded-lg shadow-md">
                    {activeTab === 'profile' && (
                        <div>
                            <div>
                                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Profile Templates</h2>
                                <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Speed up your setup by applying a pre-filled template.</p>
                                
                                <div>
                                    <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Most Used</h3>
                                    <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg border-2 border-brand-cyan/50 flex items-center justify-between">
                                        <div className="flex items-center gap-4">
                                            <TemplateIcon className="w-8 h-8 text-brand-cyan flex-shrink-0" />
                                            <div>
                                                <h4 className="font-semibold text-gray-900 dark:text-white">{mostUsedTemplate.name}</h4>
                                                <p className="text-sm text-gray-500 dark:text-gray-400">{mostUsedTemplate.description}</p>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => applyTemplate(mostUsedTemplate.id as keyof typeof templates)}
                                            className="px-4 py-2 bg-brand-violet text-white rounded-md text-sm font-medium hover:opacity-90 whitespace-nowrap"
                                        >
                                            Apply
                                        </button>
                                    </div>
                                </div>

                                <div className="mt-6">
                                    <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Previously Used</h3>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        {previouslyUsedTemplates.map(template => (
                                            <div key={template.id} className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg border border-gray-200 dark:border-gray-700 flex items-center justify-between">
                                                <div className="flex items-center gap-3">
                                                    <TemplateIcon className="w-6 h-6 text-gray-500 dark:text-gray-400" />
                                                    <h4 className="font-semibold text-gray-900 dark:text-white">{template.name}</h4>
                                                </div>
                                                <button
                                                    onClick={() => applyTemplate(template.id as keyof typeof templates)}
                                                    className="px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded-md text-sm font-medium hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200"
                                                >
                                                    Apply
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                            
                            <div className="space-y-6 border-t border-gray-200 dark:border-gray-700 pt-8 mt-8">
                                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Your creative identity</h2>
                                <div className="flex items-center space-x-4">
                                    <img src={avatarPreview || "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=100&auto=format&fit=crop"} alt="User avatar" className="w-20 h-20 rounded-full object-cover"/>
                                    <input 
                                        type="file" 
                                        ref={fileInputRef} 
                                        onChange={handleAvatarChange} 
                                        className="hidden" 
                                        accept="image/*"
                                    />
                                    <button onClick={handleAvatarButtonClick} className="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-md text-sm font-medium hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200">Change Avatar</button>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <FormInput id="name" label="Name" value={profileData.name} onChange={handleProfileChange} />
                                    <FormInput id="bio" label="Bio" value={profileData.bio} onChange={handleProfileChange} />
                                    <FormInput id="styles" label="Favorite Styles" value={profileData.styles} onChange={handleProfileChange} />
                                    <FormInput id="dribbble" label="Dribbble" value={profileData.dribbble} onChange={handleProfileChange} />
                                </div>
                                <button className="px-6 py-2 font-semibold text-white bg-brand-violet rounded-lg hover:opacity-90">Save Profile</button>
                            </div>

                            <div className="border-t border-gray-200 dark:border-gray-700 pt-8 mt-8">
                                <h2 className="text-xl font-bold text-red-600 dark:text-red-500">Account Management</h2>
                                <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 mb-4">
                                    This is a permanent action. Once you delete your account, all your campaigns, assets, and personal data will be removed forever.
                                </p>
                                <button
                                    onClick={handleExitAccount}
                                    className="px-6 py-2 font-semibold text-white bg-red-600 rounded-lg hover:bg-red-700 transition-colors"
                                >
                                    Exit Account
                                </button>
                            </div>
                        </div>
                    )}

                    {activeTab === 'notifications' && (
                        <div className="space-y-2 divide-y divide-gray-200 dark:divide-gray-700">
                             <h2 className="text-xl font-bold pb-2 text-gray-900 dark:text-white">Notification Settings</h2>
                             <Toggle 
                                label="Performance Alerts" 
                                description="Get notified when a campaign hits a new milestone."
                                isChecked={notificationSettings.performanceAlerts}
                                onToggle={() => handleNotificationToggle('performanceAlerts')}
                             />
                             <Toggle 
                                label="Collaboration Updates" 
                                description="Receive alerts when AI agents complete a task."
                                isChecked={notificationSettings.collaborationUpdates}
                                onToggle={() => handleNotificationToggle('collaborationUpdates')}
                             />
                             <Toggle 
                                label="Quiet Hours" 
                                description="Mute all notifications from 10 PM to 8 AM."
                                isChecked={notificationSettings.quietHours}
                                onToggle={() => handleNotificationToggle('quietHours')}
                             />
                             <div className="pt-6">
                                <button className="px-6 py-2 font-semibold text-white bg-brand-violet rounded-lg hover:opacity-90">Save Changes</button>
                             </div>
                        </div>
                    )}
                    
                     {activeTab === 'preferences' && (
                        <div className="space-y-6">
                             <h2 className="text-xl font-bold text-gray-900 dark:text-white">Studio Preferences</h2>
                             <div>
                                <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">Default AI Voice</label>
                                <div className="flex space-x-4">
                                     <button className="px-4 py-2 bg-brand-violet rounded-md text-white">Calm</button>
                                     <button className="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-md hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200">Professional</button>
                                     <button className="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-md hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200">Creative</button>
                                </div>
                             </div>
                             <button className="px-6 py-2 font-semibold text-white bg-brand-violet rounded-lg hover:opacity-90">Save Changes</button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProfileSettingsPage;