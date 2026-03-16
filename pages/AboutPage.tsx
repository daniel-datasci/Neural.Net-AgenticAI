import React from 'react';

const ValueCard: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="p-6">
        <h3 className="text-2xl font-bold font-display text-transparent bg-clip-text bg-gradient-to-r from-brand-violet to-brand-magenta">{title}</h3>
        <p className="mt-2 text-gray-600 dark:text-gray-400">{children}</p>
    </div>
);

const TeamMemberCard: React.FC<{ name: string; title: string; domain: string; quote: string; imageUrl: string }> = ({ name, title, domain, quote, imageUrl }) => (
    <div className="bg-white dark:bg-gray-800/50 p-6 rounded-lg border border-gray-200 dark:border-gray-700 text-center transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-cyan/10">
        <img src={imageUrl} alt={name} className="w-24 h-24 rounded-full mx-auto mb-4 bg-gray-200 dark:bg-gray-700 ring-4 ring-gray-300 dark:ring-gray-600" />
        <h4 className="text-xl font-bold font-display text-gray-900 dark:text-white">{name}</h4>
        <p className="text-sm text-brand-magenta font-medium">{title}</p>
        <p className="text-xs text-brand-cyan font-semibold uppercase tracking-wider mt-1">{domain}</p>
        <p className="mt-4 text-sm text-gray-600 dark:text-gray-400 italic border-t border-gray-200 dark:border-gray-700 pt-3">"{quote}"</p>
    </div>
);

const AboutPage: React.FC = () => {
    return (
        <div>
            {/* Hero */}
            <section className="py-24 sm:py-32 text-center dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-5xl md:text-6xl font-extrabold font-display text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-brand-cyan dark:from-white dark:to-brand-cyan">
                        We believe creativity is a network.
                    </h1>
                    <p className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-gray-600 dark:text-gray-300">
                        Neural.Net was born where art meets intelligence. Our mission is to help creators scale beauty with technology.
                    </p>
                </div>
            </section>

            {/* Our Story */}
            <section className="py-20 sm:py-24">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                             <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=800&auto=format&fit=crop" alt="Team collaborating on a whiteboard" className="rounded-lg shadow-lg" />
                        </div>
                        <div className="text-lg text-gray-600 dark:text-gray-300 space-y-4">
                            <h2 className="text-3xl font-bold font-display text-gray-900 dark:text-white">Our Story</h2>
                            <p>Neural.Net emerged from a simple question: what if an AI could be more than a tool? What if it could be a collaborator? Our founders, a mix of digital artists and AI researchers, were tired of algorithms that just mimicked style without understanding substance.</p>
                            <p className="text-2xl font-semibold text-brand-magenta italic">"We didn’t want AI to imitate artists. We wanted it to listen to them."</p>
                            <p>We spent years building a system that could grasp the nuances of a creative brief—the mood, the rhythm, the unsaid emotions. The result is Neural.Net, a platform designed to be a true partner in the creative process.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Mission + Values */}
            <section className="py-20 sm:py-24 bg-gray-50 dark:bg-gray-900/50">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                     <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
                        <ValueCard title="Human First">Technology should adapt to emotion, not the other way around. Our AI is trained to understand context and intent.</ValueCard>
                        <ValueCard title="Transparent Intelligence">Every creative decision our AI suggests is explainable. You're always in control, never in the dark.</ValueCard>
                        <ValueCard title="Collective Creativity">We're building a future where creativity is amplified through collaboration, empowering communities, not just individuals.</ValueCard>
                    </div>
                </div>
            </section>

            {/* The Team */}
            <section className="py-20 sm:py-24">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold font-display text-center mb-12 text-gray-900 dark:text-white">The Minds & The Machine</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
                        <TeamMemberCard name="Riya Thakur" title="Co-Founder & CEO" domain="Experience Designer" quote="Loves playing cozy simulation games, wants to feel less like a tool and more like a creative partner." imageUrl="https://api.dicebear.com/8.x/notionists/svg?seed=Riya%20Thakur" />
                        <TeamMemberCard name="Sara Dhoundiyal" title="Co-Founder & CTO" domain="Neural Visualist" quote="Enjoys taking aesthetic study notes. Now, teaching a machine to dream in palettes." imageUrl="https://api.dicebear.com/9.x/notionists/svg?seed=Avery" />
                        <TeamMemberCard name="Shahil Choudhary" title="Core Intelligence Architect" domain="Generative Agent Lead" quote="Spends weekends solving coding puzzles and speed-running DSA problems." imageUrl="https://api.dicebear.com/8.x/notionists/svg?seed=Shahil%20Choudhary" />
                        <TeamMemberCard name="Rohit Raj" title="Automation Leader" domain="Data Poet" quote="Enjoys tech photography and capturing behind-the-scenes hackathon moments." imageUrl="https://api.dicebear.com/8.x/notionists/svg?seed=Rohit%20Raj" />
                    </div>
                </div>
            </section>

            {/* Our Vision */}
            <section className="py-20 sm:py-24 text-center bg-gradient-to-t from-brand-violet/10 dark:from-brand-violet/20 to-transparent">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl md:text-5xl font-bold font-display text-gray-900 dark:text-white">Art that learns from art.</h2>
                    <p className="mt-6 max-w-3xl mx-auto text-lg text-gray-600 dark:text-gray-300">
                        Neural.Net envisions a future where creativity becomes a shared intelligence. A world where design tools sense rhythm, mood, and narrative, helping every creator bring their most ambitious visions to life.
                    </p>
                </div>
            </section>
        </div>
    );
};

export default AboutPage;
