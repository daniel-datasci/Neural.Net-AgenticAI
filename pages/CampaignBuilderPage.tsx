import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { InfoIcon } from '../components/icons';

interface CampaignDraft {
    campaignName: string;
    goal: string;
    tone: string;
    audience: string;
}

const templates = [
  {
    icon: '🚀',
    title: 'Product Launch Blitz',
    description: 'Generate social media posts, ad copy, and visuals for a new product.',
    formData: {
      campaignName: 'New Product Launch',
      goal: 'Drive Product Sales',
      tone: 'Exciting, innovative, and urgent',
      audience: 'Early adopters and existing customers',
    },
  },
  {
    icon: '📣',
    title: 'Brand Awareness Push',
    description: 'Create engaging content to introduce your brand to a wider audience.',
    formData: {
        campaignName: 'Brand Awareness Initiative',
        goal: 'Increase Brand Awareness',
        tone: 'Authentic, engaging, and informative',
        audience: 'A broad audience unfamiliar with our brand',
    }
  },
  {
    icon: '🏷️',
    title: 'Seasonal Sale Event',
    description: 'Design a full campaign for your next big sale, from emails to social stories.',
    formData: {
        campaignName: 'Seasonal Sale Campaign',
        goal: 'Drive Product Sales',
        tone: 'Promotional, festive, and time-sensitive',
        audience: 'Bargain hunters and loyal customers',
    }
  },
  {
    icon: '🗓️',
    title: 'Event Promotion',
    description: 'Announce your next webinar, workshop, or conference with compelling assets.',
    formData: {
        campaignName: 'Upcoming Event Promo',
        goal: 'Promote an Event',
        tone: 'Informative, exciting, and professional',
        audience: 'Industry professionals and interested individuals',
    }
  },
  {
    icon: '📝',
    title: 'Content Feature',
    description: 'Promote your latest blog post, case study, or whitepaper across channels.',
    formData: {
        campaignName: 'New Content Feature',
        goal: 'Drive traffic to content',
        tone: 'Insightful, engaging, and authoritative',
        audience: 'Followers and industry peers',
    }
  },
  {
    icon: '🧑‍💼',
    title: 'Hiring Campaign',
    description: 'Attract top talent with a campaign that showcases your company culture.',
    formData: {
        campaignName: 'Hiring: Join Our Team',
        goal: 'Attract job applicants',
        tone: 'Inspiring, professional, and welcoming',
        audience: 'Qualified professionals in our field',
    }
  },
];


