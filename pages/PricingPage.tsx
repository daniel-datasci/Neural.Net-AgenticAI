import React from 'react';
import { Link } from 'react-router-dom';

const PricingCard: React.FC<{ plan: string; audience: string; price: string; features: string[]; isFeatured?: boolean }> = ({ plan, audience, price, features, isFeatured = false }) => (
    <div className={`p-8 rounded-lg border ${isFeatured ? 'border-brand-magenta shadow-brand-magenta/30 shadow-2xl bg-white dark:bg-gray-800' : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800/50'} transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-brand-cyan/20 hover:border-brand-cyan`}>
        <h3 className="text-2xl font-bold font-display text-brand-cyan">{plan}</h3>
        <p className="mt-2 text-gray-600 dark:text-gray-400">{audience}</p>
        <p className="mt-6 text-5xl font-extrabold text-gray-900 dark:text-white">{price}</p>
        <p className="text-gray-500">{price.toLowerCase() !== 'free' ? '/ month' : ''}</p>
        <Link to="/signup" className="mt-8 block w-full text-center py-3 px-6 rounded-lg font-semibold transition-transform duration-300 hover:scale-105 bg-gradient-to-r from-brand-violet to-brand-magenta text-white">
            {price.toLowerCase() === 'free' ? 'Get Started' : 'Subscribe'}
        </Link>
        <ul className="mt-8 space-y-4 text-gray-700 dark:text-gray-300">
            {features.map((feature, index) => (
                <li key={index} className="flex items-start">
                    <svg className="w-5 h-5 mr-2 text-brand-cyan flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                    <span>{feature}</span>
                </li>
            ))}
        </ul>
    </div>
);

const FaqItem: React.FC<{ question: string; children: React.ReactNode }> = ({ question, children }) => (
    <details className="border-t border-gray-200 dark:border-gray-700 py-4">
        <summary className="font-semibold text-lg cursor-pointer text-gray-900 dark:text-white list-none flex justify-between items-center">
            {question}
            <svg className="w-5 h-5 transform transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
        </summary>
        <div className="mt-2 text-gray-600 dark:text-gray-400">
            {children}
        </div>
    </details>
);


const PricingPage: React.FC = () => {
    return (
        <div>
            {/* Hero */}
            <section className="py-24 sm:py-32 text-center dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-5xl md:text-6xl font-extrabold font-display text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-brand-cyan dark:from-white dark:to-brand-cyan">
                        Simple pricing for complex creativity.
                    </h1>
                    <p className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-gray-600 dark:text-gray-300">
                        Choose your studio level — from solo dreamer to full agency.
                    </p>
                </div>
            </section>
            
            {/* Pricing Table */}
            <section className="py-20 sm:py-24">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-5xl mx-auto items-start">
                        <PricingCard 
                            plan="Solo"
                            audience="Independent creators"
                            price="Free"
                            features={['5 campaigns / month', 'AI Writer + Designer', 'Standard asset export', 'Community support']}
                            isFeatured={true}
                        />
                        <PricingCard 
                            plan="Studio"
                            audience="Small teams & freelancers"
                            price="$29"
                            features={['Unlimited campaigns', 'Advanced analytics', 'Brand kit storage', 'High-res exports', 'Email & chat support']}
                        />
                        <PricingCard 
                            plan="Agency"
                            audience="Creative agencies & brands"
                            price="$99"
                            features={['Everything in Studio, plus:', 'Multi-user collaboration', 'Project analytics dashboard', 'Priority GPU access', 'Dedicated account manager']}
                        />
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="py-20 sm:py-24 bg-gray-50 dark:bg-gray-900/50">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
                    <h2 className="text-4xl font-bold font-display text-center mb-12 text-gray-900 dark:text-white">Frequently Asked Questions</h2>
                    <div className="space-y-4">
                        <FaqItem question="Can I use my own assets?">
                            Yes! On the Studio and Agency plans, you can upload your own brand kit, including logos, fonts, color palettes, and other visual assets for the AI to incorporate into its designs.
                        </FaqItem>
                        <FaqItem question="Is my data private?">
                            Absolutely. Your creative briefs, brand assets, and generated campaigns are encrypted and private to your account. We never use your data to train our models without your explicit permission.
                        </FaqItem>
                        <FaqItem question="Do I own the AI-generated outputs?">
                            Yes. You own the copyright to any unique creative work you generate using Neural.Net. You are free to use it for personal or commercial projects.
                        </FaqItem>
                         <FaqItem question="Can I collaborate with my teammates?">
                            Collaboration is a core feature of our Agency plan, which allows multiple users to work together on campaigns within a shared workspace.
                        </FaqItem>
                    </div>
                </div>
            </section>

             {/* Final CTA Section */}
            <section className="py-20 sm:py-24 bg-gradient-to-t from-brand-violet/10 dark:from-brand-violet/20 to-transparent">
                 <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                     <h2 className="text-3xl font-bold font-display text-gray-900 dark:text-white">Whether you sketch or strategize — there’s a Neural.Net for you.</h2>
                     <div className="mt-8">
                        <Link to="/signup" className="px-8 py-3 text-lg font-semibold text-white bg-gradient-to-r from-brand-violet to-brand-magenta rounded-lg shadow-lg hover:scale-105 transform transition-transform duration-300">
                            Join the Studio
                        </Link>
                    </div>
                 </div>
            </section>
        </div>
    );
};

export default PricingPage;