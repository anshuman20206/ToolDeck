import {
  Code,
  Regex,
  Route,
  Orbit,
  BrainCircuit,
  FileText,
  Type,
  Plug,
  Newspaper,
  BookOpenCheck,
  Bug,
  GitCommit,
  Layers,
  FileCheck2,
  Wand2,
  Wrench,
  MessagesSquare,
  LucideIcon,
} from "lucide-react";

export type ToolCategory = "Code Intelligence" | "AI Career Assistant" | "Dev/Test Utility" | "Learning & Prep" | "Community";
export type ToolTag = "AI-Powered" | "Code" | "Testing" | "Visual" | "Productivity";


export type Tool = {
  title: string;
  description: string;
  href: string;
  category: ToolCategory;
  Icon: LucideIcon;
  tags: ToolTag[];
};


export const TOOL_CATEGORIES_DATA: {name: ToolCategory, id: string, description: string}[] = [
    {
        name: "Code Intelligence",
        id: "code-intelligence",
        description: "Tools to help you write, understand, and debug code more effectively with the power of AI."
    },
    {
        name: "AI Career Assistant",
        id: "ai-career-assistant",
        description: "Leverage AI to boost your career, from preparing for interviews to optimizing your resume."
    },
    {
        name: "Dev/Test Utility",
        id: "dev-test-utility",
        description: "Handy utilities to streamline your development and testing workflows."
    },
    {
        name: "Learning & Prep",
        id: "learning-prep",
        description: "Resources to help you learn new concepts, prepare for exams, and stay up-to-date."
    },
    {
        name: "Community",
        id: "community",
        description: "Engage with other developers, share ideas, and get feedback."
    }
];

export const COMMUNITY_WALL_TOOL: Tool = {
  title: "Community Wall",
  description: "Share your thoughts anonymously with the community.",
  href: "/community-wall",
  category: "Community", 
  Icon: MessagesSquare,
  tags: [],
};

export const DIY_TOOL_CREATOR: Tool = {
  title: "Tool Creator",
  description: "Build your own custom AI tools with a simple form.",
  href: "/tool-creator",
  category: "Dev/Test Utility",
  Icon: Wrench,
  tags: ["Productivity", "Visual"],
};


export const TOOLS: Tool[] = [
  {
    title: "Community Wall",
    description: "Share your thoughts anonymously with the community.",
    href: "/community-wall",
    category: "Community",
    Icon: MessagesSquare,
    tags: [],
  },
  {
    title: "Code Converter",
    description: "Convert code between multiple languages with AI.",
    href: "/code-converter",
    category: "Code Intelligence",
    Icon: Code,
    tags: ["AI-Powered", "Code"],
  },
  {
    title: "Code Explainer",
    description: "Get a clear, structured explanation of your code.",
    href: "/code-explainer",
    category: "Code Intelligence",
    Icon: BookOpenCheck,
    tags: ["AI-Powered", "Code"],
  },
  {
    title: "Bug Fixer",
    description: "Identify bugs in your code and get suggested fixes.",
    href: "/bug-fixer",
    category: "Code Intelligence",
    Icon: Bug,
    tags: ["AI-Powered", "Code", "Testing"],
  },
   {
    title: "Commit Message Generator",
    description: "Generate clean git commit messages from code diffs.",
    href: "/commit-message-generator",
    category: "Code Intelligence",
    Icon: GitCommit,
    tags: ["AI-powered", "Code", "Productivity"],
  },
  {
    title: "Regex Generator",
    description: "Generate and test regular expressions from text.",
    href: "/regex-tool",
    category: "Code Intelligence",
    Icon: Regex,
    tags: ["AI-Powered", "Code", "Testing"],
  },
  {
    title: "Tech Stack Recommender",
    description: "Get a tech stack recommendation for your project.",
    href: "/tech-stack-recommender",
    category: "AI Career Assistant",
    Icon: Layers,
    tags: ["AI-Powered", "Productivity"],
  },
   {
    title: "Resume Skill Matcher",
    description: "Match your resume against a job description.",
    href: "/resume-matcher",
    category: "AI Career Assistant",
    Icon: FileCheck2,
    tags: ["AI-Powered"],
  },
  {
    title: "Prompt Optimizer",
    description: "Rewrite your AI prompts to be more specific and useful.",
    href: "/prompt-optimizer",
    category: "AI Career Assistant",
    Icon: Wand2,
    tags: ["AI-Powered", "Productivity"],
  },
  {
    title: "Interview Prep",
    description: "Explore Q&A and get AI-powered explanations.",
    href: "/interview-prep",
    category: "AI Career Assistant",
    Icon: BrainCircuit,
    tags: ["AI-Powered"],
  },
  {
    title: "API Tester",
    description: "Test your REST APIs with a simple interface.",
    href: "/api-tester",
    category: "Dev/Test Utility",
    Icon: Plug,
    tags: ["Testing"],
  },
  {
    title: "Markdown Previewer",
    description: "Write and preview Markdown in real-time.",
    href: "/markdown-previewer",
    category: "Dev/Test Utility",
    Icon: Type,
    tags: ["Code", "Productivity"],
  },
  {
    title: "Slide Summarizer",
    description: "Summarize PDF slides and documents into notes.",
    href: "/slide-summarizer",
    category: "Learning & Prep",
    Icon: FileText,
    tags: ["AI-Powered", "Productivity"],
  },
  {
    title: "Tech Roadmap",
    description: "Generate visual roadmaps for tech careers.",
    href: "/tech-roadmap",
    category: "Learning & Prep",
    Icon: Route,
    tags: ["Visual"],
  },
  {
    title: "Data Structures",
    description: "Visualize common data structures and algorithms.",
    href: "/data-structures",
    category: "Learning & Prep",
    Icon: Orbit,
    tags: ["Visual", "Code"],
  },
  {
    title: "Tech News",
    description: "Aggregated news from top tech sources.",
    href: "/tech-news",
    category: "Learning & Prep",
    Icon: Newspaper,
    tags: [],
  },
];