const CampaignBuilderPage: React.FC = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState<CampaignDraft>({
        campaignName: '',
        goal: 'Increase Brand Awareness',
        tone: '',
        audience: '',
    });
    const [showSaveConfirmation, setShowSaveConfirmation] = useState(false);
    const [errors, setErrors] = useState<{ campaignName?: string }>({});

    const TONE_MAX_LENGTH = 150;
    const AUDIENCE_MAX_LENGTH = 150;

    useEffect(() => {
        const savedDraft = localStorage.getItem('campaignDraft');
        if (savedDraft) {
            setFormData(JSON.parse(savedDraft));
        }
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
         if (name === 'campaignName' && value.trim() !== '') {
            setErrors(prev => ({ ...prev, campaignName: undefined }));
        }
    };

    const handleSaveDraft = () => {
        localStorage.setItem('campaignDraft', JSON.stringify(formData));
        setShowSaveConfirmation(true);
        setTimeout(() => {
            setShowSaveConfirmation(false);
        }, 3000);
    };

    const validateForm = () => {
        const newErrors: { campaignName?: string } = {};
        if (!formData.campaignName.trim()) {
            newErrors.campaignName = 'Campaign Name is required.';
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!validateForm()) {
            return;
        }
        // Clear draft on successful submission
        localStorage.removeItem('campaignDraft');
        // On submission, navigate to the AI workspace
        navigate('/workspace');
    };

    const handleTemplateClick = (templateFormData: Partial<CampaignDraft>) => {
        setFormData(prev => ({ ...prev, ...templateFormData }));
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-800 p-4">
            <div className="w-full max-w-4xl mx-auto">
                <div className="mb-4">
                    <Link to="/dashboard" className="inline-flex items-center text-sm font-semibold text-brand-cyan hover:underline">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                        Back to Dashboard
                    </Link>
                </div>
                <div className="text-center mb-10">
                    <h1 className="text-4xl font-bold font-display text-gray-900 dark:text-white">Create a New Campaign</h1>
                    <p className="text-gray-600 dark:text-gray-400 mt-2">Start with a proven template or build your own brief from scratch.</p>
                </div>

                <div className="mb-12">
                    <h2 className="text-xl font-bold text-left text-gray-900 dark:text-white mb-4">Start from a Template</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {templates.map((template) => (
                            <div
                                key={template.title}
                                onClick={() => handleTemplateClick(template.formData)}
                                className="bg-white dark:bg-[#111827] p-6 rounded-xl text-center cursor-pointer border border-gray-200 dark:border-gray-700 hover:border-brand-cyan transition-all duration-300 transform hover:-translate-y-1 shadow-sm hover:shadow-lg hover:shadow-brand-cyan/10"
                            >
                                <span className="text-5xl" role="img" aria-label={`${template.title} icon`}>{template.icon}</span>
                                <h3 className="text-lg font-bold mt-4 text-gray-900 dark:text-white">{template.title}</h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 h-20">{template.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
                
                <div className="bg-white dark:bg-gray-900 p-8 rounded-lg shadow-2xl">
                    <h2 className="text-2xl font-bold font-display text-gray-900 dark:text-white mb-6">Or, build from scratch</h2>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="campaign-name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Campaign Name</label>
                            <input
                                type="text"
                                id="campaign-name"
                                name="campaignName"
                                placeholder="e.g., 'Equinox Summer Sale'"
                                className={`block w-full bg-gray-50 dark:bg-gray-700 rounded-md shadow-sm py-2 px-3 text-gray-900 dark:text-white focus:outline-none focus:ring-brand-cyan focus:border-brand-cyan ${errors.campaignName ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'}`}
                                value={formData.campaignName}
                                onChange={handleChange}
                            />
                             {errors.campaignName && <p className="text-red-500 text-xs mt-1">{errors.campaignName}</p>}
                        </div>
                        
                        <div>
                             <label htmlFor="goal" className="flex items-center text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                Primary Goal
                                <div className="relative group ml-1.5">
                                    <InfoIcon className="w-4 h-4 text-gray-400 dark:text-gray-500" />
                                    <div className="absolute bottom-full mb-2 w-60 bg-gray-800 text-white text-xs rounded py-1 px-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-10 -translate-x-1/2 left-1/2">
                                        This helps the AI understand the main objective. Examples: driving sales, increasing brand recognition, or promoting an event.
                                        <svg className="absolute text-gray-800 h-2 w-full left-0 top-full" x="0px" y="0px" viewBox="0 0 255 255"><polygon className="fill-current" points="0,0 127.5,127.5 255,0"/></svg>
                                    </div>
                                </div>
                            </label>
                            <select
                                id="goal"
                                name="goal"
                                className="block w-full bg-gray-50 dark:bg-gray-700 border-gray-300 dark:border-gray-600 rounded-md shadow-sm py-2 px-3 text-gray-900 dark:text-white focus:outline-none focus:ring-brand-cyan focus:border-brand-cyan"
                                value={formData.goal}
                                onChange={handleChange}
                            >
                                <option>Increase Brand Awareness</option>
                                <option>Drive Product Sales</option>
                                <option>Announce a New Feature</option>
                                <option>Promote an Event</option>
                                <option>Drive traffic to content</option>
                                <option>Attract job applicants</option>
                            </select>
                        </div>

                        <div>
                            <label htmlFor="tone" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Desired Tone</label>
                            <input
                                type="text"
                                id="tone"
                                name="tone"
                                placeholder="e.g., 'Energetic, futuristic, and bold'"
                                className="block w-full bg-gray-50 dark:bg-gray-700 border-gray-300 dark:border-gray-600 rounded-md shadow-sm py-2 px-3 text-gray-900 dark:text-white focus:outline-none focus:ring-brand-cyan focus:border-brand-cyan"
                                value={formData.tone}
                                onChange={handleChange}
                                maxLength={TONE_MAX_LENGTH}
                            />
                            <p className="text-right text-xs text-gray-500 dark:text-gray-400 mt-1">
                                {formData.tone.length} / {TONE_MAX_LENGTH}
                            </p>
                        </div>
                        
                        <div>
                            <label htmlFor="audience" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Target Audience</label>
                             <input
                                type="text"
                                id="audience"
                                name="audience"
                                placeholder="e.g., 'Tech enthusiasts, ages 18-30'"
                                className="block w-full bg-gray-50 dark:bg-gray-700 border-gray-300 dark:border-gray-600 rounded-md shadow-sm py-2 px-3 text-gray-900 dark:text-white focus:outline-none focus:ring-brand-cyan focus:border-brand-cyan"
                                value={formData.audience}
                                onChange={handleChange}
                                maxLength={AUDIENCE_MAX_LENGTH}
                            />
                            <p className="text-right text-xs text-gray-500 dark:text-gray-400 mt-1">
                                {formData.audience.length} / {AUDIENCE_MAX_LENGTH}
                            </p>
                        </div>


                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Brand Kit (Optional)</label>
                            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 dark:border-gray-600 border-dashed rounded-md">
                                <div className="space-y-1 text-center">
                                    <svg className="mx-auto h-12 w-12 text-gray-400 dark:text-gray-500" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                                        <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                    <div className="flex text-sm text-gray-600 dark:text-gray-400">
                                        <label htmlFor="file-upload" className="relative cursor-pointer bg-white dark:bg-gray-800 rounded-md font-medium text-brand-cyan hover:text-brand-magenta focus-within:outline-none">
                                            <span>Upload logo, colors, tagline</span>
                                            <input id="file-upload" name="file-upload" type="file" className="sr-only" />
                                        </label>
                                    </div>
                                    <p className="text-xs text-gray-500 dark:text-gray-500">ZIP, PDF, or image files up to 10MB</p>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 items-center">
                            <button type="submit" className="w-full py-3 px-4 text-lg font-semibold text-white bg-gradient-to-r from-brand-violet to-brand-magenta rounded-lg shadow-lg hover:opacity-90 transition-opacity duration-300">
                                Generate Concepts
                            </button>
                            <button
                                type="button"
                                onClick={handleSaveDraft}
                                className="w-full sm:w-auto px-6 py-3 text-lg font-semibold text-gray-700 dark:text-gray-200 bg-gray-200 dark:bg-gray-700 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                            >
                                Save Draft
                            </button>
                        </div>
                         {showSaveConfirmation && (
                            <p className="text-center text-sm text-green-500 dark:text-green-400">
                                Draft saved successfully!
                            </p>
                        )}
                    </form>
                </div>
            </div>
        </div>
    );
};

export default CampaignBuilderPage;