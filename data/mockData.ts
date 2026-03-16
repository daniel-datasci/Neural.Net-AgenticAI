import React from 'react';

// --- TYPE DEFINITIONS ---
export type Agent = 'user' | 'writer' | 'designer' | 'reviewer';
export type AssetType = 'text' | 'image';

export type BaseMessage = {
    id: string;
    sender: Agent;
};

export type UserMessage = BaseMessage & { sender: 'user'; content: string };

export type DesignAdvice = {
    title: string;
    sections: {
        heading: string;
        body: string; // This can be markdown
    }[];
};

export type WriterMessage = BaseMessage & { sender: 'writer'; content: string | React.ReactNode; isFinal?: boolean };

export type DesignerMessage = BaseMessage & { 
    sender: 'designer'; 
    content: string | { 
        text: string; 
        visuals: { src: string; prompt: string }[] 
    } | DesignAdvice;
    isFinal?: boolean;
};
export type ReviewerMessage = BaseMessage & {
    sender: 'reviewer';
    content: {
        targetMessageId: string;
        originalText: string;
        suggestion: string;
        issue: string;
    };
    status: 'pending' | 'accepted' | 'rejected';
};

export type ChatMessage = UserMessage | WriterMessage | DesignerMessage | ReviewerMessage;

export type FinalAsset = {
    id: string;
    type: AssetType;
    content: string; // URL for images, text for copy
    title: string;
};


export const fakeAnalytics = {
  totalCampaigns: 18,
  totalImagesGenerated: 14,
  averageGenerationTime: "6.4 sec",
  brandComplianceScore: "92%",
  legalClearanceRate: "97.5%",
  activeUsers: 14,
};

// FIX: Add 'as const' to have TypeScript infer specific string literal types for 'status',
// resolving the type incompatibility with the 'CampaignStatus' union type in DashboardPage.tsx.
export const fakeCampaigns = [
  {
    id: 'CAMP-001',
    name: 'AquaPure Bottle Launch',
    lastUpdated: '3 days ago',
    status: 'Completed',
  },
  {
    id: 'CAMP-002',
    name: 'Spring Fashion Collection',
    lastUpdated: '1 week ago',
    status: 'Completed',
  },
  {
    id: 'CAMP-003',
    name: 'TechGadget Pro Pre-order',
    lastUpdated: '2 hours ago',
    status: 'Generating',
  },
  {
    id: 'CAMP-004',
    name: 'Local Cafe Grand Opening',
    lastUpdated: '1 day ago',
    status: 'Draft',
  },
] as const;

export const fakeActivities = [
  {
    id: "CAMP-87231",
    product: "Eco-Friendly Water Bottle",
    platform: "Instagram",
    tone: "Minimal, clean",
    timestamp: "2025-11-13T10:45:00",
    status: "Completed",
    images: [
      "https://images.unsplash.com/photo-1553456558-aff6328ee048?q=80&w=400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1602143407151-7111542de6e8?q=80&w=400&auto=format&fit=crop"
    ]
  },
  {
    id: "CAMP-87211",
    product: "Wireless Earbuds X3",
    platform: "Facebook",
    tone: "Energetic, futuristic",
    timestamp: "2025-11-12T18:20:00",
    status: "Completed",
    images: [
      "https://images.unsplash.com/photo-1606741965326-cb990ae13220?q=80&w=400&auto=format&fit=crop"
    ]
  },
  {
    id: "CAMP-87198",
    product: "Sport Shoes Velocity Pro",
    platform: "Instagram",
    tone: "Bold and aggressive",
    timestamp: "2025-11-12T09:15:00",
    status: "Completed",
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=400&auto=format&fit=crop"
    ]
  }
];

export const fakeQuote = "Powered by Agentic AI — where creativity collaborates.";

export const workflowMock = [
    {
      agent: "WriterAgent",
      status: "✔ Completed",
      duration: "2.1s",
      output: "Introducing Velocity Pro — engineered for speed, crafted for comfort."
    },
    {
      agent: "DesignerAgent",
      status: "✔ Image Generated",
      duration: "3.8s",
      output: "2 images generated in SDXL"
    },
    {
      agent: "BrandCheckerAgent",
      status: "✔ Passed",
      duration: "1.1s",
      output: "No brand guideline violations detected"
    },
    {
      agent: "LegalAgent",
      status: "⚠ Minor claims softened",
      duration: "0.8s",
      output: "Potential misleading words found: 'fastest'. Replaced with 'enhanced speed'."
    },
    {
      agent: "PublisherAgent",
      status: "✔ Packaged",
      duration: "0.5s",
      output: "Campaign ready for export."
    }
  ];

