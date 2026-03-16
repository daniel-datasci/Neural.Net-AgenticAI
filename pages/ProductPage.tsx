
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { asciiDiagram } from '../data/mockData';
import { GoogleGenAI, Modality } from '@google/genai';

const ModuleCard: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="p-6 bg-white dark:bg-gray-800/50 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-brand-cyan/70 transition-colors duration-300">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white font-display">{title}</h3>
        <p className="mt-2 text-gray-600 dark:text-gray-400">{children}</p>
    </div>
);

const StepCard: React.FC<{ number: string; title: string; caption: string }> = ({ number, title, caption }) => (
    <div className="flex-shrink-0 w-64 text-center p-4">
        <div className="mx-auto w-16 h-16 rounded-full border-2 border-brand-violet flex items-center justify-center text-2xl font-bold text-brand-magenta mb-4">{number}</div>
        <h4 className="font-semibold text-gray-900 dark:text-white">{title}</h4>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">"{caption}"</p>
    </div>
);


function ProductPage() {
    const [prompt, setPrompt] = useState('A futuristic, neon-lit city street at night, with flying cars.');
    const [imageUrl, setImageUrl] = useState('https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?q=80&w=800&auto=format&fit=crop');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleGenerateImage = async () => {
        if (!prompt.trim()) {
            setError('Please enter a prompt.');
            return;
        }
        setIsLoading(true);
        setError(null);

        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash-image',
                contents: {
                    parts: [{ text: prompt }],
                },
                config: {
                    responseModalities: [Modality.IMAGE],
                },
            });

            let generatedImage = false;
            if (response.candidates && response.candidates.length > 0) {
                for (const part of response.candidates[0].content.parts) {
                    if (part.inlineData) {
                        const base64ImageBytes: string = part.inlineData.data;
                        const dataUrl = `data:${part.inlineData.mimeType};base64,${base64ImageBytes}`;
                        setImageUrl(dataUrl);
                        generatedImage = true;
                        break;
                    }
                }
            }

            if (!generatedImage) {
                 setError('The model did not return an image. Please try a different prompt.');
            }

        } catch (e) {
            console.error(e);
            setError('Failed to generate image. Please try again later.');
        } finally {
            setIsLoading(false);
        }
    };
    
    const LoadingSpinner: React.FC = () => (
        <div className="text-center">
            <svg className="animate-spin h-10 w-10 text-brand-cyan mx-auto" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <p className="mt-2 text-gray-500 dark:text-gray-400">Generating...</p>
        </div>
    );
    
    return (
        <div>
            {/* Hero */}
            <section className="py-24 sm:py-32 text-center dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-5xl md:text-6xl font-extrabold font-display text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-brand-cyan dark:from-white dark:to-brand-cyan">
                        Meet your AI Creative Studio.
                    </h1>
                    <p className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-gray-600 dark:text-gray-300">
                        From idea to impact — Neural.Net lets you brief, co-create, refine, and publish campaigns that resonate.
                    </p>
                    <div className="mt-10">
                        <Link to="/signup" className="px-8 py-3 text-lg font-semibold text-white bg-gradient-to-r from-brand-violet to-brand-magenta rounded-lg shadow-lg hover:scale-105 transform transition-transform duration-300">
                            Try the Studio
                        </Link>
                    </div>
                </div>
            </section>

            {/* Module Overview */}
            <section className="py-20 sm:py-24">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-center mb-12 font-display dark:text-white">Your Complete Creative Toolkit</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                        <ModuleCard title="Campaign Composer">Turns your creative brief into 10 campaign variations — ready for review.</ModuleCard>
                        <ModuleCard title="Brand Kit Upload">Ingests your logo, fonts, and palette so AI designs in your voice.</ModuleCard>
                        <ModuleCard title="AI Workspace">A dynamic chat where Writer and Designer Agents co-create.</ModuleCard>
                        <ModuleCard title="Review & Export">Approve final versions and export for social, print, or web.</ModuleCard>
                    </div>
                </div>
            </section>
            
            {/* Demo Flow */}
            <section className="py-20 sm:py-24 bg-gray-50 dark:bg-gray-900/50 overflow-hidden">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-center mb-12 font-display dark:text-white">A Seamless Creative Flow</h2>
                    <div className="relative flex justify-center">
                        <div className="absolute top-1/2 -translate-y-1/2 w-full h-0.5 bg-gray-300 dark:bg-gray-700"></div>
                        <div className="relative flex justify-between w-full max-w-5xl">
                             <StepCard number="1" title="Enter Brief" caption="Your thoughts become visuals." />
                             <StepCard number="2" title="AI Generates" caption="Your words spark motion." />
                             <StepCard number="3" title="Give Feedback" caption="Refine and perfect." />
                             <StepCard number="4" title="Publish" caption="Launch your vision." />
                        </div>
                    </div>
                </div>
            </section>

            {/* Feature Deep Dive */}
            <section className="py-20 sm:py-24">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white font-display">Text Prompt → Visual Drafts</h3>
                            <p className="mt-2 text-gray-600 dark:text-gray-400">Describe your concept, and watch as our Visual Muse agent transforms your text into multiple poster designs, social media assets, and storyboards in real-time.</p>
                            <div className="mt-8 space-y-4">
                                <textarea
                                    value={prompt}
                                    onChange={(e) => setPrompt(e.target.value)}
                                    placeholder="e.g., A robot holding a red skateboard."
                                    rows={3}
                                    className="w-full bg-gray-100 dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-700 rounded-lg p-3 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-cyan focus:border-transparent transition-colors"
                                />
                                <button 
                                    onClick={handleGenerateImage} 
                                    disabled={isLoading} 
                                    className="w-full px-8 py-3 text-lg font-semibold text-white bg-gradient-to-r from-brand-violet to-brand-magenta rounded-lg shadow-lg hover:scale-105 transform transition-transform duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                                >
                                    {isLoading && (
                                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                    )}
                                    {isLoading ? 'Generating...' : 'Generate Image'}
                                </button>
                                {error && <p className="text-red-500 dark:text-red-400 text-sm mt-2 text-center">{error}</p>}
                            </div>
                        </div>
                        <div className="relative aspect-square bg-gray-100 dark:bg-gray-800/50 rounded-lg shadow-2xl flex items-center justify-center overflow-hidden border border-gray-200 dark:border-gray-700">
                            {isLoading ? (
                                <LoadingSpinner />
                            ) : (
                                <img src={imageUrl} alt="AI-generated visual draft" className="rounded-lg object-cover w-full h-full" />
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
                        </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="bg-gray-900 text-green-400 font-mono text-xs p-4 rounded-lg overflow-x-auto order-2 md:order-1">
                           <pre>{asciiDiagram}</pre>
                        </div>
                        <div className="order-1 md:order-2">
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white font-display">Multi-Agent Collaboration</h3>
                            <p className="mt-2 text-gray-600 dark:text-gray-400">Our Writer and Designer agents work together in the AI Workspace. The writer generates copy, which the designer then uses to inform visual layouts, ensuring perfect harmony between text and image.</p>
                        </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white font-display">The Live Feedback Loop</h3>
                            <p className="mt-2 text-gray-600 dark:text-gray-400">This is a dynamic conversation. The AI doesn't just wait for commands; it actively suggests alternatives. It might propose a different color palette to evoke a stronger emotion or adjust the copy's rhythm to be more impactful. The agents learn from every interaction, adapting their creative approach in real-time.</p>
                        </div>
                        <div className="bg-gray-100 dark:bg-gray-800 p-2 rounded-lg shadow-lg"><img src="https://plus.unsplash.com/premium_photo-1661963449031-c1ff2c8d2d99?q=80" alt="Feedback interface" className="rounded-md" /></div>
                    </div>
                </div>
            </section>
            
            {/* Security Section */}
            <section className="py-20 sm:py-24 bg-gradient-to-t from-brand-violet/10 dark:from-brand-violet/20 to-transparent">
                 <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                     <h2 className="text-4xl font-bold font-display dark:text-white">Your art, your IP.</h2>
                     <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600 dark:text-gray-300">
                         Neural.Net never claims ownership of your ideas or your inputs. Every generation, brand kit, and campaign concept stays private and encrypted, belonging solely to you.
                     </p>
                     <div className="mt-10">
                        <Link to="/signup" className="px-8 py-3 text-lg font-semibold text-white bg-gradient-to-r from-brand-violet to-brand-magenta rounded-lg shadow-lg hover:scale-105 transform transition-transform duration-300">
                            Launch Studio
                        </Link>
                    </div>
                 </div>
            </section>
        </div>
    );
}

export default ProductPage;
