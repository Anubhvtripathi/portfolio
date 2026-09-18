import type { Project, SkillCategory, EducationItem, CertificationItem, ProblemSolvingStage } from '../types';

export const PERSONAL_INFO = {
  name: 'Anubhav Tripathi',
  role: 'Computer Science Engineer • AI & Software Developer',
  tagline: 'Building Intelligent Systems, One Problem at a Time.',
  bio: "Computer Science Engineering student building AI-powered applications, intelligent automation systems, data-driven solutions and scalable software.",
  longBio: "I am a Computer Science Engineering student passionate about engineering intelligent systems, multi-agent AI architectures, data analytics pipelines, and core computer science fundamentals. My approach centers on modular architecture, clean code principles, and turning complex real-world challenges into reliable software.",
  email: 'panditanubhav2004@gmail.com',
  github: 'https://github.com/Anubhvtripathi',
  githubHandle: 'Anubhvtripathi',
  linkedin: 'https://linkedin.com/in/anubhav-tripathi',
  linkedinHandle: 'Anubhav Tripathi',
  phone: '+91-8470895625',
  location: 'India',
  university: 'Lovely Professional University',
  degree: 'Bachelor of Technology — Computer Science and Engineering',
  cgpa: '7.57',
  availability: 'AVAILABLE FOR OPPORTUNITIES',
  focusAreas: ['AI & Agentic Systems', 'Software Engineering', 'Data Science & EDA'],
  resumeUrl: '#resume'
};

