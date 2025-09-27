export interface ChecklistItem {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  required: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  department: string;
  location: string;
  email: string;
  avatar: string;
  bio: string;
}

export interface KnowledgeLink {
  id: string;
  title: string;
  description: string;
  url: string;
  category: "essential" | "optional";
  type: "confluence" | "github" | "documentation" | "video";
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: "pending" | "in-progress" | "completed";
  priority: "low" | "medium" | "high";
  source: "manual" | "jira" | "topdesk";
  assignee: string;
  dueDate?: string;
  createdAt: string;
  subtasks?: Task[];
}

export const checklistItems: ChecklistItem[] = [
  {
    id: "jira",
    title: "Jira Access Setup",
    description: "Get access to project management and issue tracking",
    completed: false,
    required: true,
  },
  {
    id: "confluence",
    title: "Confluence Account",
    description: "Access team documentation and knowledge base",
    completed: true,
    required: true,
  },
  {
    id: "slack",
    title: "Slack Integration",
    description: "Join team channels and set up notifications",
    completed: false,
    required: true,
  },
  {
    id: "vpn",
    title: "VPN Configuration",
    description: "Set up secure access to company networks",
    completed: false,
    required: true,
  },
  {
    id: "github",
    title: "GitHub Repository Access",
    description: "Get access to code repositories and projects",
    completed: true,
    required: true,
  },
  {
    id: "laptop",
    title: "Laptop Setup Complete",
    description: "Install necessary software and development tools",
    completed: false,
    required: false,
  },
];

export const teamMembers: TeamMember[] = [
  {
    id: "1",
    name: "Sarah Johnson",
    role: "Team Lead",  
    department: "Engineering",
    location: "San Francisco, CA",
    email: "sarah.johnson@company.com",
    avatar: "SJ",
    bio: "Leading the team with 8+ years of experience in software development and team management.",
  },
  {
    id: "2",
    name: "Mike Chen",
    role: "Senior Developer",
    department: "Engineering", 
    location: "Austin, TX",
    email: "mike.chen@company.com",
    avatar: "MC",
    bio: "Full-stack developer specializing in React and Node.js with expertise in system architecture.",
  },
  {
    id: "3",
    name: "Emily Rodriguez",
    role: "QA Engineer",
    department: "Quality Assurance",
    location: "Denver, CO", 
    email: "emily.rodriguez@company.com",
    avatar: "ER",
    bio: "Quality assurance specialist ensuring our products meet the highest standards.",
  },
  {
    id: "4",
    name: "David Kim",
    role: "DevOps Engineer",
    department: "Infrastructure",
    location: "Seattle, WA",
    email: "david.kim@company.com", 
    avatar: "DK",
    bio: "DevOps expert managing our CI/CD pipelines and cloud infrastructure.",
  },
  {
    id: "5",
    name: "Lisa Wang",
    role: "Business Analyst",
    department: "Product",
    location: "New York, NY",
    email: "lisa.wang@company.com",
    avatar: "LW", 
    bio: "Business analyst bridging the gap between business needs and technical solutions.",
  },
  {
    id: "6",
    name: "Alex Thompson",
    role: "UX Designer",
    department: "Design",
    location: "Los Angeles, CA",
    email: "alex.thompson@company.com",
    avatar: "AT",
    bio: "UX designer creating intuitive and engaging user experiences.",
  },
];

export const knowledgeLinks: KnowledgeLink[] = [
  {
    id: "1",
    title: "Getting Started Guide",
    description: "Complete onboarding guide for new team members",
    url: "#",
    category: "essential",
    type: "confluence",
  },
  {
    id: "2", 
    title: "API Documentation",
    description: "Comprehensive API reference and integration guides",
    url: "#",
    category: "essential",
    type: "documentation",
  },
  {
    id: "3",
    title: "Main Repository",
    description: "Primary codebase and development guidelines",
    url: "#", 
    category: "essential",
    type: "github",
  },
  {
    id: "4",
    title: "Architecture Overview",
    description: "System architecture and technical design documents",
    url: "#",
    category: "essential", 
    type: "confluence",
  },
  {
    id: "5",
    title: "Development Workflow",
    description: "Git workflow, code review process, and deployment procedures",
    url: "#",
    category: "optional",
    type: "confluence",
  },
  {
    id: "6",
    title: "Testing Guidelines", 
    description: "Testing strategies, frameworks, and best practices",
    url: "#",
    category: "optional",
    type: "confluence",
  },
];

export const sampleTasks: Task[] = [
  {
    id: "1",
    title: "Complete user authentication module",
    description: "Implement JWT-based authentication with refresh tokens",
    status: "in-progress", 
    priority: "high",
    source: "jira",
    assignee: "John Doe",
    dueDate: "2024-01-15",
    createdAt: "2024-01-01",
    subtasks: [
      {
        id: "1a",
        title: "Set up JWT middleware",
        description: "Create middleware for token validation",
        status: "completed",
        priority: "medium",
        source: "jira",
        assignee: "John Doe", 
        createdAt: "2024-01-01",
      },
      {
        id: "1b",
        title: "Implement refresh token logic",
        description: "Add token refresh functionality",
        status: "in-progress",
        priority: "medium", 
        source: "jira",
        assignee: "John Doe",
        createdAt: "2024-01-02",
      },
    ],
  },
  {
    id: "2",
    title: "Fix login page responsive design",
    description: "Login form breaks on mobile devices below 768px width",
    status: "pending",
    priority: "medium",
    source: "topdesk",
    assignee: "John Doe",
    dueDate: "2024-01-12", 
    createdAt: "2024-01-03",
  },
  {
    id: "3",
    title: "Review PR #234 - Dashboard improvements",
    description: "Code review for dashboard performance optimizations",
    status: "pending",
    priority: "low",
    source: "manual",
    assignee: "John Doe",
    dueDate: "2024-01-10",
    createdAt: "2024-01-05",
  },
  {
    id: "4",
    title: "Update API documentation",
    description: "Document new endpoints and update existing ones",
    status: "completed",
    priority: "medium", 
    source: "manual",
    assignee: "John Doe",
    createdAt: "2023-12-28",
  },
];