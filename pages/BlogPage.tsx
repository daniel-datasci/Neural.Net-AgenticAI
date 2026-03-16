import React from 'react';
import { Link } from 'react-router-dom';
import { fakeBlogPosts } from '../data/mockData';

const BlogPostCard: React.FC<typeof fakeBlogPosts[0]> = ({ slug, category, title, excerpt, imageUrl, date, readTime }) => (
    <Link to={`/blog/${slug}`} className="group block bg-white dark:bg-gray-800/50 rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 hover:border-brand-cyan transition-all duration-300 transform hover:-translate-y-1 shadow-md hover:shadow-lg hover:shadow-brand-cyan/20">
        <div className="overflow-hidden aspect-video">
            <img src={imageUrl} alt={title} className="w-full h-full object-cover transition-transform duration-300 ease-in-out group-hover:scale-105" />
        </div>
        <div className="p-6">
            <p className="text-sm font-semibold text-brand-magenta">{category}</p>
            <h3 className="mt-2 text-xl font-bold font-display text-gray-900 dark:text-white group-hover:text-brand-cyan transition-colors">{title}</h3>
            <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">{excerpt}</p>
            <div className="mt-4 flex items-center">
                <p className="text-xs text-gray-500 dark:text-gray-500">{date} &bull; {readTime}</p>
            </div>
        </div>
    </Link>
);

const BlogPage: React.FC = () => {
    return (
        <div>
            {/* Hero */}
            <section className="py-24 sm:py-32 text-center dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-5xl md:text-6xl font-extrabold font-display text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-brand-cyan dark:from-white dark:to-brand-cyan">
                        The Neural.Net Journal
                    </h1>
                    <p className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-gray-600 dark:text-gray-300">
                        Insights on AI, creativity, and the future of collaboration from our team.
                    </p>
                </div>
            </section>

            {/* Blog Grid */}
            <section className="py-20 sm:py-24">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {fakeBlogPosts.map(post => (
                            <BlogPostCard key={post.id} {...post} />
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default BlogPage;