export const PROJECTS: Project[] = [
  {
    id: 'jarvisos',
    title: 'JarvisOS',
    subtitle: 'AI-Powered Desktop Assistant',
    badge: 'FLAGSHIP PROJECT',
    category: 'ai',
    description: 'A Python-based desktop AI assistant capable of interpreting natural-language and voice commands and executing tasks through an intelligent multi-agent architecture.',
    fullDescription: 'JarvisOS bridges human intent with operating system tasks using a multi-agent orchestration pattern built on LangGraph. By decomposing complex user requests into discrete reasoning, planning, coding, and file-system actions, it executes automation routines with persistent memory and semantic context retrieval.',
    techStack: ['Python', 'LangGraph', 'LangChain', 'OCR', 'Task Automation', 'Semantic Search', 'Web Automation', 'Task Scheduler'],
    problemSolved: 'Desktop automation often requires rigid command-line scripts or brittle macros. JarvisOS enables fluid natural language interaction for system commands, web research, document parsing via OCR, and background task scheduling.',
    keyFeatures: [
      'Multi-Agent Orchestration graph powered by LangGraph',
      'Natural language & voice input processing pipeline',
      'Specialized reasoning, planning, coding & file management sub-agents',
      'OCR module for screen parsing and text extraction',
      'Persistent memory with semantic search indexing',
      'Automated desktop file operations and web task execution',
      'Background task scheduling engine'
    ],
    architectureSteps: [
      'USER VOICE / TEXT INPUT',
      'ORCHESTRATOR NODE',
      'LANGGRAPH GRAPH EXECUTION',
      'SPECIALIZED AGENTS (Planning, Reasoning, Coding, File)',
      'TOOLS / AUTOMATION (OCR, Web, Scheduler, File System)',
      'DESKTOP ACTION EXECUTION'
    ],
    githubUrl: 'https://github.com/Anubhvtripathi/JarvisOS',
    systemTrace: [
      'Initializing JarvisOS runtime engine...',
      'Loading multi-agent graph (LangGraph v0.2)...',
      'Connecting vector memory & semantic index...',
      'OCR module active (Tesseract/Vision engine ready)...',
      'Web automation & headless browser listener ready...',
      'Task scheduler worker thread started...',
      'System status: OPERATIONAL • Listening for voice/text input'
    ],
    architectureDiagramType: 'jarvis',
    metrics: [
      { label: 'Architecture', value: 'Multi-Agent' },
      { label: 'Execution Graph', value: 'LangGraph' },
      { label: 'Modules', value: 'OCR / Web / Memory' },
      { label: 'Control Layer', value: 'Voice & Text' }
    ]
  },
  {
    id: 'json-genie',
    title: 'JSON Genie',
    subtitle: 'Text → Structured Data',
    badge: 'PARSER ENGINE',
    category: 'tool',
    description: 'An intelligent transformation engine that converts unstructured natural language text into strictly typed, validated structured JSON schemas using Pydantic and Streamlit.',
    fullDescription: 'Unstructured text from user inputs, documents, or logs often lacks predictability. JSON Genie uses advanced prompt parsing techniques backed by Pydantic models to guarantee strict schema compliance, data validation, and instantaneous JSON output rendering via an interactive Streamlit UI.',
    techStack: ['Python', 'Pydantic', 'Streamlit', 'JSON Schema', 'Information Extraction'],
    problemSolved: 'Extracting key entity attributes from freeform unstructured text safely without custom regex scripts or manual data entry errors.',
    keyFeatures: [
      'Instantaneous natural language to structured JSON transformation',
      'Pydantic runtime data type validation and coercion',
      'Interactive Web UI built with Streamlit',
      'Custom schema definition & field enforcement',
      'Copy-to-clipboard & direct JSON download support'
    ],
    architectureSteps: [
      'Natural Language Input',
      'Tokenizer & Entity Parsing',
      'Information Extraction Layer',
      'Pydantic Type Validation',
      'Structured JSON Schema Output'
    ],
    githubUrl: 'https://github.com/Anubhvtripathi/JSON-Genie',
    architectureDiagramType: 'jsongenie',
    metrics: [
      { label: 'Validation Layer', value: 'Pydantic v2' },
      { label: 'Interface', value: 'Streamlit' },
      { label: 'Type Safety', value: '100% Strict' }
    ]
  },
  {
    id: 'traffic-incident-analysis',
    title: 'Traffic Incident Analysis',
    subtitle: 'Data Science Case Study & Predictive Modeling',
    badge: 'DATA SCIENCE',
    category: 'datascience',
    description: 'A comprehensive data science pipeline analyzing 175,000+ incident records to identify collision patterns, feature correlations, and train a high-accuracy Random Forest classifier.',
    fullDescription: 'Processing large-scale transportation dataset records requires rigorous data cleaning, missing value imputation, EDA visualization, and feature engineering. This study applies statistical correlation heatmaps, box plots, and machine learning models to classify traffic incident severity and key risk drivers.',
    techStack: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Matplotlib', 'Seaborn', 'SciPy', 'Random Forest'],
    problemSolved: 'Identifying critical environmental, temporal, and spatial factors causing high-severity road incidents across massive urban transport datasets.',
    keyFeatures: [
      'End-to-end processing of 175,000+ traffic incident dataset records',
      'Robust data cleaning & missing value imputation algorithms',
      'Feature engineering: time-of-day encoding, weather risk index, spatial clustering',
      'Exploratory Data Analysis (Histograms, Correlation Heatmaps, Box Plots)',
      'Random Forest Classifier model training and evaluation',
      'Model diagnostic metrics: Accuracy score, Confusion Matrix, Feature Importance ranking'
    ],
    architectureSteps: [
      'Raw Dataset (175K+ Records)',
      'Data Cleaning & Imputation',
      'Feature Engineering & Encoding',
      'Exploratory Data Analysis (EDA)',
      'Random Forest Model Training',
      'Evaluation & Confusion Matrix Analysis'
    ],
    githubUrl: 'https://github.com/Anubhvtripathi/Traffic-Incident-Analysis',
    architectureDiagramType: 'traffic',
    metrics: [
      { label: 'Dataset Size', value: '175,000+ Records' },
      { label: 'Model Algorithm', value: 'Random Forest' },
      { label: 'Analysis Tools', value: 'Pandas / Seaborn' }
    ]
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: 'Languages',
    color: '#00f0ff',
    skills: [
      { name: 'Python', level: 'Advanced', detail: 'Primary language for AI agents, LangChain/LangGraph, Data Science & Streamlit apps' },
      { name: 'C++', level: 'Core', detail: 'Algorithmic problem solving, OOP, memory management & performance tuning' },
      { name: 'C', level: 'Fundamental', detail: 'Low-level programming, pointers & computer system principles' },
      { name: 'Java', level: 'Core', detail: 'Object-oriented programming, inheritance, interfaces & enterprise concepts' }
    ]
  },
  {
    category: 'Libraries & Frameworks',
    color: '#8b5cf6',
    skills: [
      { name: 'LangGraph', level: 'Specialized', detail: 'Building stateful multi-agent graphs and orchestration workflows' },
      { name: 'LangChain', level: 'Specialized', detail: 'LLM chains, prompt templates & vector store integrations' },
      { name: 'Pydantic', level: 'Advanced', detail: 'Data validation and structured settings management' },
      { name: 'Scikit-learn', level: 'Intermediate', detail: 'Machine learning algorithms, Random Forest, metrics & feature transformation' },
      { name: 'Pandas', level: 'Advanced', detail: 'DataFrame manipulation, dataset filtering, aggregation & cleaning' },
      { name: 'NumPy', level: 'Advanced', detail: 'Vectorized mathematical operations and array computations' },
      { name: 'Matplotlib', level: 'Intermediate', detail: '2D plotting, histograms, trend visualization & custom charts' },
      { name: 'Seaborn', level: 'Intermediate', detail: 'Statistical data visualization, correlation heatmaps & box plots' },
      { name: 'SciPy', level: 'Intermediate', detail: 'Scientific computing, statistical tests & mathematical functions' }
    ]
  },
  {
    category: 'Tools & Platforms',
    color: '#38bdf8',
    skills: [
      { name: 'Git', level: 'Essential', detail: 'Version control, branching strategies, rebase & commit discipline' },
      { name: 'GitHub', level: 'Essential', detail: 'Repository management, code hosting & open-source collaboration' },
      { name: 'Streamlit', level: 'Advanced', detail: 'Rapid UI prototyping for Python AI apps & data tools' },
      { name: 'MySQL', level: 'Intermediate', detail: 'Relational database schema design, indexing, queries & joins' },
      { name: 'Power BI', level: 'Intermediate', detail: 'Data analytics dashboards, DAX expressions & business reports' },
      { name: 'MS Excel', level: 'Intermediate', detail: 'Data analysis, pivot tables, formulas & financial modeling' },
      { name: 'Vercel', level: 'Deployment', detail: 'Frontend hosting, serverless deployment & continuous delivery' }
    ]
  },
  {
    category: 'Core Computer Science',
    color: '#ec4899',
    skills: [
      { name: 'Data Structures & Algorithms', level: 'Core', detail: 'Arrays, Strings, Linked Lists, Trees, Graphs, Sorting & Complexity Analysis' },
      { name: 'OOP', level: 'Core', detail: 'Encapsulation, Abstraction, Polymorphism, Inheritance & Design Patterns' },
      { name: 'DBMS', level: 'Core', detail: 'Relational model, Normalization, ACID properties & SQL query tuning' },
      { name: 'Operating Systems', level: 'Core', detail: 'Process scheduling, Concurrency, Memory management & File systems' },
      { name: 'Computer Networks', level: 'Core', detail: 'TCP/IP stack, OSI model, HTTP/S protocols & Network socket basics' }
    ]
  }
];

