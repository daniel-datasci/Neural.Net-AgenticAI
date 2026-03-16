import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon } from '../components/icons';
import { asciiDiagram } from '../data/mockData';

const StepSection: React.FC<{ step: number; title: string; description: string; imageUrl: string; reverse?: boolean; imageAlt?: string; }> = ({ step, title, description, imageUrl, reverse = false, imageAlt }) => (
    <section className={`py-20 ${step % 2 === 0 ? 'bg-gray-50 dark:bg-gray-900/50' : ''}`}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`grid md:grid-cols-2 gap-12 items-center`}>
                <div className={`p-2 bg-gray-100 dark:bg-gray-800 rounded-lg shadow-2xl ${reverse ? 'md:order-2' : ''}`}>
                    <img src={imageUrl} alt={imageAlt || title} className="rounded-md" />
                </div>
                <div className={reverse ? 'md:order-1' : ''}>
                    <span className="text-brand-cyan font-bold">STEP {step}</span>
                    <h2 className="mt-2 text-3xl md:text-4xl font-bold font-display text-gray-900 dark:text-white">{title}</h2>
                    <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">{description}</p>
                </div>
            </div>
        </div>
    </section>
);

const HowItWorksPage: React.FC = () => {
    return (
        <div>
            {/* Hero */}
            <section className="py-24 sm:py-32 text-center dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-5xl md:text-6xl font-extrabold font-display text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-brand-cyan dark:from-white dark:to-brand-cyan">
                        Your creative process, accelerated by AI.
                    </h1>
                    <p className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-gray-600 dark:text-gray-300">
                        Four stages. Infinite outcomes.
                    </p>
                </div>
            </section>

            {/* Steps */}
            <StepSection 
                step={1} 
                title="The Brief"
                description="Start by telling the AI about your project. Input your campaign name, define its primary goal, set the tone (e.g., 'playful,' 'dramatic'), and describe your target audience. This initial input becomes the seed for all creative generation."
                imageUrl="https://images.unsplash.com/photo-1589149098258-3e9102cd63d3?q=80&w=800&auto=format&fit=crop"
            />
             <StepSection 
                step={2} 
                title="The Generation"
                description="Once the core brief is processed, the AI ecosystem activates. The Writer Agent crafts narrative threads while the Designer Agent translates abstract concepts into tangible visuals. The agents communicate, ensuring text and visuals are harmonized from the very first draft."
                imageUrl="https://images.unsplash.com/photo-1627807452502-0c8329fc710b?q=80"
                
            />
            <section className={`py-20 bg-gray-50 dark:bg-gray-900/50`}>
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className={`grid md:grid-cols-2 gap-12 items-center`}>
                        <div className={`p-4 bg-gray-900 text-green-400 font-mono text-xs rounded-lg shadow-2xl overflow-x-auto`}>
                            <pre>{asciiDiagram}</pre>
                        </div>
                        <div>
                            <span className="text-brand-cyan font-bold">STEP 3</span>
                            <h2 className="mt-2 text-3xl md:text-4xl font-bold font-display text-gray-900 dark:text-white">The Collaboration</h2>
                            <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">This is where you and the AI think together. In a simple chat interface, review the generated assets. Provide feedback like 'Make it more cinematic' or 'Use coral instead of teal.' The agents will refine the work instantly, learning from your direction.</p>
                        </div>
                    </div>
                </div>
            </section>
             <StepSection 
                step={4} 
                title="The Export"
                description="Once you're satisfied with the results, finalize and publish your campaign assets. You can download everything in a ZIP file, post directly to your connected social media accounts, or share a private preview link with clients and collaborators."
                imageUrl="https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?q=80&w=800&auto=format&fit=crop"
                
            />
            
            {/* CTA */}
            <section className="py-20 sm:py-24 text-center">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold font-display text-gray-900 dark:text-white">Start your creative flow now.</h2>
                    <div className="mt-8">
                        <Link to="/signup" className="inline-flex items-center px-8 py-3 text-lg font-semibold text-white bg-gradient-to-r from-brand-violet to-brand-magenta rounded-lg shadow-lg hover:scale-105 transform transition-transform duration-300">
                            Launch Workspace <ArrowRightIcon className="w-6 h-6 ml-2" />
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HowItWorksPage;