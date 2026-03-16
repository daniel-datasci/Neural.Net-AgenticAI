
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon } from '../components/icons';
import { GoogleGenAI, Modality } from '@google/genai';


const FeatureCard: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="bg-white dark:bg-gray-800/50 backdrop-blur-sm p-6 rounded-lg border border-gray-200 dark:border-gray-700/50 shadow-lg hover:border-brand-cyan/50 hover:shadow-brand-cyan/20 transition-all duration-300">
        <h3 className="text-xl font-bold font-display text-gray-900 dark:text-white">{title}</h3>
        <p className="mt-2 text-gray-600 dark:text-gray-400">{children}</p>
    </div>
);

const QuoteCard: React.FC<{ quote: string; author: string; role: string }> = ({ quote, author, role }) => (
     <div className="p-6 bg-white/80 dark:bg-gray-800/40 rounded-lg border border-gray-200 dark:border-gray-700">
        <p className="text-lg italic text-gray-700 dark:text-gray-200">"{quote}"</p>
        <p className="mt-4 font-semibold text-gray-900 dark:text-white">— {author}, <span className="text-brand-magenta">{role}</span></p>
    </div>
);

const HomePage: React.FC = () => {
    const [prompt, setPrompt] = useState('A vibrant, sun-drenched beach scene with a single, stylish pair of sunglasses half-buried in the sand. Modern and minimalist.');
    const [imageUrl, setImageUrl] = useState('https://images.unsplash.com/photo-1679403768224-367a7b85a3d2?q=80&w=800&auto=format&fit=crop');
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
            for (const part of response.candidates[0].content.parts) {
                if (part.inlineData) {
                    const base64ImageBytes: string = part.inlineData.data;
                    const dataUrl = `data:${part.inlineData.mimeType};base64,${base64ImageBytes}`;
                    setImageUrl(dataUrl);
                    generatedImage = true;
                    break;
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
        <div className="overflow-x-hidden">
            {/* Hero Section */}
            <section className="relative min-h-screen flex items-center justify-center text-center py-20 px-4 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-gray-900 to-fuchsia-900 bg-[length:200%_200%] animate-gradient-flow z-0"></div>
                <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
                <div className="relative z-10">
                    <h1 className="text-5xl md:text-7xl font-extrabold font-display tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-brand-cyan">
                        Create. Collaborate. Campaign with AI.
                    </h1>
                    <p className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-gray-300">
                        Neural.Net is your creative ally — a multi-agent AI studio that helps artists and brands dream, design, and deliver campaigns that feel human.
                    </p>
                    <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link to="/signup" className="w-full sm:w-auto px-8 py-3 text-lg font-semibold text-white bg-gradient-to-r from-brand-violet to-brand-magenta rounded-lg shadow-lg hover:scale-105 transform transition-transform duration-300">
                            Start Creating
                        </Link>
                        <Link to="/how-it-works" className="w-full sm:w-auto px-8 py-3 text-lg font-semibold text-gray-200 bg-gray-800/50 border border-gray-600 rounded-lg hover:bg-gray-700/70 transition-colors duration-300">
                            Watch the Demo
                        </Link>
                    </div>
                </div>
            </section>
            
            {/* Why Neural.Net Section */}
            <section className="py-20 sm:py-32 bg-gray-100 dark:bg-gray-900">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-4xl md:text-5xl font-bold font-display text-gray-900 dark:text-white">Because your art deserves intelligence.</h2>
                    <p className="mt-4 max-w-3xl mx-auto text-lg text-gray-600 dark:text-gray-400">
                        AI shouldn’t replace creativity — it should amplify it. Neural.Net connects writers, designers, and brand thinkers with a collaborative AI that feels like a digital art partner, not a machine.
                    </p>
                    <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-left">
                        <FeatureCard title="AI Campaign Composer">Turns your idea into full-fledged ad concepts.</FeatureCard>
                        <FeatureCard title="Visual Muse">Generates posters, layouts, and storyboards.</FeatureCard>
                        <FeatureCard title="Tone Alchemist">Rewrites copy in any emotion or rhythm.</FeatureCard>
                        <FeatureCard title="Analytics Canvas">Measures how your creative resonates.</FeatureCard>
                    </div>
                    <div className="mt-12">
                        <Link to="/product" className="text-brand-cyan font-semibold text-lg hover:underline">
                            Explore the Studio <ArrowRightIcon className="inline-block w-5 h-5 ml-1" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Image Generator Section */}
            <section className="py-20 sm:py-32">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="pr-0 md:pr-12">
                            <h2 className="text-3xl md:text-4xl font-bold font-display text-gray-900 dark:text-white">Bring Your Ideas to Life, Instantly.</h2>
                            <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
                                Type a description, and watch our Visual Muse agent transform your words into stunning imagery. What will you create?
                            </p>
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
                                <img src={imageUrl} alt="Generated art" className="rounded-lg object-cover w-full h-full" />
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Community Quotes Section */}
            <section className="py-20 sm:py-32 bg-gray-100 dark:bg-gray-900/70">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <QuoteCard quote="It’s like collaborating with another artist who never runs out of ideas." author="Mira S." role="Visual Storyteller" />
                        <QuoteCard quote="Neural.Net doesn’t just generate — it understands moodboards." author="Orion" role="Digital Painter" />
                    </div>
                </div>
            </section>

            {/* Final CTA Section */}
            <section className="relative py-32 text-center bg-gradient-to-r from-brand-violet to-brand-magenta">
                <div className="absolute inset-0 bg-grid-pattern opacity-20"></div>
                <div className="relative z-10">
                    <h2 className="text-4xl md:text-5xl font-extrabold font-display text-white drop-shadow-lg">
                        Step into the neural studio. Let your art evolve.
                    </h2>
                    <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link to="/signup" className="w-full sm:w-auto px-8 py-3 text-lg font-semibold bg-white text-brand-violet rounded-lg shadow-2xl hover:scale-105 transform transition-transform duration-300">
                            Start for Free
                        </Link>
                        <Link to="/how-it-works" className="w-full sm:w-auto px-8 py-3 text-lg font-semibold text-white bg-black/20 border border-white/50 rounded-lg hover:bg-black/40 transition-colors duration-300">
                            See How It Works
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HomePage;