export const TIMELINE_ITEMS: EducationItem[] = [
  {
    period: '2021',
    title: 'Matriculation (10th Grade)',
    institution: 'Secondary Education Board',
    score: '82%',
    details: 'Strong foundational performance in Mathematics, Science and Computer fundamentals.'
  },
  {
    period: '2024',
    title: 'Intermediate (12th Grade)',
    institution: 'Senior Secondary Board',
    score: '73%',
    details: 'Focused on Physics, Chemistry, and Mathematics (PCM).'
  },
  {
    period: '2024 — Present',
    title: 'B.Tech — Computer Science & Engineering',
    institution: 'Lovely Professional University',
    score: 'CGPA: 7.57',
    details: 'Specializing in Artificial Intelligence, Software Engineering, Data Structures, Algorithms, and Database Management Systems.',
    isMain: true
  },
  {
    period: '2025',
    title: 'DSA & C++ Technical Certifications',
    institution: 'Neo Colab & Infosys Springboard',
    details: 'Rigorous training and practical assessment in C++ programming and Data Structures & Algorithms.'
  },
  {
    period: '2026',
    title: 'Mastering LLMs & Agentic AI Training',
    institution: 'LOAI Engineer Launchpad',
    details: 'Hands-on launchpad on Large Language Models, Multi-Agent Orchestration, and stateful AI graph execution.'
  }
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'LOAI Engineer Launchpad: Mastering LLMs and Agentic AI',
    issuer: 'Lovely Professional University',
    date: 'Aug 2026',
    type: 'training',
    skills: ['LLMs', 'Agentic AI', 'LangGraph', 'Prompt Engineering', 'Task Automation']
  },
  {
    title: 'Programming Using C++',
    issuer: 'Infosys Springboard',
    date: 'Aug 2025',
    type: 'certification',
    skills: ['C++', 'Object-Oriented Programming', 'Pointers', 'Memory Allocation']
  },
  {
    title: 'Database Management System',
    issuer: 'Infosys Springboard',
    date: 'Jul 2026',
    type: 'certification',
    skills: ['DBMS', 'SQL', 'Normalization', 'Relational Schemas', 'ACID Properties']
  },
  {
    title: 'Data Structures & Algorithms',
    issuer: 'Neo Colab',
    date: 'Jan 2025',
    type: 'certification',
    skills: ['Arrays & Strings', 'Trees & Graphs', 'Complexity Analysis', 'Algorithm Optimization']
  }
];

