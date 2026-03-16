import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { fakeBlogPosts } from '../data/mockData';

const BlogPostPage: React.FC = () => {
    const { slug } = useParams<{ slug: string }>();
    const post = fakeBlogPosts.find(p => p.slug === slug);

    if (!post) {
        return (
            <div className="py-20 text-center">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Post not found</h1>
                <Link to="/blog" className="mt-4 inline-block text-brand-cyan hover:underline">&larr; Back to Blog</Link>
            </div>
        );
    }

    return (
        <div>
            <section className="py-20 sm:py-24 bg-gray-50 dark:bg-gray-900/50 animate-fade-in-up">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
                    <div className="text-center">
                        <p className="text-base font-semibold text-brand-magenta uppercase tracking-wide">{post.category}</p>
                        <h1 className="mt-2 text-4xl font-extrabold font-display tracking-tight text-gray-900 dark:text-white sm:text-5xl">{post.title}</h1>
                        <div className="mt-6 flex justify-center items-center space-x-4">
                            <img className="h-12 w-12 rounded-full" src={post.authorImageUrl} alt={post.author} />
                            <div>
                                <p className="text-sm font-medium text-gray-900 dark:text-white">{post.author}</p>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    <span>{post.date}</span>
                                    <span aria-hidden="true"> &middot; </span>
                                    <span>{post.readTime}</span>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            
            <section className="py-12">
                 <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <img 
                        className="w-full max-w-4xl mx-auto rounded-lg shadow-2xl mb-12 animate-zoom-in" 
                        style={{ animationDelay: '200ms', animationFillMode: 'backwards' }}
                        src={post.bannerImageUrl} 
                        alt={post.title} 
                    />
                    <div
                        className="prose dark:prose-invert lg:prose-lg mx-auto text-gray-600 dark:text-gray-300 animate-fade-in-up"
                        style={{ animationDelay: '400ms', animationFillMode: 'backwards' }}
                        dangerouslySetInnerHTML={{ __html: post.content }}
                    />
                </div>
            </section>
        </div>
    );
};

export default BlogPostPage;