export const asciiDiagram = `┌─────────────────────────┐
│      User Request       │
└─────────────┬───────────┘
              │
     ┌────────▼────────┐
     │    WriterAgent   │
     └────────┬────────┘
              │
     ┌────────▼────────┐
     │   DesignerAgent  │
     └────────┬────────┘
              │
     ┌────────▼────────┐
     │ BrandCheckerAgent│
     └────────┬────────┘
              │
     ┌────────▼────────┐
     │   LegalAgent     │
     └────────┬────────┘
              │
     ┌────────▼────────┐
     │ PublisherAgent   │
     └────────┬────────┘
              │
      ┌───────▼────────┐
      │ Final Campaign  │
      └─────────────────┘`;

// --- MOCK CHAT DATA ---

export const defaultWorkspaceMessages: ChatMessage[] = [
    { id: 'w1', sender: 'writer', content: "Hello! Based on your brief for 'Equinox Summer Sale', I've drafted a few taglines. Which one resonates?", isFinal: false },
    { id: 'u1', sender: 'user', content: "Let's go with 'The Solstice is Calling'. Please write some body copy for a social media post." },
    {
        id: 'w2',
        sender: 'writer',
        content: "Here's a draft: 'This season, answer the call of the sun. Our Equinox collection is finally here, offering the fastest-drying fabrics and coolest styles to make your summer unforgettable. Shop now and own the solstice!'",
        isFinal: false
    },
    {
        id: 'r1',
        sender: 'reviewer',
        content: {
            targetMessageId: 'w2',
            originalText: "Here's a draft: 'This season, answer the call of the sun. Our Equinox collection is finally here, offering the fastest-drying fabrics and coolest styles to make your summer unforgettable. Shop now and own the solstice!'",
            suggestion: "Here's a draft: 'This season, answer the call of the sun. Our Equinox collection is finally here, offering quick-drying fabrics and cool styles to make your summer unforgettable. Shop now and own the solstice!'",
            issue: "Unsubstantiated Claim"
        },
        status: 'pending'
    }
];

