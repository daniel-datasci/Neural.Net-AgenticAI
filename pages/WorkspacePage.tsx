import React, { useState, useRef, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { WriterIcon, DesignerIcon, ReviewerIcon, SendIcon, CheckIcon, XCircleIcon, PlusCircleIcon, FileTextIcon, ImageIcon, DownloadIcon, XIcon, ArrowDownIcon, UndoIcon, RedoIcon } from '../components/icons';
import { GoogleGenAI, Modality, Type } from '@google/genai';
import { fakeCampaigns, campaignWorkspaces, defaultWorkspaceMessages, ChatMessage, Agent, AssetType, FinalAsset, UserMessage, DesignerMessage, WriterMessage, ReviewerMessage, DesignAdvice } from '../data/mockData';


const AGENT_CONFIG = {
    writer: { icon: WriterIcon, name: 'Writer Agent', color: 'text-brand-violet' },
    designer: { icon: DesignerIcon, name: 'Designer Agent', color: 'text-brand-magenta' },
    reviewer: { icon: ReviewerIcon, name: 'Brand Reviewer', color: 'text-yellow-500' },
    user: { name: 'You', color: 'text-blue-500' },
};

// --- UTILITY FUNCTIONS ---
const renderMarkdown = (text: string) => {
    const lines = text.split('\n');
    const htmlLines: string[] = [];
    let inList = false;

    for (const line of lines) {
        // Basic escaping
        let processedLine = line
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;');

        // Close list if current line is not a list item
        if (!line.startsWith('- ') && inList) {
            htmlLines.push('</ul>');
            inList = false;
        }

        // Headings
        if (processedLine.startsWith('### ')) {
            htmlLines.push(`<h5 class="text-md font-bold mt-3 mb-1">${processedLine.substring(4)}</h5>`);
            continue;
        }
        if (processedLine.startsWith('## ')) {
            htmlLines.push(`<h4 class="text-lg font-bold mt-4 mb-2">${processedLine.substring(3)}</h4>`);
            continue;
        }
        if (processedLine.startsWith('# ')) {
            htmlLines.push(`<h3 class="text-xl font-bold mt-5 mb-3">${processedLine.substring(2)}</h3>`);
            continue;
        }


        // Bold and italics
        processedLine = processedLine.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
        processedLine = processedLine.replace(/\*(.*?)\*/g, '<em>$1</em>');

        if (line.startsWith('- ')) {
            if (!inList) {
                htmlLines.push('<ul class="list-disc list-inside space-y-1 my-2">');
                inList = true;
            }
            htmlLines.push(`<li>${processedLine.substring(2)}</li>`);
        } else {
            if (line.trim() !== '') {
                htmlLines.push(`<p class="mb-2 last:mb-0">${processedLine}</p>`);
            }
        }
    }

    if (inList) {
        htmlLines.push('</ul>');
    }

    return { __html: htmlLines.join('') };
};

const DesignAdviceCard: React.FC<{ advice: DesignAdvice }> = ({ advice }) => {
    return (
        <div className="border border-gray-200 dark:border-gray-600 rounded-lg p-4 my-2">
            <h4 className="font-bold text-lg mb-3 text-gray-900 dark:text-white">{advice.title}</h4>
            <div className="space-y-4">
                {advice.sections.map((section, index) => (
                    <div key={index}>
                        <h5 className="font-semibold text-brand-magenta mb-1">{section.heading}</h5>
                        <div 
                            className="prose prose-sm dark:prose-invert max-w-none" 
                            dangerouslySetInnerHTML={renderMarkdown(section.body)} 
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};


const WorkspacePage: React.FC = () => {
    const { campaignId } = useParams<{ campaignId: string }>();

    const getInitialMessages = () => {
        if (campaignId && campaignWorkspaces[campaignId]) {
            return campaignWorkspaces[campaignId];
        }
        return defaultWorkspaceMessages;
    };

    const [messageHistory, setMessageHistory] = useState<ChatMessage[][]>([getInitialMessages()]);
    const [currentHistoryIndex, setCurrentHistoryIndex] = useState(0);
    const messages = messageHistory[currentHistoryIndex];
    
    const [finalAssets, setFinalAssets] = useState<FinalAsset[]>([]);
    const [prompt, setPrompt] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isExportModalOpen, setIsExportModalOpen] = useState(false);
    const [showScrollButton, setShowScrollButton] = useState(false);
    const [activeAgentFilter, setActiveAgentFilter] = useState<Agent | 'all'>('all');
    const chatEndRef = useRef<HTMLDivElement>(null);
    const chatContainerRef = useRef<HTMLDivElement>(null);

    const currentCampaign = campaignId ? fakeCampaigns.find(c => c.id === campaignId) : null;

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, activeAgentFilter]);

    useEffect(() => {
        const container = chatContainerRef.current;
        if (!container) return;

        const handleScroll = () => {
            const { scrollTop, scrollHeight, clientHeight } = container;
            const isScrolledUp = scrollHeight - scrollTop - clientHeight > 200;
            setShowScrollButton(isScrolledUp);
        };

        container.addEventListener('scroll', handleScroll);
        return () => container.removeEventListener('scroll', handleScroll);
    }, []);

    const filteredMessages = messages.filter(msg => {
        if (activeAgentFilter === 'all') {
            return true;
        }
        return msg.sender === 'user' || msg.sender === activeAgentFilter;
    });
    
    const updateMessages = (updater: (prevMessages: ChatMessage[]) => ChatMessage[]) => {
        const newMessages = updater(messages);
        const newHistory = [...messageHistory.slice(0, currentHistoryIndex + 1), newMessages];
        setMessageHistory(newHistory);
        setCurrentHistoryIndex(newHistory.length - 1);
    };

    const handleUndo = () => {
        if (currentHistoryIndex > 0) {
            setCurrentHistoryIndex(currentHistoryIndex - 1);
        }
    };

    const handleRedo = () => {
        if (currentHistoryIndex < messageHistory.length - 1) {
            setCurrentHistoryIndex(currentHistoryIndex + 1);
        }
    };

    const scrollToBottom = () => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    const handleAcceptReview = (reviewMessageId: string) => {
        updateMessages(prevMessages => {
            const reviewMessage = prevMessages.find(m => m.id === reviewMessageId) as ReviewerMessage;
            if (!reviewMessage) return prevMessages;

            return prevMessages.map(msg => {
                if (msg.id === reviewMessageId) {
                    return { ...msg, status: 'accepted' } as ReviewerMessage;
                }
                if (msg.id === reviewMessage.content.targetMessageId) {
                    if (msg.sender === 'writer' || msg.sender === 'designer') {
                        return { ...msg, content: reviewMessage.content.suggestion, isFinal: true };
                    }
                }
                return msg;
            });
        });
    };

    const handleRejectReview = (reviewMessageId: string) => {
        updateMessages(prevMessages => prevMessages.map(msg =>
            msg.id === reviewMessageId ? { ...msg, status: 'rejected' } as ReviewerMessage : msg
        ));
    };
    
    const handleAddAsset = (asset: FinalAsset) => {
        if (!finalAssets.some(a => a.id === asset.id)) {
            setFinalAssets(prev => [...prev, asset]);
        }
    };

    const handleRemoveAsset = (assetId: string) => {
        setFinalAssets(prev => prev.filter(a => a.id !== assetId));
    };

    const handleSendMessage = async () => {
        if (!prompt.trim() || isLoading) return;
    
        const userMessage: UserMessage = { id: `u-${Date.now()}`, sender: 'user', content: prompt };
        updateMessages(prev => [...prev, userMessage]);
    
        const currentPrompt = prompt;
        setPrompt('');
        setIsLoading(true);
    
        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
            const routerSystemInstruction = `You are an expert request router for a creative AI studio. Your job is to determine which agent should handle a user's request. The available agents are "writer" and "designer".
- The "writer" agent handles requests for text, copy, taglines, scripts, etc.
- The "designer" agent handles requests for images, visuals, color palettes, layout ideas, and other design-related topics.
Based on the user's prompt, respond with ONLY the word "writer" or "designer". Do not add any other text.`;
    
            const routerResponse = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: currentPrompt,
                config: {
                    systemInstruction: routerSystemInstruction,
                    temperature: 0,
                },
            });
    
            const designatedAgent = routerResponse.text.trim().toLowerCase();
    
            const imageKeywords = ['image', 'visual', 'design', 'picture', 'photo', 'poster', 'artwork', 'drawing', 'create', 'generate', 'make'];
            const isImageRequest = imageKeywords.some(keyword => currentPrompt.toLowerCase().includes(keyword));
    
            if (designatedAgent === 'designer') {
                if (isImageRequest) {
                    const imageResponse = await ai.models.generateContent({
                        model: 'gemini-2.5-flash-image',
                        contents: { parts: [{ text: currentPrompt }] },
                        config: { responseModalities: [Modality.IMAGE] },
                    });
    
                    let imageUrl: string | null = null;
                    if (imageResponse.candidates && imageResponse.candidates.length > 0) {
                        for (const part of imageResponse.candidates[0].content.parts) {
                            if (part.inlineData) {
                                imageUrl = `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
                                break;
                            }
                        }
                    }
    
                    if (imageUrl) {
                        const designerMessage: DesignerMessage = {
                            id: `d-${Date.now()}`,
                            sender: 'designer',
                            content: {
                                text: "Here's the visual I created based on your prompt:",
                                visuals: [{ src: imageUrl, prompt: currentPrompt }]
                            }
                        };
                        updateMessages(prev => [...prev, designerMessage]);
                    } else {
                        const errorResponse: WriterMessage = { 
                            id: `w-${Date.now()}`, sender: 'writer', 
                            content: "Sorry, I couldn't generate an image for that prompt. The model may not have returned a visual. Please try a different prompt." 
                        };
                        updateMessages(prev => [...prev, errorResponse]);
                    }
                } else {
                     const designAdviceSchema = {
                        type: Type.OBJECT,
                        properties: {
                            title: {
                                type: Type.STRING,
                                description: "A concise title for the design advice.",
                            },
                            sections: {
                                type: Type.ARRAY,
                                description: "An array of sections, each containing a heading and body text for the design advice.",
                                items: {
                                    type: Type.OBJECT,
                                    properties: {
                                        heading: {
                                            type: Type.STRING,
                                            description: "The heading for this section of advice (e.g., 'Color Palette', 'Typography')."
                                        },
                                        body: {
                                            type: Type.STRING,
                                            description: "The detailed advice for this section. Use markdown for formatting like lists, bold, and italics."
                                        }
                                    },
                                    required: ['heading', 'body'],
                                }
                            }
                        },
                        required: ['title', 'sections'],
                    };

                    const designerTextResponse = await ai.models.generateContent({
                        model: 'gemini-2.5-flash',
                        contents: currentPrompt,
                        config: {
                            systemInstruction: "You are a helpful and creative design assistant. You are an expert in visual design, color theory, typography, and layout. Respond to the user's design-related questions with structured advice in JSON format.",
                            responseMimeType: "application/json",
                            responseSchema: designAdviceSchema,
                        },
                    });
                    
                    try {
                        const jsonResponse = JSON.parse(designerTextResponse.text);
                        if (jsonResponse.title && Array.isArray(jsonResponse.sections)) {
                            const designerMessage: DesignerMessage = {
                                id: `d-${Date.now()}`,
                                sender: 'designer',
                                content: jsonResponse,
                            };
                            updateMessages(prev => [...prev, designerMessage]);
                        } else {
                             throw new Error("JSON response does not match schema");
                        }
                    } catch (e) {
                        console.error("Failed to parse designer JSON response:", e);
                        // Fallback to plain text if JSON parsing fails
                        const designerMessage: DesignerMessage = {
                            id: `d-${Date.now()}`,
                            sender: 'designer',
                            content: "I had some design ideas, but there was an issue formatting them. Here's the raw text: " + designerTextResponse.text,
                        };
                        updateMessages(prev => [...prev, designerMessage]);
                    }
                }
            } else { // Default to writer
                const writerSystemInstruction = "You are a helpful and creative writing assistant. You are an expert in copywriting, brand voice, and storytelling. Respond to the user's writing-related requests using markdown for formatting when appropriate (e.g., for lists, bolding, italics, headings).";
                const writerResponse = await ai.models.generateContent({
                    model: 'gemini-2.5-flash',
                    contents: currentPrompt,
                    config: { systemInstruction: writerSystemInstruction },
                });
                const writerMessage: WriterMessage = { 
                    id: `w-${Date.now()}`, 
                    sender: 'writer', 
                    content: writerResponse.text 
                };
                updateMessages(prev => [...prev, writerMessage]);
            }
        } catch (error) {
            console.error("Error sending message:", error);
            const errorResponse: WriterMessage = { id: `w-${Date.now()}`, sender: 'writer', content: "Sorry, I encountered an error while communicating with the AI." };
            updateMessages(prev => [...prev, errorResponse]);
        } finally {
            setIsLoading(false);
        }
    };
    
    const renderMessage = (msg: ChatMessage) => {
        const config = AGENT_CONFIG[msg.sender];
        const Icon = 'icon' in config ? config.icon : null;
        const isUser = msg.sender === 'user';
        
        return (
            <div key={msg.id} className={`flex items-start gap-3 ${isUser ? 'flex-row-reverse' : ''}`}>
                {!isUser && Icon && <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center bg-gray-200 dark:bg-gray-700 ${config.color}`}><Icon className="w-5 h-5" /></div>}
                <div className={`w-full max-w-xl p-4 rounded-lg ${isUser ? 'bg-blue-600 text-white rounded-br-none' : 'bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-bl-none'}`}>
                    {!isUser && <p className={`font-bold text-sm mb-2 ${config.color}`}>{config.name}</p>}
                    
                    {/* Specific Message Type Content */}
                    {msg.sender === 'writer' && (
                        typeof msg.content === 'string'
                            ? <div className="prose prose-sm dark:prose-invert max-w-none" dangerouslySetInnerHTML={renderMarkdown(msg.content)} />
                            : <div>{msg.content}</div>
                    )}
                    {msg.sender === 'user' && <div>{msg.content}</div>}
                    {msg.sender === 'designer' && (
                        (() => {
                            const content = msg.content;
                            if (typeof content === 'string') {
                                return <div className="prose prose-sm dark:prose-invert max-w-none" dangerouslySetInnerHTML={renderMarkdown(content)} />;
                            }
                            if (typeof content === 'object' && content !== null && 'visuals' in content) {
                                return <div>
                                    <p>{content.text}</p>
                                    {content.visuals.map((v, i) => (
                                        <div key={i} className="mt-2 relative group">
                                            <img src={v.src} alt={v.prompt} className="rounded-md"/>
                                            <button onClick={() => handleAddAsset({ id: `${msg.id}-img-${i}`, type: 'image', content: v.src, title: v.prompt })} className="absolute top-2 right-2 p-1.5 bg-black/50 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                                                <PlusCircleIcon className="w-6 h-6" />
                                            </button>
                                        </div>
                                    ))}
                                </div>;
                            }
                            if (typeof content === 'object' && content !== null && 'sections' in content) {
                                return <DesignAdviceCard advice={content as DesignAdvice} />;
                            }
                            return null;
                        })()
                    )}
                    {msg.sender === 'reviewer' && (
                        <div className="border-l-4 border-yellow-500 pl-3">
                            <p className="font-semibold text-yellow-500">Issue: {msg.content.issue}</p>
                            <blockquote className="mt-2 text-sm italic text-gray-500 dark:text-gray-400 border-l-2 border-gray-300 dark:border-gray-500 pl-2">"{msg.content.originalText}"</blockquote>
                            <p className="mt-2 text-sm"><span className="font-semibold">Suggestion:</span> Replace with "{msg.content.suggestion}"</p>
                            {msg.status === 'pending' && (
                                <div className="mt-3 flex gap-2">
                                    <button onClick={() => handleAcceptReview(msg.id)} className="flex items-center gap-1 text-xs px-3 py-1 bg-green-100 dark:bg-green-800 text-green-700 dark:text-green-200 rounded-full hover:bg-green-200 dark:hover:bg-green-700"> <CheckIcon className="w-4 h-4" /> Accept</button>
                                    <button onClick={() => handleRejectReview(msg.id)} className="flex items-center gap-1 text-xs px-3 py-1 bg-red-100 dark:bg-red-800 text-red-700 dark:text-red-200 rounded-full hover:bg-red-200 dark:hover:bg-red-700"><XCircleIcon className="w-4 h-4" /> Reject</button>
                                </div>
                            )}
                            {msg.status !== 'pending' && <p className="mt-3 text-xs font-semibold uppercase text-gray-400">Suggestion {msg.status}.</p>}
                        </div>
                    )}

                    {/* Add to campaign button */}
                    {msg.sender === 'writer' && msg.isFinal && (
                        <button onClick={() => handleAddAsset({ id: msg.id, type: 'text', content: msg.content as string, title: "Final Body Copy" })} className="mt-2 flex items-center gap-1 text-xs font-semibold text-brand-cyan hover:underline">
                            <PlusCircleIcon className="w-4 h-4" /> Add to Campaign
                        </button>
                    )}
                    {msg.sender === 'designer' && msg.isFinal && typeof msg.content === 'string' && (
                        <button onClick={() => handleAddAsset({ id: msg.id, type: 'text', content: msg.content as string, title: "Design Suggestion" })} className="mt-2 flex items-center gap-1 text-xs font-semibold text-brand-cyan hover:underline">
                            <PlusCircleIcon className="w-4 h-4" /> Add to Campaign
                        </button>
                    )}
                </div>
            </div>
        );
    };

    const downloadFile = (filename: string, content: string, mimeType: string) => {
        const blob = new Blob([content], { type: mimeType });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };
    
    const downloadImage = (url: string, filename: string) => {
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    };

    const AgentFilterButton: React.FC<{ agent: Agent | 'all', label: string, icon?: React.FC<{className?: string}> }> = ({ agent, label, icon: Icon }) => {
        const isActive = activeAgentFilter === agent;
        return (
            <button
                onClick={() => setActiveAgentFilter(agent)}
                className={`flex items-center px-3 py-1.5 text-sm font-medium rounded-full transition-colors ${
                    isActive
                        ? 'bg-brand-violet text-white'
                        : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600'
                }`}
            >
                {Icon && <Icon className="w-4 h-4 mr-1.5" />}
                {label}
            </button>
        );
    };

    return (
        <div className="min-h-screen bg-gray-100 dark:bg-gray-800 flex flex-col h-screen">
            <header className="p-4 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center flex-shrink-0">
                <div className="flex-1">
                    <Link to="/dashboard" className="text-sm font-semibold text-brand-cyan hover:underline">&larr; Dashboard</Link>
                </div>
                <div className="text-center mx-4">
                    <h1 className="text-xl font-bold font-display text-gray-900 dark:text-white truncate">AI Creative Studio</h1>
                    <p className="text-sm text-gray-500 dark:text-gray-400 truncate" title={`Campaign: ${currentCampaign ? currentCampaign.name : 'New Campaign'}`}>Campaign: {currentCampaign ? currentCampaign.name : 'New Campaign'}</p>
                </div>
                <div className="flex-1 flex justify-end">
                     <div className="flex items-center space-x-1">
                        <button onClick={handleUndo} disabled={currentHistoryIndex === 0} className="p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed" aria-label="Undo">
                            <UndoIcon className="w-5 h-5" />
                        </button>
                        <button onClick={handleRedo} disabled={currentHistoryIndex >= messageHistory.length - 1} className="p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed" aria-label="Redo">
                            <RedoIcon className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </header>

            <div className="flex-1 grid grid-cols-1 md:grid-cols-4 gap-px bg-gray-300 dark:bg-gray-700 overflow-hidden">
                {/* Main Chat Area */}
                <main className="col-span-1 md:col-span-3 flex flex-col bg-gray-100 dark:bg-gray-800 relative">
                    {/* Agent Filter Bar */}
                    <div className="flex-shrink-0 p-3 bg-white/50 dark:bg-gray-900/50 border-b border-gray-200 dark:border-gray-700 backdrop-blur-sm z-10">
                        <div className="flex items-center space-x-2">
                            <span className="text-sm font-medium text-gray-500 dark:text-gray-400 mr-2">Agent View:</span>
                            <AgentFilterButton agent="all" label="All" />
                            <AgentFilterButton agent="writer" label="Writer" icon={WriterIcon} />
                            <AgentFilterButton agent="designer" label="Designer" icon={DesignerIcon} />
                            <AgentFilterButton agent="reviewer" label="Reviewer" icon={ReviewerIcon} />
                        </div>
                    </div>

                    <div ref={chatContainerRef} className="flex-1 overflow-y-auto p-6 space-y-6">
                        {filteredMessages.map(renderMessage)}
                        {isLoading && activeAgentFilter === 'all' && <div className="flex items-start gap-3"><div className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center bg-gray-200 dark:bg-gray-700"><WriterIcon className="w-5 h-5 text-brand-violet animate-pulse"/></div><div className="p-4 rounded-lg bg-white dark:bg-gray-700">Thinking...</div></div>}
                        <div ref={chatEndRef} />
                    </div>
                    
                    <button
                        onClick={scrollToBottom}
                        className={`absolute z-10 bottom-24 right-6 w-12 h-12 bg-brand-violet text-white rounded-full shadow-lg flex items-center justify-center transition-all duration-300 ease-in-out transform ${
                            showScrollButton ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'
                        }`}
                        aria-label="Scroll to bottom"
                    >
                        <ArrowDownIcon className="w-6 h-6" />
                    </button>
                    
                    {/* Chat Input */}
                    <div className="p-4 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
                        <div className="relative">
                            <input
                                value={prompt}
                                onChange={e => setPrompt(e.target.value)}
                                onKeyDown={e => { if (e.key === 'Enter') handleSendMessage(); }}
                                placeholder="Talk to your AI agents..."
                                className="w-full bg-gray-100 dark:bg-gray-700 rounded-full py-3 px-5 pr-14 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-cyan"
                                disabled={isLoading}
                            />
                            <button onClick={handleSendMessage} disabled={isLoading || !prompt} className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full text-gray-500 hover:text-brand-cyan disabled:text-gray-400 disabled:cursor-not-allowed">
                                <SendIcon className="w-6 h-6" />
                            </button>
                        </div>
                    </div>
                </main>
                
                {/* Asset Panel */}
                <aside className="col-span-1 flex flex-col bg-white dark:bg-gray-900 p-4">
                    <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-700 pb-2">Final Assets</h2>
                    <div className="flex-1 overflow-y-auto space-y-3">
                        {finalAssets.length === 0 ? (
                            <div className="text-center text-sm text-gray-500 dark:text-gray-400 py-10">
                                <p>Your approved assets will appear here.</p>
                                <p>Click the <PlusCircleIcon className="w-4 h-4 inline-block -mt-1"/> icon on a message to add it.</p>
                            </div>
                        ) : (
                            finalAssets.map(asset => (
                                <div key={asset.id} className="bg-gray-100 dark:bg-gray-800 rounded-md p-2 flex items-start gap-3">
                                    <div className="text-brand-cyan flex-shrink-0 mt-1">
                                        {asset.type === 'image' ? <ImageIcon className="w-5 h-5" /> : <FileTextIcon className="w-5 h-5" />}
                                    </div>
                                    <div className="flex-1 text-sm text-gray-700 dark:text-gray-300">
                                        <p className="font-semibold">{asset.type === 'image' ? 'Image Asset' : 'Text Asset'}</p>
                                        <p className="truncate text-xs text-gray-500 dark:text-gray-400">{asset.title}</p>
                                    </div>
                                    <button onClick={() => handleRemoveAsset(asset.id)} className="p-1 text-gray-400 hover:text-red-500">
                                        <XIcon className="w-4 h-4"/>
                                    </button>
                                </div>
                            ))
                        )}
                    </div>
                    <button onClick={() => setIsExportModalOpen(true)} disabled={finalAssets.length === 0} className="mt-4 w-full py-3 text-lg font-semibold text-white bg-gradient-to-r from-brand-violet to-brand-magenta rounded-lg shadow-lg hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed">
                        Approve & Export ({finalAssets.length})
                    </button>
                </aside>
            </div>
            
            {/* Export Modal */}
            {isExportModalOpen && (
                <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
                    <div className="bg-white dark:bg-gray-900 rounded-lg shadow-2xl p-6 max-w-2xl w-full border border-gray-200 dark:border-gray-700 flex flex-col max-h-[90vh]">
                        <div className="flex justify-between items-center mb-4 pb-4 border-b border-gray-200 dark:border-gray-700">
                            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Export Campaign Assets</h2>
                            <button onClick={() => setIsExportModalOpen(false)} className="p-1 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700"><XIcon className="w-6 h-6" /></button>
                        </div>
                        <div className="flex-1 overflow-y-auto pr-2 -mr-2">
                            {finalAssets.map(asset => (
                                <div key={asset.id} className="flex items-center gap-4 py-3 border-b border-gray-100 dark:border-gray-800">
                                    {asset.type === 'image' ?
                                        <img src={asset.content} className="w-16 h-16 object-cover rounded-md flex-shrink-0" alt={asset.title}/> :
                                        <div className="w-16 h-16 flex items-center justify-center bg-gray-100 dark:bg-gray-800 rounded-md flex-shrink-0 text-brand-cyan"><FileTextIcon className="w-8 h-8"/></div>
                                    }
                                    <div className="flex-1">
                                        <p className="font-semibold text-gray-800 dark:text-gray-200">{asset.title}</p>
                                        <p className="text-xs text-gray-500 dark:text-gray-400">{asset.type === 'image' ? 'PNG Image' : 'Text Document'}</p>
                                    </div>
                                    <button onClick={() => {
                                        if (asset.type === 'image') downloadImage(asset.content, `${asset.title.slice(0, 20)}.png`);
                                        else downloadFile(`${asset.title.slice(0, 20)}.txt`, asset.content, 'text/plain');
                                    }} className="flex items-center gap-2 px-3 py-1.5 text-sm bg-gray-200 dark:bg-gray-700 rounded-md hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200">
                                        <DownloadIcon className="w-4 h-4" />
                                        Download
                                    </button>
                                </div>
                            ))}
                        </div>
                        <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700 flex justify-end">
                             <button onClick={() => alert('Packaging and downloading all assets as a ZIP file... (simulation)')} className="px-6 py-2 font-semibold text-white bg-green-600 rounded-lg shadow-lg hover:bg-green-700 transition-colors">
                                Download All (.ZIP)
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default WorkspacePage;