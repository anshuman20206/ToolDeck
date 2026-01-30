

export type RoadmapResource = {
    name: string;
    url: string;
};

export type RoadmapStage = {
    title: string;
    description: string;
    skills?: string[];
    resources?: RoadmapResource[];
    aiTip?: string;
};

export type Roadmap = {
    id: string;
    title: string;
    description:string;
    stages: RoadmapStage[];
    isComplete?: boolean;
};

const placeholderStages: RoadmapStage[] = [
    {
        title: "Coming Soon",
        description: "This roadmap is currently under construction. Check back soon for a detailed guide!",
    }
];

export const ROADMAPS: Roadmap[] = [
    {
        id: 'frontend',
        title: 'Frontend Developer',
        description: 'Learn how to build beautiful and interactive user interfaces for the web.',
        isComplete: true,
        stages: [
            {
                title: 'Getting Started: The Basics',
                description: 'Every great journey starts with a solid foundation. These are the absolute essentials for any web developer.',
                skills: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'Git & GitHub', 'Browser DevTools'],
                resources: [
                    { name: 'MDN Web Docs', url: 'https://developer.mozilla.org/' },
                    { name: 'freeCodeCamp', url: 'https://www.freecodecamp.org/' },
                ],
                aiTip: 'Ask an AI like Gemini to "Explain the CSS box model like I\'m five" or "Give me a simple JavaScript coding challenge for a beginner."'
            },
            {
                title: 'Core Skills: Frameworks & Styling',
                description: 'Now that you have the basics, it\'s time to learn the tools that modern frontend developers use every day to build complex applications.',
                skills: ['React', 'Next.js', 'Tailwind CSS', 'TypeScript', 'Responsive Design'],
                resources: [
                    { name: 'React Official Docs', url: 'https://react.dev/' },
                    { name: 'Next.js Learn', url: 'https://nextjs.org/learn' },
                    { name: 'Tailwind CSS Docs', url: 'https://tailwindcss.com/docs' },
                ],
                aiTip: 'Use an AI tool to "Convert this CSS to Tailwind CSS" or "Explain what React hooks are and give me an example."'
            },
            {
                title: 'Intermediate: State Management & APIs',
                description: 'Learn how to manage application state and fetch data from external sources.',
                skills: ['State Management (Zustand, Redux)', 'Fetching Data (Fetch API, Axios)', 'REST APIs', 'GraphQL (Basics)'],
                resources: [
                    { name: 'Zustand GitHub', url: 'https://github.com/pmndrs/zustand' },
                    { name: 'How to GraphQL', url: 'https://www.howtographql.com/' },
                ],
                aiTip: 'Prompt an AI to "Create a simple React component that fetches and displays data from a public API like https://jsonplaceholder.typicode.com/users."'
            },
            {
                title: 'Advanced Skills: Performance & Testing',
                description: 'Write professional, production-ready code by focusing on performance optimization and testing.',
                skills: ['Performance Optimization', 'Jest', 'React Testing Library', 'CI/CD Basics', 'Webpack/Vite'],
                resources: [
                    { name: 'web.dev by Google', url: 'https://web.dev/learn/performance' },
                    { name: 'Testing Library Docs', url: 'https://testing-library.com/docs/react-testing-library/intro/' },
                ],
                aiTip: 'Ask an AI to "Write a unit test for this React component using Jest and React Testing Library."'
            },
            {
                title: 'Build & Deploy: Showcase Your Work',
                description: 'A portfolio of projects is crucial for landing a job. Here are some ideas to get you started.',
                skills: ['Portfolio Website', 'E-commerce Site Clone', 'Interactive Dashboard', 'Blogging Platform'],
                resources: [
                    { name: 'Vercel', url: 'https://vercel.com/' },
                    { name: 'Netlify', url: 'https://www.netlify.com/' },
                ],
                aiTip: 'Use an AI to "Give me 5 creative project ideas for a frontend developer portfolio."'
            }
        ]
    },
    {
        id: 'backend',
        title: 'Backend Developer',
        description: 'Learn to build the server-side logic that powers applications from behind the scenes.',
        isComplete: true,
        stages: [
            {
                title: 'Foundations: Language & Servers',
                description: 'Choose a language and understand the fundamentals of how servers operate.',
                skills: ['Node.js (JavaScript/TypeScript)', 'Python', 'Go', 'Git & GitHub', 'Terminal/CLI Usage'],
                resources: [
                    { name: 'Node.js Official Docs', url: 'https://nodejs.org/en/docs/' },
                    { name: 'The Go Tour', url: 'https://go.dev/tour/' },
                ],
                aiTip: 'Ask Gemini: "Compare Node.js, Python (Django/Flask), and Go for building a REST API."'
            },
            {
                title: 'Core Skills: Frameworks & Databases',
                description: 'Master a web framework and learn how to store and retrieve data effectively.',
                skills: ['Express (Node.js)', 'Django (Python)', 'SQL (PostgreSQL)', 'NoSQL (MongoDB)', 'REST API Design'],
                resources: [
                    { name: 'Express.js Docs', url: 'https://expressjs.com/' },
                    { name: 'PostgreSQL Tutorial', url: 'https://www.postgresqltutorial.com/' },
                ],
                aiTip: 'Prompt an AI: "Give me a starter Express.js boilerplate for a REST API with a connection to PostgreSQL."'
            },
            {
                title: 'Intermediate: Authentication & Caching',
                description: 'Secure your applications and make them faster with authentication and caching strategies.',
                skills: ['JWT Authentication', 'OAuth 2.0', 'Password Hashing', 'Redis', 'Caching Patterns'],
                resources: [
                    { name: 'The JWT Handbook', url: 'https://jwt.io/introduction' },
                    { name: 'Redis University', url: 'https://university.redis.com/' },
                ],
                aiTip: 'Ask your AI assistant: "Explain how JWT-based authentication works in a web application, step by step."'
            },
            {
                title: 'Advanced: Architecture & Scalability',
                description: 'Learn to design systems that are robust, scalable, and easy to maintain.',
                skills: ['Microservices', 'Docker', 'Kubernetes', 'CI/CD (GitHub Actions)', 'Message Queues (RabbitMQ/Kafka)'],
                resources: [
                    { name: 'Docker Get Started', url: 'https://www.docker.com/get-started/' },
                    { name: 'Microservices.io', url: 'https://microservices.io/' },
                ],
                aiTip: 'Use an AI to "Explain the difference between monolithic and microservices architecture and the trade-offs of each."'
            }
        ]
    },
    {
        id: 'fullstack',
        title: 'Full Stack Developer',
        description: 'Become a versatile developer who can build and manage both the frontend and backend of an application.',
        isComplete: true,
        stages: [
            {
                title: 'Stage 1: Master the Frontend',
                description: 'Start by building a strong foundation in frontend development. Complete the first two stages of the Frontend Roadmap.',
                skills: ['HTML/CSS/JS', 'React/Next.js', 'Tailwind CSS', 'TypeScript'],
                resources: [
                    { name: 'MDN Web Docs', url: 'https://developer.mozilla.org/' },
                    { name: 'Next.js Learn', url: 'https://nextjs.org/learn' },
                ],
                aiTip: 'Ask an AI: "What are the most important concepts to master in React before moving to backend development?"'
            },
            {
                title: 'Stage 2: Conquer the Backend',
                description: 'Learn the server-side skills needed to power your applications. Complete the first two stages of the Backend Roadmap.',
                skills: ['Node.js/Express', 'Databases (SQL/NoSQL)', 'REST API Design'],
                resources: [
                    { name: 'Node.js Guides', url: 'https://nodejs.org/en/docs/guides' },
                    { name: 'SQLBolt', url: 'https://sqlbolt.com/' },
                ],
                aiTip: 'Use Gemini to "Generate a simple schema for a blog application using PostgreSQL."'
            },
            {
                title: 'Stage 3: Connect Frontend to Backend',
                description: 'Learn how to make the client and server communicate with each other.',
                skills: ['Data Fetching in React', 'State Management', 'CORS', 'Full Stack Frameworks (Next.js)'],
                resources: [
                    { name: 'TanStack Query', url: 'https://tanstack.com/query/latest' },
                ],
                aiTip: 'Prompt your AI: "Show me an example of a Next.js App Router server component fetching data from an external API."'
            },
            {
                title: 'Stage 4: Authentication & Deployment',
                description: 'Learn to secure your application and deploy it to the world.',
                skills: ['Authentication (NextAuth, Clerk)', 'Deployment (Vercel, AWS)', 'Environment Variables', 'CI/CD'],
                resources: [
                    { name: 'NextAuth.js Docs', url: 'https://next-auth.js.org/' },
                    { name: 'Clerk Docs', url: 'https://clerk.com/docs' },
                ],
                aiTip: 'Ask an AI: "What are the essential environment variables I need for a full stack Next.js application?"'
            }
        ]
    },
    {
        id: 'ai-ml',
        title: 'AI/ML Engineer',
        description: 'Dive into the world of artificial intelligence and machine learning to build intelligent systems.',
        isComplete: true,
        stages: [
            {
                title: 'Foundations: Math & Python',
                description: 'AI/ML is built on a strong foundation of mathematics and proficient programming.',
                skills: ['Python', 'NumPy', 'Pandas', 'Linear Algebra', 'Calculus', 'Probability & Statistics'],
                resources: [
                    { name: 'Khan Academy Math', url: 'https://www.khanacademy.org/math' },
                    { name: 'Python for Data Science Handbook', url: 'https://jakevdp.github.io/PythonDataScienceHandbook/' },
                ],
                aiTip: 'Ask an AI: "Explain the importance of Linear Algebra in machine learning, with a simple example."'
            },
            {
                title: 'Core Machine Learning',
                description: 'Understand the fundamental algorithms and concepts of traditional machine learning.',
                skills: ['Supervised vs Unsupervised Learning', 'Scikit-Learn', 'Regression', 'Classification', 'Clustering', 'Model Evaluation'],
                resources: [
                    { name: 'Scikit-Learn User Guide', url: 'https://scikit-learn.org/stable/user_guide.html' },
                    { name: 'Google\'s Machine Learning Crash Course', url: 'https://developers.google.com/machine-learning/crash-course' },
                ],
                aiTip: 'Prompt your AI: "Give me a simple Python code example using Scikit-Learn to train a decision tree classifier."'
            },
            {
                title: 'Deep Learning',
                description: 'Explore neural networks, the engine behind modern AI breakthroughs.',
                skills: ['Neural Networks', 'TensorFlow', 'PyTorch', 'Convolutional Neural Networks (CNNs)', 'Recurrent Neural Networks (RNNs)'],
                resources: [
                    { name: 'DeepLearning.AI', url: 'https://www.deeplearning.ai/' },
                    { name: 'PyTorch Tutorials', url: 'https://pytorch.org/tutorials/' },
                ],
                aiTip: 'Use Gemini to "Explain what a neural network is using an analogy of the human brain."'
            },
            {
                title: 'Specializations & Deployment (MLOps)',
                description: 'Choose a specialized area and learn how to deploy and maintain models in production.',
                skills: ['Natural Language Processing (NLP)', 'Computer Vision (CV)', 'Model Deployment', 'Docker', 'Cloud AI Platforms (Vertex AI)'],
                resources: [
                    { name: 'Hugging Face Courses', url: 'https://huggingface.co/learn/nlp-course' },
                    { name: 'Made With ML (MLOps)', url: 'https://madewithml.com/' },
                ],
                aiTip: 'Ask your AI assistant: "What is MLOps and why is it important for an AI/ML Engineer?"'
            }
        ]
    },
    { 
        id: 'embedded-systems', 
        title: 'Embedded Systems Developer', 
        description: 'Design and code for devices that are not traditional computers, like IoT devices and microcontrollers.', 
        isComplete: true,
        stages: [
            {
                title: 'Foundations: Electronics & C/C++',
                description: 'Understand the hardware and low-level programming that form the backbone of embedded systems.',
                skills: ['Basic Electronics (Ohm\'s Law, Circuits)', 'C Programming', 'C++', 'Data Structures', 'Microcontroller Basics (e.g., Arduino, ESP32)'],
                resources: [
                    { name: 'All About Circuits', url: 'https://www.allaboutcircuits.com/' },
                    { name: 'C Programming Absolute Beginner\'s Guide', url: 'https://www.amazon.com/Programming-Absolute-Beginners-Guide-3rd/dp/0789751984' },
                ],
                aiTip: 'Ask an AI: "Explain the difference between a microcontroller and a microprocessor for a beginner."'
            },
            {
                title: 'Core Skills: RTOS & Peripherals',
                description: 'Learn to work with real-time operating systems and communicate with hardware peripherals.',
                skills: ['Real-Time Operating Systems (RTOS, e.g., FreeRTOS)', 'Communication Protocols (I2C, SPI, UART)', 'Device Drivers', 'Debugging (JTAG/SWD)'],
                resources: [
                    { name: 'Mastering FreeRTOS', url: 'https://www.freertos.org/Documentation/RTOS_book.html' },
                    { name: 'SparkFun Tutorials (I2C, SPI, UART)', url: 'https://learn.sparkfun.com/tutorials' },
                ],
                aiTip: 'Prompt an AI: "Give me a simple C code example to read data from a sensor using the I2C protocol."'
            },
            {
                title: 'Advanced: System Architecture & Linux',
                description: 'Move to more complex systems, including those running embedded Linux.',
                skills: ['Embedded Linux', 'Build Systems (Yocto, Buildroot)', 'System Architecture', 'Memory Management', 'Power Optimization'],
                resources: [
                    { name: 'Bootlin Embedded Linux Training', url: 'https://bootlin.com/training/embedded-linux/' },
                    { name: 'The Yocto Project', url: 'https://www.yoctoproject.org/' },
                ],
                aiTip: 'Ask Gemini: "What are the main challenges when designing a low-power embedded system?"'
            }
        ]
    },
    { 
        id: 'game-dev', 
        title: 'Game Developer', 
        description: 'Create the interactive worlds of video games using powerful game engines.', 
        isComplete: true,
        stages: [
            {
                title: 'Foundations: Game Engine & Programming',
                description: 'Choose a game engine and learn the programming language and core concepts for game development.',
                skills: ['Game Engine (Unity or Unreal)', 'C# (for Unity) or C++ (for Unreal)', '3D Math (Vectors, Matrices)', 'Game Design Principles'],
                resources: [
                    { name: 'Unity Learn', url: 'https://learn.unity.com/' },
                    { name: 'Unreal Engine Online Learning', url: 'https://www.unrealengine.com/en-US/onlinelearning-courses' },
                ],
                aiTip: 'Ask an AI: "Compare Unity and Unreal Engine for a solo indie game developer."'
            },
            {
                title: 'Core Skills: Gameplay & Graphics',
                description: 'Focus on creating engaging gameplay mechanics and understanding graphics rendering.',
                skills: ['Gameplay Programming', 'Physics', 'Shaders', 'Lighting', 'Animation', 'UI/UX for Games'],
                resources: [
                    { name: 'The Book of Shaders', url: 'https://thebookofshaders.com/' },
                    { name: 'Catlike Coding (Unity Tutorials)', url: 'https://catlikecoding.com/unity/tutorials/' },
                ],
                aiTip: 'Prompt your AI assistant: "Give me a C# script for a simple character controller in Unity."'
            },
            {
                title: 'Advanced: Performance & AI',
                description: 'Optimize your game for performance and create intelligent non-player characters (NPCs).',
                skills: ['Performance Profiling & Optimization', 'Game AI (Pathfinding, State Machines)', 'Multiplayer Networking', 'Build & Deployment'],
                resources: [
                    { name: 'Game Programming Patterns (Book by Robert Nystrom)', url: 'https://gameprogrammingpatterns.com/' },
                ],
                aiTip: 'Ask Gemini: "Explain the A* pathfinding algorithm in the context of game development."'
            }
        ]
    },
    { 
        id: 'web3-dev', 
        title: 'Web3 Developer', 
        description: 'Build decentralized applications on the blockchain.', 
        isComplete: true,
        stages: [
            {
                title: 'Foundations: Blockchain & Ethereum',
                description: 'Understand the fundamental concepts of blockchain technology and the Ethereum ecosystem.',
                skills: ['Blockchain Basics', 'How Ethereum Works', 'Wallets (MetaMask)', 'Gas & Transactions', 'JavaScript'],
                resources: [
                    { name: 'Ethereum.org', url: 'https://ethereum.org/en/developers/docs/' },
                    { name: 'CryptoZombies (Solidity Tutorial)', url: 'https://cryptozombies.io/' },
                ],
                aiTip: 'Ask an AI: "Explain what a smart contract is using a vending machine analogy."'
            },
            {
                title: 'Core Skills: Solidity & DApps',
                description: 'Learn to write smart contracts and build decentralized applications (DApps).',
                skills: ['Solidity', 'Development Environments (Hardhat, Foundry)', 'Smart Contract Testing', 'Web3.js / Ethers.js', 'Connecting to Frontend'],
                resources: [
                    { name: 'Solidity by Example', url: 'https://solidity-by-example.org/' },
                    { name: 'Hardhat Docs', url: 'https://hardhat.org/docs' },
                ],
                aiTip: 'Use Gemini to: "Write a simple Solidity smart contract for a basic voting system."'
            },
            {
                title: 'Advanced: Security & Scalability',
                description: 'Focus on writing secure smart contracts and understanding scaling solutions.',
                skills: ['Smart Contract Security (Reentrancy, etc.)', 'DeFi Protocols', 'Layer 2 Scaling Solutions (e.g., Optimism, Arbitrum)', 'Oracles (Chainlink)'],
                resources: [
                    { name: 'ConsenSys Smart Contract Best Practices', url: 'https://consensys.github.io/smart-contract-best-practices/' },
                ],
                aiTip: 'Prompt your AI assistant: "What are the most common security vulnerabilities in Solidity smart contracts?"'
            }
        ]
    },
    { 
        id: 'devops', 
        title: 'DevOps Engineer', 
        description: 'Bridge the gap between software development and IT operations.', 
        isComplete: true,
        stages: [
            {
                title: 'Foundations: OS, Networking & Scripting',
                description: 'Master the fundamentals of operating systems, networking, and scripting to automate tasks.',
                skills: ['Linux/Unix Fundamentals', 'Bash Scripting', 'Networking Concepts (TCP/IP, DNS, HTTP)', 'Git'],
                resources: [
                    { name: 'The Linux Command Line (Book)', url: 'https://linuxcommand.org/tlcl.php' },
                    { name: 'Learn Shell', url: 'https://www.learnshell.org/' },
                ],
                aiTip: 'Ask an AI: "Write a bash script that checks the health of a web server by sending an HTTP request and checking the status code."'
            },
            {
                title: 'Core Skills: CI/CD & IaC',
                description: 'Learn how to build, test, and deploy applications automatically and manage infrastructure as code.',
                skills: ['CI/CD (GitHub Actions, Jenkins)', 'Infrastructure as Code (Terraform)', 'Configuration Management (Ansible)', 'Cloud Providers (AWS/GCP/Azure Basics)'],
                resources: [
                    { name: 'GitHub Actions Docs', url: 'https://docs.github.com/en/actions' },
                    { name: 'Terraform Learn', url: 'https://developer.hashicorp.com/terraform/tutorials' },
                ],
                aiTip: 'Prompt Gemini: "Create a simple GitHub Actions workflow to build and test a Node.js application."'
            },
            {
                title: 'Advanced: Containers & Orchestration',
                description: 'Master containerization and orchestration to manage applications at scale.',
                skills: ['Docker', 'Kubernetes', 'Monitoring & Logging (Prometheus, Grafana, ELK Stack)', 'Cloud Networking & Security'],
                resources: [
                    { name: 'Docker Curriculum', url: 'https://docker-curriculum.com/' },
                    { name: 'Kubernetes by Example', url: 'https://kubernetesbyexample.com/' },
                ],
                aiTip: 'Ask your AI assistant: "Explain the difference between a Docker image, container, and volume."'
            }
        ]
    },
    { 
        id: 'sre', 
        title: 'Site Reliability Engineer', 
        description: 'Ensure that large-scale systems are reliable, scalable, and efficient using software engineering principles.', 
        isComplete: true,
        stages: [
            {
                title: 'Foundations: DevOps & Programming',
                description: 'SRE is a specific implementation of DevOps. Start with strong DevOps fundamentals and proficiency in a programming language.',
                skills: ['Complete DevOps Roadmap', 'Proficiency in Go or Python', 'System Design Basics', 'Data Structures & Algorithms'],
                resources: [
                    { name: 'Google SRE Book', url: 'https://sre.google/sre-book/table-of-contents/' }
                ],
                aiTip: 'Ask an AI: "What is the difference between DevOps and SRE?"'
            },
            {
                title: 'Core Skills: Observability & Incident Management',
                description: 'Focus on understanding system health and managing incidents effectively when they occur.',
                skills: ['Monitoring (Prometheus)', 'Logging (ELK/Loki)', 'Tracing (Jaeger)', 'SLIs, SLOs, SLAs', 'On-call Rotations & Incident Response'],
                resources: [
                    { name: 'Prometheus Up & Running', url: 'https://prometheus.io/docs/introduction/overview/' },
                    { name: 'Google SRE Book - Chapter on Incident Management', url: 'https://sre.google/sre-book/managing-incidents/' }
                ],
                aiTip: 'Prompt Gemini: "Explain what Service Level Objectives (SLOs) are and give an example for a web service."'
            },
            {
                title: 'Advanced: Automation & Chaos Engineering',
                description: 'Proactively improve reliability through automation and by intentionally testing system resilience.',
                skills: ['Automation of Toil', 'Capacity Planning', 'Chaos Engineering (e.g., Gremlin)', 'Post-mortems & Blameless Culture', 'Advanced Kubernetes Management'],
                resources: [
                    { name: 'Principles of Chaos Engineering', url: 'https://principlesofchaos.org/' }
                ],
                aiTip: 'Ask an AI: "Give me an example of a task that an SRE would automate to reduce toil."'
            }
        ]
    },
    { 
        id: 'cloud-architect', 
        title: 'Cloud Solutions Architect', 
        description: 'Design and manage robust, secure, and scalable cloud computing architecture.', 
        isComplete: true,
        stages: [
            {
                title: 'Foundations: IT & Cloud Basics',
                description: 'Gain a broad understanding of IT infrastructure and the fundamental concepts of cloud computing.',
                skills: ['Networking', 'Operating Systems', 'Databases', 'Cloud Concepts (IaaS, PaaS, SaaS)', 'Choose a Cloud (AWS, GCP, or Azure)'],
                resources: [
                    { name: 'AWS Certified Cloud Practitioner', url: 'https://aws.amazon.com/certification/certified-cloud-practitioner/' },
                    { name: 'Azure Fundamentals AZ-900', url: 'https://learn.microsoft.com/en-us/credentials/certifications/azure-fundamentals/' }
                ],
                aiTip: 'Ask an AI: "Compare AWS, GCP, and Azure in terms of their core services for compute, storage, and networking."'
            },
            {
                title: 'Core Skills: Solution Design',
                description: 'Learn the core services of your chosen cloud provider and how to combine them to solve business problems.',
                skills: ['Compute (e.g., EC2, Lambda)', 'Storage (e.g., S3, EBS)', 'Databases (e.g., RDS, DynamoDB)', 'Networking (e.g., VPC)', 'Cost Management'],
                resources: [
                    { name: 'AWS Solutions Architect Associate', url: 'https://aws.amazon.com/certification/certified-solutions-architect-associate/' },
                    { name: 'A Cloud Guru / Pluralsight', url: 'https://www.pluralsight.com/cloud-guru' }
                ],
                aiTip: 'Prompt your AI assistant: "Design a simple, scalable, and cost-effective architecture on AWS for a blog website."'
            },
            {
                title: 'Advanced: Security, Migration & DevOps',
                description: 'Focus on advanced topics like securing cloud environments, migrating existing applications, and integrating DevOps principles.',
                skills: ['Cloud Security Best Practices', 'Migration Strategies', 'Infrastructure as Code (Terraform/CloudFormation)', 'High Availability & Disaster Recovery', 'Well-Architected Framework'],
                resources: [
                    { name: 'AWS Well-Architected Framework', url: 'https://aws.amazon.com/architecture/well-architected/' }
                ],
                aiTip: 'Ask Gemini: "What are the key pillars of the AWS Well-Architected Framework?"'
            }
        ]
    },
    { 
        id: 'data-scientist', 
        title: 'Data Scientist', 
        description: 'Extract insights and knowledge from data to solve complex business problems.', 
        isComplete: true,
        stages: [
            {
                title: 'Foundations: Math, Stats & Python',
                description: 'Build a strong base in the mathematical and programming skills essential for data science.',
                skills: ['Python (Pandas, NumPy, Scikit-learn)', 'SQL', 'Probability & Statistics', 'Linear Algebra', 'Calculus'],
                resources: [
                    { name: 'Kaggle Learn', url: 'https://www.kaggle.com/learn' },
                    { name: 'Khan Academy (Statistics & Probability)', url: 'https://www.khanacademy.org/math/statistics-probability' }
                ],
                aiTip: 'Ask an AI: "Explain the difference between correlation and causation with a simple example."'
            },
            {
                title: 'Core Skills: Machine Learning & Visualization',
                description: 'Learn to build machine learning models and effectively communicate your findings through visualizations.',
                skills: ['Machine Learning Algorithms (Regression, Classification)', 'Data Visualization (Matplotlib, Seaborn)', 'Feature Engineering', 'Model Evaluation'],
                resources: [
                    { name: 'Python for Data Analysis (Book by Wes McKinney)', url: 'https://wesmckinney.com/book/' },
                    { name: 'DataCamp', url: 'https://www.datacamp.com/' }
                ],
                aiTip: 'Prompt your AI: "Give me a Python code snippet using Pandas and Seaborn to explore a dataset and create a correlation heatmap."'
            },
            {
                title: 'Advanced: Deep Learning & Big Data',
                description: 'Tackle more complex problems with deep learning and learn to work with large-scale data.',
                skills: ['Deep Learning (TensorFlow/PyTorch)', 'Big Data Technologies (Spark)', 'Experimentation & A/B Testing', 'Storytelling with Data'],
                resources: [
                    { name: 'fast.ai - Practical Deep Learning for Coders', url: 'https://course.fast.ai/' }
                ],
                aiTip: 'Ask Gemini: "What is A/B testing and how would a data scientist use it to improve a website?"'
            }
        ]
    },
    { 
        id: 'data-analyst', 
        title: 'Data Analyst', 
        description: 'Interpret data and turn it into information which can offer ways to improve a business.', 
        isComplete: true,
        stages: [
            {
                title: 'Foundations: Spreadsheets & SQL',
                description: 'Master the tools for collecting, cleaning, and analyzing data.',
                skills: ['Microsoft Excel / Google Sheets', 'SQL for Data Analysis', 'Statistics Fundamentals', 'Data Cleaning & Preparation'],
                resources: [
                    { name: 'SQLBolt', url: 'https://sqlbolt.com/' },
                    { name: 'ExcelIsFun YouTube Channel', url: 'https://www.youtube.com/user/ExcelIsFun' }
                ],
                aiTip: 'Ask an AI: "Give me an SQL query to find the top 5 customers by total sales from an `orders` table and a `customers` table."'
            },
            {
                title: 'Core Skills: Visualization & BI Tools',
                description: 'Learn to create compelling visualizations and use Business Intelligence (BI) tools to build dashboards.',
                skills: ['Data Visualization Principles', 'BI Tools (Tableau, Power BI)', 'Python (Pandas, Matplotlib)', 'Dashboard Creation'],
                resources: [
                    { name: 'Tableau Public', url: 'https://public.tableau.com/en-us/s/' },
                    { name: 'Storytelling with Data (Book by Cole Knaflic)', url: 'http://www.storytellingwithdata.com/book' }
                ],
                aiTip: 'Prompt your AI assistant: "What are the key principles of effective data visualization?"'
            },
            {
                title: 'Advanced: Analytics & Storytelling',
                description: 'Go beyond reporting and learn to provide actionable insights and communicate them effectively.',
                skills: ['Advanced SQL (Window Functions)', 'Business Acumen', 'Communicating Insights', 'A/B Testing Analysis', 'Stakeholder Management'],
                resources: [
                    { name: 'Google Data Analytics Professional Certificate', url: 'https://www.coursera.org/professional-certificates/google-data-analytics' }
                ],
                aiTip: 'Ask Gemini: "I have data showing a 10% drop in user engagement. What are the first 5 questions a data analyst should ask to investigate the cause?"'
            }
        ]
    },
    { 
        id: 'big-data-engineer', 
        title: 'Big Data Engineer', 
        description: 'Build and manage systems for processing and analyzing large datasets.', 
        isComplete: true,
        stages: [
            {
                title: 'Foundations: Programming & Databases',
                description: 'Start with strong programming skills and a deep understanding of different database types.',
                skills: ['Python or Scala', 'SQL & NoSQL Databases', 'Linux Fundamentals', 'Data Structures & Algorithms'],
                resources: [
                    { name: 'Designing Data-Intensive Applications (Book)', url: 'https://www.oreilly.com/library/view/designing-data-intensive-applications/9781491903063/' }
                ],
                aiTip: 'Ask an AI: "Compare and contrast SQL and NoSQL databases in the context of big data."'
            },
            {
                title: 'Core Skills: Data Warehousing & ETL',
                description: 'Learn to build data warehouses and create ETL (Extract, Transform, Load) pipelines.',
                skills: ['Data Warehousing Concepts (Kimball)', 'ETL/ELT Pipelines', 'Data Modeling', 'Tools like Apache Airflow'],
                resources: [
                    { name: 'The Data Warehouse Toolkit (Book)', url: 'https://www.kimballgroup.com/data-warehouse-book/' },
                    { name: 'Apache Airflow Documentation', url: 'https://airflow.apache.org/docs/' }
                ],
                aiTip: 'Prompt Gemini: "Explain the difference between ETL and ELT."'
            },
            {
                title: 'Advanced: Distributed Systems & Streaming',
                description: 'Master technologies for distributed computing and real-time data streaming.',
                skills: ['Distributed Computing (Apache Spark)', 'Data Streaming (Apache Kafka)', 'Cloud Data Platforms (e.g., AWS EMR, Google Dataproc)', 'Data Lakes'],
                resources: [
                    { name: 'Spark Documentation', url: 'https://spark.apache.org/docs/latest/' },
                    { name: 'Kafka: The Definitive Guide (Book)', url: 'https://www.oreilly.com/library/view/kafka-the-definitive/9781491936153/' }
                ],
                aiTip: 'Ask an AI: "Explain the MapReduce paradigm with a simple word count example."'
            }
        ]
    },
    { 
        id: 'cybersecurity', 
        title: 'Cybersecurity Analyst', 
        description: 'Protect computer systems and networks from cyber threats.', 
        isComplete: true,
        stages: [
            {
                title: 'Foundations: IT & Networking',
                description: 'A strong foundation in IT, operating systems, and networking is essential for cybersecurity.',
                skills: ['Networking (TCP/IP, OSI Model)', 'Operating Systems (Windows, Linux)', 'IT Fundamentals (CompTIA A+)'],
                resources: [
                    { name: 'Professor Messer CompTIA Training', url: 'https://www.professormesser.com/' }
                ],
                aiTip: 'Ask an AI: "Explain the layers of the OSI model in a simple way."'
            },
            {
                title: 'Core Skills: Security Principles',
                description: 'Learn the core concepts and tools of defensive security.',
                skills: ['Security Fundamentals (CompTIA Security+)', 'Threat & Vulnerability Management', 'SIEM Tools (e.g., Splunk)', 'Firewalls & IDS/IPS'],
                resources: [
                    { name: 'TryHackMe', url: 'https://tryhackme.com/' },
                    { name: 'Splunk Fundamentals 1 (Free Course)', url: 'https://www.splunk.com/en_us/training/free-courses/splunk-fundamentals-1.html' }
                ],
                aiTip: 'Prompt your AI assistant: "What is the CIA Triad in cybersecurity?"'
            },
            {
                title: 'Advanced: Incident Response & Threat Hunting',
                description: 'Move from defense to proactive threat hunting and incident response.',
                skills: ['Incident Response Procedures', 'Digital Forensics', 'Malware Analysis', 'Threat Intelligence', 'Ethical Hacking Basics (CompTIA PenTest+)'],
                resources: [
                    { name: 'Hack The Box', url: 'https://www.hackthebox.com/' },
                    { name: 'SANS Institute Reading Room', url: 'https://www.sans.org/reading-room/' }
                ],
                aiTip: 'Ask Gemini: "What are the main phases of the incident response lifecycle?"'
            }
        ]
    },
    { 
        id: 'ethical-hacker', 
        title: 'Ethical Hacker', 
        description: 'Identify vulnerabilities in systems before malicious actors do.', 
        isComplete: true,
        stages: [
            {
                title: 'Foundations: Strong Cybersecurity Basics',
                description: 'Before you can break things, you must understand how to protect them. Complete the Cybersecurity Analyst roadmap first.',
                skills: ['Complete Cybersecurity Analyst Roadmap', 'Strong Networking & OS Knowledge', 'Scripting (Python, Bash)'],
                resources: [
                    { name: 'PortSwigger Web Security Academy', url: 'https://portswigger.net/web-security' }
                ],
                aiTip: 'Ask an AI: "What is the difference between a white hat, black hat, and grey hat hacker?"'
            },
            {
                title: 'Core Skills: Penetration Testing',
                description: 'Learn the methodologies and tools used to perform penetration tests.',
                skills: ['Penetration Testing Methodology (PTES)', 'Vulnerability Scanning (Nessus, OpenVAS)', 'Metasploit Framework', 'Web App Hacking (OWASP Top 10)'],
                resources: [
                    { name: 'OWASP Top 10', url: 'https://owasp.org/www-project-top-ten/' },
                    { name: 'Offensive Security (Kali Linux)', url: 'https://www.offensive-security.com/' }
                ],
                aiTip: 'Prompt an AI: "Explain what an SQL Injection attack is and provide a simple example payload."'
            },
            {
                title: 'Advanced: Specialized Hacking & Reporting',
                description: 'Dive into specialized areas and learn to communicate your findings professionally.',
                skills: ['Wireless Network Hacking', 'Active Directory Exploitation', 'Social Engineering', 'Report Writing', 'Certifications (OSCP)'],
                resources: [
                    { name: 'OSCP Certification', url: 'https://www.offensive-security.com/pwk-oscp/' }
                ],
                aiTip: 'Ask Gemini: "What are the key components of a professional penetration testing report?"'
            }
        ]
    },
    { 
        id: 'product-manager', 
        title: 'Product Manager (Tech)', 
        description: 'Guide the success of a product and lead the cross-functional team that is responsible for improving it.', 
        isComplete: true,
        stages: [
            {
                title: 'Foundations: Business & Tech Acumen',
                description: 'Understand the basics of business, technology, and user experience.',
                skills: ['Business Models', 'User Experience (UX) Principles', 'Software Development Lifecycle', 'Market Research'],
                resources: [
                    { name: 'Inspired (Book by Marty Cagan)', url: 'https://www.svpg.com/inspired-how-to-create-tech-products-customers-love/' },
                    { name: 'Product School YouTube Channel', url: 'https://www.youtube.com/c/ProductSchool' }
                ],
                aiTip: 'Ask an AI: "What are the main responsibilities of a Product Manager in a tech company?"'
            },
            {
                title: 'Core Skills: Discovery & Execution',
                description: 'Learn the core loop of product management: discovering problems and executing solutions.',
                skills: ['User Interviews', 'Problem Definition', 'Prioritization Frameworks (RICE, MoSCoW)', 'Writing User Stories', 'Roadmap Planning', 'Agile/Scrum'],
                resources: [
                    { name: 'Mind the Product', url: 'https://www.mindtheproduct.com/' },
                    { name: 'The Mom Test (Book for user interviews)', url: 'http://momtestbook.com/' }
                ],
                aiTip: 'Prompt your AI assistant: "Explain the RICE scoring model for product prioritization."'
            },
            {
                title: 'Advanced: Strategy & Leadership',
                description: 'Develop skills in long-term product strategy, data analysis, and stakeholder management.',
                skills: ['Product Strategy', 'Data Analysis for PMs', 'A/B Testing', 'Stakeholder Management', 'Go-to-Market Strategy', 'Leadership'],
                resources: [
                    { name: 'Reforge', url: 'https://www.reforge.com/' },
                    { name: 'Lenny\'s Newsletter', url: 'https://www.lennysnewsletter.com/' }
                ],
                aiTip: 'Ask Gemini: "What is a product-led growth (PLG) strategy?"'
            }
        ]
    },
    { 
        id: 'ui-ux-designer', 
        title: 'UI/UX Designer', 
        description: 'Create user-friendly interfaces that enable users to understand how to use complex technical products.', 
        isComplete: true,
        stages: [
            {
                title: 'Foundations: Design Principles & Psychology',
                description: 'Learn the fundamental principles of design and the psychology behind user behavior.',
                skills: ['Design Principles (Contrast, Repetition, etc.)', 'Color Theory', 'Typography', 'Gestalt Principles', 'User Psychology'],
                resources: [
                    { name: 'Hack Design', url: 'https://hackdesign.org/' },
                    { name: 'Don\'t Make Me Think (Book by Steve Krug)', url: 'https://www.sensible.com/dont-make-me-think' }
                ],
                aiTip: 'Ask an AI: "Explain Jakob\'s Law of user experience."'
            },
            {
                title: 'Core Skills: UX Research & Wireframing',
                description: 'Focus on understanding users and structuring the information architecture of a product.',
                skills: ['User Research', 'Personas & User Journeys', 'Information Architecture', 'Wireframing & Prototyping', 'Design Tools (Figma)'],
                resources: [
                    { name: 'Nielsen Norman Group', url: 'https://www.nngroup.com/' },
                    { name: 'Figma Learn', url: 'https://www.figma.com/learn/' }
                ],
                aiTip: 'Prompt your AI: "What is the difference between a low-fidelity and a high-fidelity prototype?"'
            },
            {
                title: 'Advanced: UI Design & Usability Testing',
                description: 'Master visual design, create beautiful user interfaces, and validate your designs with users.',
                skills: ['Visual Design', 'Design Systems', 'Interaction Design', 'Usability Testing', 'Accessibility (WCAG)', 'Hand-off to Developers'],
                resources: [
                    { name: 'Laws of UX', url: 'https://lawsofux.com/' },
                    { name: 'Smashing Magazine', url: 'https://www.smashingmagazine.com/' }
                ],
                aiTip: 'Ask Gemini: "What are some best practices for designing a mobile app login screen?"'
            }
        ]
    }
];