export const campaignWorkspaces: Record<string, ChatMessage[]> = {
    'CAMP-001': [
        { id: 'd1', sender: 'designer', content: 'Welcome to the AquaPure Bottle Launch campaign! To start, what kind of visual style are you envisioning? Minimalist, rugged, futuristic?'},
        { id: 'u1', sender: 'user', content: 'Let\'s go with minimalist and clean. Can you generate an image of our bottle on a white background with a single drop of water splashing beside it?'},
        { 
            id: 'd2', 
            sender: 'designer', 
            content: {
                text: "Of course. Here is a minimalist product shot.",
                visuals: [{ src: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?q=80&w=400&auto=format&fit=crop', prompt: 'A sleek, minimalist water bottle on a white background with a single drop of water splashing.' }]
            }
        },
        { id: 'u2', sender: 'user', content: 'Perfect. Now, can the writer agent come up with a tagline?'},
        { id: 'w1', sender: 'writer', content: 'How about: "AquaPure: Purity in every drop."?'},
    ],
    'CAMP-002': [
         { id: 'w1', sender: 'writer', content: "For the Spring Fashion Collection, I'm thinking of a headline like: 'Bloom into a New Season'. What do you think?"},
         { id: 'u1', sender: 'user', content: 'I like it. Can you write some social media copy to go with it?'},
         { id: 'w2', sender: 'writer', content: "Absolutely. Here's a draft: 'Whispers of spring are in the air. Discover fresh silhouettes, vibrant colors, and timeless styles in our new collection. It's time to bloom.'", isFinal: true},
    ],
    'CAMP-003': [
        { id: 'd1', sender: 'designer', content: 'For the TechGadget Pro, we need a striking visual. How about a hero shot of the device with a dark, moody background and neon accents to highlight its features?'},
        { id: 'u1', sender: 'user', content: 'Yes, generate that please.'},
        { 
            id: 'd2', 
            sender: 'designer', 
            content: {
                text: "Here is the hero shot for the TechGadget Pro.",
                visuals: [{ src: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=400&auto=format&fit=crop', prompt: 'Sleek tech gadget on a dark background with neon light trails.' }]
            }
        },
    ],
    'CAMP-004': [
        { id: 'w1', sender: 'writer', content: 'For the Local Cafe Grand Opening, let\'s create a warm and inviting tone. How about this copy for a flyer: "Your daily grind just got better. Join us for our grand opening this Saturday! Free coffee for the first 50 guests."' },
        { id: 'u1', sender: 'user', content: 'Sounds great. Can the designer create a simple, rustic-style visual to go with that?' },
        { 
            id: 'd1', 
            sender: 'designer', 
            content: {
                text: "Here's a cozy, rustic visual for the cafe opening.",
                visuals: [{ src: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=400&auto=format&fit=crop', prompt: 'A cozy local cafe with a rustic vibe, warm lighting.' }]
            }
        },
    ]
};


// FIX: Add and export fakeBlogPosts to resolve module not found errors.
export const fakeBlogPosts = [
  {
    id: 1,
    slug: 'the-rise-of-collaborative-ai',
    category: 'AI & Creativity',
    title: 'The Rise of Collaborative AI: Your Next Creative Partner',
    author: 'Riya Thakur',
    authorImageUrl: 'https://api.dicebear.com/8.x/notionists/svg?seed=Riya%20Thakur',
    date: 'Oct 26, 2025',
    readTime: '6 min read',
    imageUrl: 'https://images.unsplash.com/photo-1677756119517-756a188d2d94?q=80&w=800&auto=format&fit=crop',
    bannerImageUrl: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?q=80&w=1600&auto=format&fit=crop',
    excerpt: 'AI is evolving from a simple tool into a true creative collaborator. Discover how multi-agent systems are changing the landscape of digital art and marketing.',
    content: `<p>The conversation around artificial intelligence in creative fields is often dominated by a single, powerful verb: <strong>generate</strong>. We ask AI to generate images, generate copy, generate ideas. But this one-dimensional view misses a profound evolution that's happening right now. AI is shifting from a simple tool into a true creative collaborator, and at the heart of this change are multi-agent systems.</p>
    <h3>From Vending Machine to Co-Pilot</h3>
    <p>Traditional generative AI models often feel like creative vending machines. You insert a prompt (your coin), and an asset comes out. While impressive, this process is transactional and lacks the iterative, conversational flow that defines real creative work. If the output isn't quite right, you're often forced to start over with a new, slightly different prompt, hoping for a better result.</p>
    <img src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=1200&auto=format&fit=crop" alt="A team of creatives collaborating around a table." />
    <p>This is where multi-agent systems, like the one powering Neural.Net, change the game. Instead of a single, monolithic AI, we have a team of specialized agents working in concert.</p>
    <ul>
        <li>The <strong>Writer Agent</strong> understands narrative, tone, and rhythm.</li>
        <li>The <strong>Designer Agent</strong> thinks in color palettes, layouts, and visual hierarchy.</li>
        <li>The <strong>Brand Reviewer</strong> acts as a guardian, ensuring every output aligns with established guidelines.</li>
    </ul>
    <h3>How Collaboration Unlocks Potential</h3>
    <p>Imagine you're launching a new product. You provide a simple brief. The Writer Agent immediately drafts ten different taglines. You pick one. Instantly, the Designer Agent receives that tagline and generates three visual mood boards that match its tone. You select a mood board, and the Writer Agent refines the body copy to align with the chosen aesthetic. This back-and-forth isn't just a workflow; it's a conversation. It's a partnership.</p>
    <p>This collaborative approach doesn't just make the process faster; it makes it smarter. It helps bridge the gap between idea and execution, ensuring that the final campaign is cohesive, intentional, and more powerful than the sum of its parts. The future of creativity isn't about replacing the artist; it's about giving them the ultimate co-pilot.</p>`,
  },
  {
    id: 2,
    slug: 'designing-with-intent',
    category: 'Case Study',
    title: 'Designing with Intent: How "AquaPure" Found its Voice',
    author: 'Sara Dhoundiyal',
    authorImageUrl: 'https://api.dicebear.com/9.x/notionists/svg?seed=Avery',
    date: 'Oct 15, 2025',
    readTime: '4 min read',
    imageUrl: 'https://plus.unsplash.com/premium_photo-1663036326613-61f71789a1c1?q=80&w=800&auto=format&fit=crop',
    bannerImageUrl: 'https://images.unsplash.com/photo-1543270225-3532a6934661?q=80&w=1600&auto=format&fit=crop',
    excerpt: 'A deep dive into how our AI agents took a simple brief for a water bottle and generated a full-scale, brand-compliant marketing campaign in under an hour.',
    content: `<p>How do you build a brand for a product as simple as a water bottle? That was the challenge for "AquaPure." Their brief was straightforward but vague: "We need a marketing campaign for our new eco-friendly water bottle. We want it to feel clean, modern, and trustworthy." In the past, this would kick off weeks of meetings, mood boards, and revisions. With Neural.Net, it took less than an hour.</p>
    <h3>Step 1: The Initial Brief</h3>
    <p>The client input the core concepts into the Campaign Composer: "AquaPure," "eco-friendly," "clean," "modern," "trustworthy." This formed the foundational knowledge for our AI agents.</p>
    <h3>Step 2: The First Spark</h3>
    <p>Within seconds, the AI agents began their collaborative process:</p>
    <ul>
        <li>The <strong>Writer Agent</strong> proposed several taglines, including "Purity in Every Drop," "Sustainably Simple," and "Your Water, Perfected."</li>
        <li>Simultaneously, the <strong>Designer Agent</strong> generated three distinct color palettes: one based on cool blues and greens, another on minimalist grayscale, and a third using earthy tones.</li>
    </ul>
    <p>The client selected "Purity in Every Drop" and the cool-toned color palette.</p>
    <h3>Step 3: The Iterative Conversation</h3>
    <p>With the core direction set, the client entered the AI Workspace. Their first prompt was: "Generate a hero image for a website banner." The Designer Agent produced a stunning 3D render of the bottle with a water splash. The client's feedback: "I like it, but can we make the splash more dynamic and show a hint of a mint leaf?" The Designer Agent regenerated the image in under 30 seconds, perfectly incorporating the feedback.</p>
    <img src="https://images.unsplash.com/photo-1587424436990-23359d5b4a62?q=80&w=1200&auto=format&fit=crop" alt="A designer sketching on a tablet, representing the creative feedback process." />
    <h3>Step 4: Building the Campaign</h3>
    <p>From there, the campaign rapidly took shape. The Writer Agent crafted social media posts, email newsletters, and ad copy, all built around the "Purity in Every Drop" tagline. The Designer Agent created Instagram stories, Facebook ads, and poster designs, all adhering to the chosen color palette and minimalist aesthetic. The Brand Reviewer quietly worked in the background, flagging a piece of copy that made an unsubstantiated health claim and suggesting a legally compliant alternative.</p>
    <p>In just 58 minutes, AquaPure went from a simple idea to a full-scale, brand-compliant marketing campaign, ready for export. This case study isn't just about speed; it's about the power of intentional, AI-driven collaboration to build a cohesive and compelling brand from the ground up.</p>`,
  },
  {
    id: 3,
    slug: 'the-ethics-of-generative-art',
    category: 'Future of Tech',
    title: 'The Ethics of Generative Art: Ownership in the Age of AI',
    author: 'Shahil Choudhary',
    authorImageUrl: 'https://api.dicebear.com/8.x/notionists/svg?seed=Shahil%20Choudhary',
    date: 'Sep 28, 2025',
    readTime: '3 min read',
    imageUrl: 'https://images.unsplash.com/photo-1599420186946-7b6fb4e297f0?q=80&w=800&auto=format&fit=crop',
    bannerImageUrl: 'https://images.unsplash.com/photo-1620712943543-95fc69634367?q=80&w=1600&auto=format&fit=crop',
    excerpt: 'As AI-generated content becomes more sophisticated, questions of copyright and ownership are more critical than ever. We explore the legal and ethical landscape.',
    content: `<p>As AI-generated content becomes more sophisticated and widespread, the conversations around copyright, ownership, and ethics are more critical than ever. When an algorithm can create a breathtaking piece of art, who is the artist? When a machine learns from a million images, does it owe anything to the creators of those images? These are not just philosophical questions; they are foundational challenges to the future of creativity.</p>
    <h3>The Question of Authorship</h3>
    <p>Traditionally, copyright law protects works created by a human author. AI complicates this. Is the "author" the person who wrote the prompt, the developers who trained the model, or the company that owns the AI? There is no global consensus, creating a gray area that can be unsettling for creators and businesses alike.</p>
    <h3>Training Data and Fair Use</h3>
    <p>A generative model is only as good as the data it's trained on. Many large models are trained on vast datasets scraped from the internet, which often include copyrighted works without the original artist's permission. The debate rages on whether this constitutes "fair use" for the purpose of learning, or if it's a form of mass-scale copyright infringement. For true ethical generation, the provenance of training data matters immensely.</p>
    <img src="https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1200&auto=format&fit=crop" alt="Green computer code on a screen, representing AI training data." />
    <h3>Our Commitment at Neural.Net</h3>
    <p>We believe the path forward requires a firm, creator-centric stance. Here's our commitment:</p>
    <ul>
        <li><strong>You Own What You Create:</strong> First and foremost, you, the user, own the copyright to the final, unique campaign assets you generate on our platform. Your creativity and direction are the primary authorial forces.</li>
        <li><strong>Ethical Sourcing:</strong> We are committed to training our models on licensed, public domain, and ethically sourced datasets. We believe in compensating artists and respecting intellectual property.</li>
        <li><strong>Transparency in Collaboration:</strong> Our multi-agent system is designed to be transparent. You are in the driver's seat, making the key creative decisions. The AI is your collaborator, not an autonomous creator acting in the dark.</li>
    </ul>
    <p>The age of AI is here, and navigating its ethical landscape is a collective responsibility. By prioritizing creator ownership and transparency, we can build a future where AI empowers artists without undermining the value of their work.</p>`,
  }
];