export const PROBLEM_SOLVING_PIPELINE: ProblemSolvingStage[] = [
  {
    id: 'understand',
    step: '01',
    title: 'UNDERSTAND',
    quote: 'Define the problem before choosing the technology.',
    details: 'Strictly clarify inputs, outputs, operational constraints, edge cases, and performance requirements before writing a single line of code.',
    iconName: 'Search'
  },
  {
    id: 'breakdown',
    step: '02',
    title: 'BREAK DOWN',
    quote: 'Convert complex requirements into manageable components.',
    details: 'Decompose monolithic goals into modular sub-problems, independent agents, or decoupled service layers that can be developed and tested in isolation.',
    iconName: 'GitFork'
  },
  {
    id: 'design',
    step: '03',
    title: 'DESIGN',
    quote: 'Choose architecture and tools based on constraints.',
    details: 'Select appropriate data structures, design patterns, and framework abstractions (e.g., stateful graph vs simple linear pipeline) aligned with scalability.',
    iconName: 'Layers'
  },
  {
    id: 'implement',
    step: '04',
    title: 'IMPLEMENT',
    quote: 'Build modular, maintainable solutions.',
    details: 'Write clean, self-documenting code with strong type validation, strict error handling, and robust logging to simplify maintenance and code review.',
    iconName: 'Code2'
  },
  {
    id: 'test',
    step: '05',
    title: 'TEST',
    quote: 'Validate correctness and edge cases.',
    details: 'Conduct unit testing, boundary value checks, static schema verification, and trace execution logs to eliminate runtime failure points.',
    iconName: 'CheckCircle2'
  },
  {
    id: 'optimize',
    step: '06',
    title: 'OPTIMIZE',
    quote: 'Improve performance, reliability and usability.',
    details: 'Analyze algorithmic time/space complexity, refactor bottlenecks, introduce persistent caching or vector indexing, and polish user experience.',
    iconName: 'Zap'
  }
];

export const DSA_CATEGORIES = [
  { name: 'Arrays & Vectors', topic: 'Contiguous memory, sliding window, two pointers, prefix sums', timeComplexity: 'O(1) access, O(N) search' },
  { name: 'Strings', topic: 'Pattern matching, anagram checking, string parsing, string builder', timeComplexity: 'O(N) traversal' },
  { name: 'Linked Lists', topic: 'Singly, Doubly, cycle detection (Floyd\'s), reversal algorithms', timeComplexity: 'O(1) insertion/deletion' },
  { name: 'Stacks & Queues', topic: 'LIFO/FIFO ordering, expression evaluation, monotonic stack', timeComplexity: 'O(1) push/pop' },
  { name: 'Trees & Binary Search Trees', topic: 'Traversals (In/Pre/Post/Level), BST validation, LCA', timeComplexity: 'O(log N) search/insert' },
  { name: 'Sorting & Searching', topic: 'Binary search, QuickSort, MergeSort, Custom Comparators', timeComplexity: 'O(N log N) sorting' },
  { name: 'Recursion & Backtracking', topic: 'Base cases, call stack management, subset generation', timeComplexity: 'O(2^N) / O(N!) search space' }
];

export const CODE_SNIPPET = `// Anubhav Tripathi — Core Data Structure Solution Example
#include <iostream>
#include <vector>
#include <unordered_map>

class GraphOrchestrator {
private:
    std::unordered_map<std::string, std::vector<std::string>> adjList;

public:
    void addAgentEdge(const std::string& u, const std::string& v) {
        adjList[u].push_back(v);
    }

    void traceExecutionPlan(const std::string& startNode) {
        std::cout << "[SYSTEM TRACE] Starting Agent Execution Graph from: " << startNode << "\\n";
        // BFS / DFS traversal algorithm implementation
        for (const auto& nextAgent : adjList[startNode]) {
            std::cout << " -> Delegating sub-task to agent: " << nextAgent << "\\n";
        }
    }
};

int main() {
    GraphOrchestrator jarvis;
    jarvis.addAgentEdge("Orchestrator", "PlanningAgent");
    jarvis.addAgentEdge("Orchestrator", "ReasoningAgent");
    jarvis.addAgentEdge("PlanningAgent", "FileManagementAgent");
    jarvis.traceExecutionPlan("Orchestrator");
    return 0;
}`;
