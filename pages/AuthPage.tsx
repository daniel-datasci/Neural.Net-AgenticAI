import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

type AuthMode = 'login' | 'signup' | 'forgot';

interface AuthPageProps {
    initialMode: AuthMode;
}

const AuthPage: React.FC<AuthPageProps> = ({ initialMode }) => {
    const [authMode, setAuthMode] = useState<AuthMode>(initialMode);
    const [error, setError] = useState<string | null>(null);
    const [resetEmailSent, setResetEmailSent] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const switchMode = (mode: AuthMode) => {
        setError(null); // Clear errors when switching modes
        setResetEmailSent(false); // Reset forgot password state
        setIsLoading(false); // Reset loading state
        setAuthMode(mode);
    };
    
    const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError(null);
        const formData = new FormData(e.currentTarget);
        const email = formData.get('email') as string;
        const password = formData.get('password') as string;

        if (!email || !email.includes('@') || !password) {
            setError('Please enter a valid email and password.');
            return;
        }
        
        // Mock success and redirect for any valid input, as we don't have a real backend.
        navigate('/dashboard');
    }

    const handleSignup = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError(null);
        const formData = new FormData(e.currentTarget);
        const email = formData.get('email');
        const password = formData.get('password');
        const confirmPassword = formData.get('confirm-password');

        if (email === 'exists@neural.net') {
            setError('An account with this email already exists.');
            return;
        }

        if (password !== confirmPassword) {
            setError('Passwords do not match.');
            return;
        }
        
        if (password && (password as string).length < 8) {
            setError('Password must be at least 8 characters long.');
            return;
        }
        
        // Mock signup and redirect
        navigate('/dashboard');
    }

    const handleForgotPassword = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);

        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 2000));
            setResetEmailSent(true);
        } catch (err) {
            setError("Something went wrong. Please try again later.");
        } finally {
            setIsLoading(false);
        }
    };

    const FormInput: React.FC<{ id: string, type: string, label: string }> = ({ id, type, label }) => (
        <div>
            <label htmlFor={id} className="block text-sm font-medium text-gray-300">{label}</label>
            <input type={type} id={id} name={id} required className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-brand-cyan focus:border-brand-cyan" />
        </div>
    );
    
    const Spinner: React.FC<{className?: string}> = ({className}) => (
        <svg className={`animate-spin ${className}`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
    );

    const renderForm = () => {
        switch(authMode) {
            case 'login':
                return (
                    <>
                        <h1 className="text-3xl font-bold font-display text-center text-transparent bg-clip-text bg-gradient-to-r from-white to-brand-cyan">Welcome back to your neural canvas.</h1>
                        <form className="space-y-6" onSubmit={handleLogin}>
                            {error && <p className="text-red-400 text-sm text-center bg-red-500/10 p-2 rounded-md border border-red-500/30">{error}</p>}
                            <FormInput id="email" type="email" label="Email" />
                            <FormInput id="password" type="password" label="Password" />
                             <div className="flex items-center justify-between">
                                <div className="text-sm">
                                    <button type="button" onClick={() => switchMode('forgot')} className="font-medium text-brand-cyan hover:text-brand-magenta">
                                        Forgot your password?
                                    </button>
                                </div>
                            </div>
                            <button type="submit" className="w-full py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-gradient-to-r from-brand-violet to-brand-magenta hover:opacity-90 focus:outline-none">Log In</button>
                        </form>
                        <p className="text-center text-sm text-gray-400">
                            New here?{' '}
                            <button onClick={() => switchMode('signup')} className="font-medium text-brand-cyan hover:text-brand-magenta">
                                Create an account
                            </button>
                        </p>
                    </>
                );
            case 'signup':
                 return (
                    <>
                        <h1 className="text-3xl font-bold font-display text-center text-transparent bg-clip-text bg-gradient-to-r from-white to-brand-cyan">Join the neural collective.</h1>
                        <form className="space-y-6" onSubmit={handleSignup}>
                            {error && <p className="text-red-400 text-sm text-center bg-red-500/10 p-2 rounded-md border border-red-500/30">{error}</p>}
                            <FormInput id="name" type="text" label="Name" />
                            <FormInput id="email" type="email" label="Email" />
                            <FormInput id="password" type="password" label="Password" />
                            <FormInput id="confirm-password" type="password" label="Confirm Password" />
                            <button type="submit" className="w-full py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-gradient-to-r from-brand-violet to-brand-magenta hover:opacity-90 focus:outline-none">Start Creating</button>
                        </form>
                        <p className="text-center text-sm text-gray-400">
                            Already have an account?{' '}
                            <button onClick={() => switchMode('login')} className="font-medium text-brand-cyan hover:text-brand-magenta">
                                Log in
                            </button>
                        </p>
                    </>
                );
            case 'forgot':
                if (resetEmailSent) {
                    return (
                        <>
                            <h1 className="text-3xl font-bold font-display text-center text-transparent bg-clip-text bg-gradient-to-r from-white to-brand-cyan">Check Your Email</h1>
                            <p className="text-center text-gray-300">If an account with that email exists, we've sent a link to reset your password.</p>
                            <button 
                                onClick={() => switchMode('login')} 
                                className="w-full mt-4 py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-gray-600 hover:bg-gray-700 focus:outline-none">
                                &larr; Back to Log In
                            </button>
                        </>
                    );
                }
                 return (
                    <>
                        <h1 className="text-3xl font-bold font-display text-center text-transparent bg-clip-text bg-gradient-to-r from-white to-brand-cyan">Reset your creative key.</h1>
                        <p className="text-center text-gray-400">Enter your email and we'll send you a reset link.</p>
                        <form className="space-y-6" onSubmit={handleForgotPassword}>
                             {error && <p className="text-red-400 text-sm text-center bg-red-500/10 p-2 rounded-md border border-red-500/30">{error}</p>}
                            <FormInput id="email" type="email" label="Email" />
                            <button type="submit" disabled={isLoading} className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-gradient-to-r from-brand-violet to-brand-magenta hover:opacity-90 focus:outline-none disabled:opacity-70 disabled:cursor-not-allowed">
                                {isLoading ? <><Spinner className="w-5 h-5 mr-2" /> Sending...</> : 'Send Reset Link'}
                            </button>
                        </form>
                        <p className="text-center text-sm text-gray-400">
                            Remembered your password?{' '}
                            <button onClick={() => switchMode('login')} className="font-medium text-brand-cyan hover:text-brand-magenta">
                                Log in
                            </button>
                        </p>
                    </>
                );
        }
    }

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-gray-900 to-fuchsia-900 bg-[length:200%_200%] animate-gradient-flow z-0"></div>
            <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
            
            <div className="relative z-10 w-full max-w-md space-y-8">
                <div>
                     <Link to="/" className="text-2xl block text-center font-bold font-display text-transparent bg-clip-text bg-gradient-to-r from-brand-violet to-brand-magenta">
                        Neural.Net
                    </Link>
                </div>
                <div className="bg-gray-800/60 backdrop-blur-lg border border-gray-700 shadow-2xl rounded-lg p-8 space-y-6">
                    {renderForm()}
                </div>
            </div>
        </div>
    );
};

export default AuthPage;
