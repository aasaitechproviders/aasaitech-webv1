// ============================================================
// Service pages — one page per service at /services/<slug>.
// Copy is built only from what the rest of the site already says
// (content.js, About, product pages). No prices, client names or
// figures that the site does not already state.
// ============================================================

export const SERVICE_PAGES = [
  // ========================= AI & CHATBOTS =========================
  {
    slug: 'ai-development',
    num: '01',
    icon: 'fa-brain',
    name: 'AI & LLM Development',
    seo: {
      title: 'AI & Chatbot Development Company in Tamil Nadu | Aasai Tech',
      description: 'Custom AI development: RAG chatbots trained on your documents, AI agents, LLM integrations and machine learning, built and run in production by Aasai Tech.',
    },
    h1: 'AI and chatbot development, built for production',
    intro: [
      'Aasai Tech designs, builds and runs AI systems that work on real business data. We build retrieval-augmented generation (RAG) chatbots that answer from your own documents, AI agents that reply to customers across channels, and custom machine learning models for your domain.',
      'This is the same work behind our own products. SupportGent runs AI support agents on websites, WhatsApp, Instagram and email. SmartEDU gives every school an AI tutor trained on its own study materials. BoutiqueAI generates photorealistic virtual try-ons. We bring that experience to your project.',
    ],
    offerings: [
      { title: 'RAG chatbots on your own data', desc: 'Chatbots that read your PDFs, FAQs, policies and web pages, find the most relevant passages with vector search, and answer with grounded, accurate replies instead of guesses.' },
      { title: 'AI agents for support and sales', desc: 'Agents that answer questions, recommend products and take orders on your website, WhatsApp, Instagram and email, around the clock.' },
      { title: 'LLM integration and fine-tuning', desc: 'Connecting models such as Gemini and GPT to your product, with custom system prompts, guardrails and, where it helps, fine-tuning on your data.' },
      { title: 'NLP and machine learning models', desc: 'Classification, extraction, search and prediction models tailored to your data and domain, deployed behind a clean API.' },
      { title: 'Computer vision and generative AI', desc: 'Image understanding and generation features, like the virtual try-on engine behind BoutiqueAI.' },
    ],
    stack: ['Gemini and GPT models', 'RAG pipelines', 'MongoDB Atlas Vector Search', 'Node.js and Python', 'AWS Lambda and S3', 'Azure OpenAI and Google Cloud'],
    related: [
      { label: 'SupportGent: AI agents for every channel', to: '/products/supportgent' },
      { label: 'SmartEDU: an AI tutor for every school', to: '/products/smartedu' },
      { label: 'How a RAG chatbot answers a question', to: '/#ragflow' },
    ],
    faqs: [
      { q: 'What is a RAG chatbot?', a: 'A RAG (retrieval-augmented generation) chatbot first searches your own documents for the passages that match a question, then has a language model write the answer from those passages. That keeps answers grounded in your content rather than the model\'s general knowledge.' },
      { q: 'Can the chatbot work on WhatsApp and Instagram?', a: 'Yes. Our SupportGent platform already runs AI agents on a website widget, WhatsApp Business, Instagram DMs and Gmail, and we build the same multi-channel setup for custom projects.' },
      { q: 'Is our data used to train public AI models?', a: 'No. Your documents are stored in your own knowledge base and used only to answer questions for your business.' },
      { q: 'How much does an AI project cost?', a: 'It depends on the scope, the data involved and where it needs to run. Tell us about your project and we\'ll come back with a clear proposal.' },
    ],
  },

  // ========================= MOBILE =========================
  {
    slug: 'mobile-app-development',
    num: '02',
    icon: 'fa-mobile-alt',
    name: 'Mobile App Development',
    seo: {
      title: 'Mobile App Development Company in Tamil Nadu | Aasai Tech',
      description: 'iOS and Android app development with AI built in: assistants, on-device ML and real-time sync. Aasai Tech builds mobile apps from Kallakurichi, Tamil Nadu.',
    },
    h1: 'Mobile apps for iOS and Android, with AI built in',
    intro: [
      'Aasai Tech builds iOS and Android applications for businesses that want more than a basic app. We design the app, build the backend it talks to, and add AI features where they make the app genuinely more useful: assistants, smart search, image understanding and real-time data.',
      'Because we also build web platforms and cloud infrastructure, one team handles the whole product, from the screens your customers tap to the APIs and database behind them.',
    ],
    offerings: [
      { title: 'iOS and Android apps', desc: 'Native-quality apps for both platforms, designed for speed on everyday phones and flaky mobile networks.' },
      { title: 'AI assistants inside your app', desc: 'Chat assistants and smart search that answer from your own content, the same RAG approach we use in our AI products.' },
      { title: 'On-device ML and camera features', desc: 'Image and camera features that understand what the user shows them, with processing on the device where it makes sense.' },
      { title: 'Real-time sync and offline use', desc: 'Data that stays in sync across devices and keeps working when the connection drops.' },
      { title: 'Backend, APIs and payments', desc: 'Serverless APIs, secure sign-in with Google and Razorpay payments, built by the same team as the app.' },
    ],
    stack: ['iOS and Android', 'React', 'Node.js APIs', 'AWS Lambda and API Gateway', 'MongoDB Atlas', 'Google Sign-In', 'Razorpay'],
    related: [
      { label: 'Web development', to: '/services/web-development' },
      { label: 'AI and chatbot development', to: '/services/ai-development' },
    ],
    faqs: [
      { q: 'Do you build for both iOS and Android?', a: 'Yes. We build apps for both platforms and the backend they connect to.' },
      { q: 'Can you add AI features to an app we already have?', a: 'Yes. We can add assistants, smart search or image features to an existing app through an API, without rebuilding it.' },
      { q: 'Do you also build the backend and admin panel?', a: 'Yes. We build the APIs, database and admin panel alongside the app, so one team owns the whole product.' },
      { q: 'How long does it take to build an app?', a: 'It depends on the features and platforms. Share what you have in mind and we\'ll give you a plan with clear milestones.' },
    ],
  },

  // ========================= WEB =========================
  {
    slug: 'web-development',
    num: '03',
    icon: 'fa-laptop-code',
    name: 'Web Development',
    seo: {
      title: 'Web Development in Kallakurichi, Tamil Nadu | Aasai Tech',
      description: 'SaaS platforms, business websites, portals and e-commerce built with React, Node.js and cloud-native architecture by Aasai Tech in Kallakurichi, Tamil Nadu.',
    },
    h1: 'Web development for SaaS platforms, portals and business websites',
    intro: [
      'Aasai Tech builds modern web platforms: multi-tenant SaaS products, enterprise portals, e-commerce stores and fast, search-friendly business websites. We work with React, Node.js and cloud-native architecture, so what we build is quick to load and easy to grow.',
      'Our own products are web platforms we run every day. SmartEDU gives every school a branded portal with role-based dashboards, and SupportGent lets businesses build and publish AI agents from the browser. For clients, we have built coaching and wellness platforms with appointment booking, client portals and content hubs.',
    ],
    offerings: [
      { title: 'SaaS platforms', desc: 'Multi-tenant products with sign-in, roles, billing and an admin panel, ready to grow from your first customer to thousands.' },
      { title: 'Business websites that rank', desc: 'Fast websites with every page prerendered, clean URLs, structured data and a sitemap, so Google can read them from day one.' },
      { title: 'Portals and dashboards', desc: 'Customer, partner and staff portals with role-based access, reports and the workflows your team already uses.' },
      { title: 'E-commerce and payments', desc: 'Online stores and booking flows with Razorpay payments and order management.' },
      { title: 'Booking and content platforms', desc: 'Appointment booking, client management and content hubs, like the platforms we built for HappySoul Coaching and The Alchemy of Living.' },
    ],
    stack: ['React and Vite', 'Node.js and Express', 'AWS Lambda and API Gateway', 'MongoDB Atlas', 'Cloudflare', 'Razorpay', 'Google Sign-In'],
    related: [
      { label: 'Our client work', to: '/#clients' },
      { label: 'SmartEDU: a multi-tenant school platform', to: '/products/smartedu' },
      { label: 'Cloud and DevOps', to: '/services/cloud-devops' },
    ],
    faqs: [
      { q: 'Will my website be SEO-friendly?', a: 'Yes. We prerender every page so search engines see the full text, give each page its own title and description, and add structured data and a sitemap.' },
      { q: 'Can you redesign or rebuild an existing website?', a: 'Yes. We can rebuild an existing site on a modern stack and keep or redirect your existing URLs, which helps protect your search rankings.' },
      { q: 'Do you host and maintain the site after launch?', a: 'We can deploy on cloud platforms such as Cloudflare and AWS and look after updates. Tell us what level of support you need.' },
      { q: 'Do you build e-commerce sites with Indian payments?', a: 'Yes. We integrate Razorpay for payments, which supports UPI, cards and net banking.' },
    ],
  },

  // ========================= CLOUD =========================
  {
    slug: 'cloud-devops',
    num: '04',
    icon: 'fa-cloud',
    name: 'Cloud & DevOps',
    seo: {
      title: 'Cloud & DevOps Services: AWS, Azure, GCP | Aasai Tech',
      description: 'AWS, Azure and Google Cloud deployments, serverless backends, Cloudflare edge setup and CI/CD pipelines from Aasai Tech, an AI-first studio in Tamil Nadu.',
    },
    h1: 'Cloud and DevOps on AWS, Azure and Google Cloud',
    intro: [
      'Aasai Tech sets up and runs the infrastructure that modern apps need: serverless backends, managed databases, edge delivery and automated deployments. We work across AWS, Microsoft Azure and Google Cloud, with Cloudflare at the edge.',
      'We run our own products this way. SmartEDU and our AI assistant run on AWS Lambda and API Gateway with Amazon S3 storage, and our websites are delivered through Cloudflare. We bring the same setup to your project, sized for what you need today and ready to scale.',
    ],
    offerings: [
      { title: 'Serverless architecture', desc: 'APIs on AWS Lambda and API Gateway that scale with demand and cost little when traffic is quiet.' },
      { title: 'Cloud migration and setup', desc: 'Moving apps and data to AWS, Azure or Google Cloud, with environments, permissions and backups set up properly.' },
      { title: 'Cloudflare edge and security', desc: 'DNS, CDN, caching and security rules on Cloudflare so your site loads fast and stays protected.' },
      { title: 'CI/CD pipelines', desc: 'Automated build, test and deploy pipelines, so every change goes live the same safe way.' },
      { title: 'Databases and storage', desc: 'MongoDB Atlas, including vector search for AI features, and encrypted storage on Amazon S3.' },
    ],
    stack: ['AWS Lambda, API Gateway and S3', 'Microsoft Azure', 'Google Cloud', 'Cloudflare', 'MongoDB Atlas', 'GitHub Actions'],
    related: [
      { label: 'Web development', to: '/services/web-development' },
      { label: 'System integration', to: '/services/system-integration' },
    ],
    faqs: [
      { q: 'Which cloud platform should we use?', a: 'It depends on what you already use and what you\'re building. We work across AWS, Azure and Google Cloud and will recommend the simplest fit.' },
      { q: 'What does serverless mean for our costs?', a: 'With serverless, you pay for the requests your app actually handles rather than for servers that sit idle, which usually suits new and growing products.' },
      { q: 'Can you set up Cloudflare for our existing website?', a: 'Yes. We can move your DNS to Cloudflare and set up caching, HTTPS and security rules, planned so your site stays online.' },
      { q: 'Can you set up automatic deployments?', a: 'Yes. We set up pipelines so every change is built, tested and deployed automatically.' },
    ],
  },

  // ========================= INTEGRATION =========================
  {
    slug: 'system-integration',
    num: '05',
    icon: 'fa-cogs',
    name: 'System Integration',
    seo: {
      title: 'System Integration Services: CRM, ERP & AI | Aasai Tech',
      description: 'Connect AI to your existing CRM, ERP, APIs and workflows. Aasai Tech integrates chatbots, payments and business systems so your tools work together.',
    },
    h1: 'System integration that connects AI to the tools you already use',
    intro: [
      'Most businesses do not need to replace their software. They need it to work together. Aasai Tech connects AI capabilities to your existing CRM, ERP, APIs and business workflows, so information moves between systems without copying and pasting.',
      'Integration is at the heart of our own products. SupportGent connects AI agents to WhatsApp, Instagram, Gmail and Razorpay payments. SmartEDU signs users in with Google and syncs study materials into its AI tutor. We build the same kind of reliable connections for you.',
    ],
    offerings: [
      { title: 'AI in your existing systems', desc: 'Adding chatbots, smart search and automatic replies to the CRM, helpdesk or website you already run.' },
      { title: 'CRM and ERP integration', desc: 'Syncing customers, orders and stock between your CRM, ERP and other tools through their APIs.' },
      { title: 'Messaging channels', desc: 'Connecting WhatsApp Business, Instagram and Gmail so messages reach one inbox and can be answered automatically.' },
      { title: 'Payments and sign-in', desc: 'Razorpay payments and Google sign-in, added to your app or website.' },
      { title: 'Custom APIs and automation', desc: 'APIs and background jobs that move data between systems on a schedule or as events happen.' },
    ],
    stack: ['REST APIs and webhooks', 'WhatsApp Business and Instagram (Meta)', 'Gmail', 'Razorpay', 'Google OAuth', 'Node.js and AWS Lambda'],
    related: [
      { label: 'SupportGent: one inbox for every channel', to: '/products/supportgent' },
      { label: 'AI and chatbot development', to: '/services/ai-development' },
    ],
    faqs: [
      { q: 'Can you connect a chatbot to our CRM?', a: 'Yes, as long as the CRM offers an API. The chatbot can look up customer details and create or update records.' },
      { q: 'Do we have to replace our current software?', a: 'No. Integration work connects the tools you already use, so your team keeps working the way it does today.' },
      { q: 'Can you connect WhatsApp to our website chat?', a: 'Yes. Our SupportGent platform already brings the website widget, WhatsApp, Instagram and Gmail into one inbox.' },
      { q: 'What if our system has no API?', a: 'We\'ll look at what is possible, such as exports, webhooks or a database connection, and recommend the safest option.' },
    ],
  },

  // ========================= TRAINING =========================
  {
    slug: 'technical-training',
    num: '06',
    icon: 'fa-chalkboard-teacher',
    name: 'Technical Training',
    seo: {
      title: 'Corporate AI & Full-Stack Training, Tamil Nadu | Aasai Tech',
      description: 'Hands-on corporate training in AI and machine learning, full-stack development and cloud, taught by the team that builds Aasai Tech\'s AI products.',
    },
    h1: 'Hands-on technical training in AI, full-stack development and cloud',
    intro: [
      'Aasai Tech runs hands-on training programs for teams that want to build with AI, modern web technologies and the cloud. The sessions are taught by the same people who build and run our AI products, so the examples come from real production work rather than slides.',
      'Programs suit teams at every level, from developers taking their first steps with large language models to experienced engineers who want to ship RAG systems and serverless apps.',
    ],
    offerings: [
      { title: 'AI and machine learning', desc: 'How large language models work, prompt design, RAG pipelines, vector search and building AI features into real apps.' },
      { title: 'Full-stack development', desc: 'Building web apps with React and Node.js, from the first screen to a deployed product.' },
      { title: 'Cloud technologies', desc: 'Serverless backends on AWS, cloud storage and databases, and deploying through Cloudflare.' },
      { title: 'Programs shaped to your team', desc: 'Topics, depth and pace chosen around your team\'s current skills and the projects they are working on.' },
    ],
    stack: ['Gemini and GPT', 'RAG and vector search', 'React and Node.js', 'AWS Lambda', 'MongoDB Atlas', 'Cloudflare'],
    related: [
      { label: 'About Aasai Tech', to: '/about' },
      { label: 'AI and chatbot development', to: '/services/ai-development' },
    ],
    faqs: [
      { q: 'Who is the training for?', a: 'Teams at every level, from developers new to AI to experienced engineers who want to build production AI systems.' },
      { q: 'Is the training hands-on?', a: 'Yes. Participants build working examples during the sessions, based on the way we build our own products.' },
      { q: 'Can the program be tailored to our team?', a: 'Yes. We shape the topics and depth around your team\'s skills and the projects they are working on.' },
      { q: 'How do we book a program?', a: 'Contact us with your team size and the topics you want to cover, and we\'ll send you a proposal.' },
    ],
  },
]
