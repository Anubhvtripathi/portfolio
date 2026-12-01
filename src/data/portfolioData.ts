import type {
  AccomplishmentItem,
  CertificationItem,
  CodingProfile,
  DSADomain,
  EducationItem,
  Project,
  SkillCategory,
  WorkflowStage,
} from '../types';

export const PERSONAL_INFO = {
  name: 'Anubhav Tripathi',
  initials: 'AT',
  title: 'Software Developer | Computer Science Engineering Student',
  headline: 'Designing reliable software, structured AI tools, and data-driven systems.',
  intro:
    'Computer Science Engineering (Data Science) undergraduate at Lovely Professional University focused on problem-solving, clean software architecture, and practical AI & analytics applications.',
  longBio:
    'I approach engineering by starting from constraints: defining schemas, validating edge cases, and turning raw inputs into predictable software. Across Python automation, Pydantic-validated LLM pipelines, scikit-learn modeling, and C++ data structures, I focus on building tools that work reliably beyond notebooks.',
  email: 'panditanubhav2004@gmail.com',
  phone: '+91-8470895625',
  location: 'India',
  university: 'Lovely Professional University',
  degree: 'B.Tech in Computer Science & Engineering (Data Science)',
  period: 'Aug 2024 — Present',
  cgpa: '7.57',
  availability: 'Open to Software Engineering & AI/Data Internships',
  github: 'https://github.com/Anubhvtripathi',
  githubHandle: 'Anubhvtripathi',
  linkedin: 'https://www.linkedin.com/in/anubhavtripathi007/',
  linkedinHandle: 'anubhavtripathi007',
  certificateRepoUrl: 'https://github.com/Anubhvtripathi/certificate',
};

export const PROJECTS: Project[] = [
  {
    id: 'json-genie',
    index: '01',
    title: 'JSON Genie – Text to Structured Data',
    subtitle: 'Schema-Validated Natural Language Extraction Engine',
    badge: 'Live App • Python & Pydantic',
    category: 'ai',
    description:
      'A Streamlit web application that converts unstructured text from invoices, emails, job posts, or custom document formats into clean, Pydantic-validated JSON.',
    fullDescription:
      'JSON Genie turns messy, free-form text into strictly typed JSON structures. It pairs Groq Llama models (llama-3.3-70b-versatile) with Pydantic v2 validation schemas, runtime user-defined schema creation, file/text ingestion, and a deterministic local rule-based fallback extractor when no API key is configured.',
    problemSolved:
      'Extracting consistent machine-readable records from free-form emails, invoices, and job descriptions without brittle regex scripts or unhandled validation crashes.',
    engineeringApproach:
      'Separated schema modeling (schemas.py, dynamic_schema.py, schema_builder.py), file ingestion (file_reader.py), and extraction backends (extractors.py) into clean modules covered by 9 pytest unit tests.',
    learnings:
      'Designing graceful degradation between LLM extraction and rule-based fallbacks while surfacing clear Pydantic validation feedback instead of failing silently.',
    techStack: ['Python', 'Streamlit', 'Pydantic', 'Groq API (Llama 3.3)', 'python-dotenv', 'pytest'],
    keyFeatures: [
      'Extracts structured JSON from invoices, emails, job posts, and custom text',
      'Strict runtime validation through Pydantic models without crashing on malformed inputs',
      'Groq Llama LLM extraction with deterministic local rule-based fallback when offline',
      'Supports runtime user-defined JSON schemas and file/text upload workflows',
      'One-click JSON export and automated pytest suite (9 passing tests)',
    ],
    architectureSteps: [
      'File / Text Input',
      'Schema Selection or Runtime Builder',
      'Groq Llama / Rule-Based Extractor',
      'Pydantic Model Validation',
      'Validated JSON Export',
    ],
    githubUrl: 'https://github.com/Anubhvtripathi/json-genie-text-to-structured-data',
    liveUrl: 'https://json-genie-text-to-structured-data-ntksiqtp7tbeyvsngyvjfu.streamlit.app/',
    repoStatus: 'public',
    metrics: [
      { label: 'Deployment', value: 'Streamlit Cloud' },
      { label: 'LLM Model', value: 'Llama 3.3 70B' },
      { label: 'Test Suite', value: '9 Pytest Passed' },
    ],
    previewType: 'jsongenie',
  },
  {
    id: 'traffic-incident-analysis',
    index: '02',
    title: 'Traffic Incident Analysis',
    subtitle: 'Urban Telemetry EDA & Random Forest Classification',
    badge: 'Data Science • INT 375',
    category: 'datascience',
    description:
      'End-to-end data cleaning, exploratory data analysis, and Random Forest modeling pipeline evaluating 10,000 urban traffic telemetry records to classify road incidents.',
    fullDescription:
      'Built for Python for Data Science (INT 375), this pipeline processes 10,000 timestamped traffic telemetry records containing location coordinates, vehicle counts, average speed, weather, and road conditions. Missing values (including 8,025 missing incident labels and numeric/categorical nulls) were systematically imputed and verified before training a Random Forest classifier.',
    problemSolved:
      'Cleaning incomplete raw transportation telemetry and isolating environmental and speed patterns linked to traffic disruptions.',
    engineeringApproach:
      'Applied mean imputation on numeric columns, mode imputation on categorical weather/road fields, derived temporal features (Hour, Is_Weekend), generated six diagnostic EDA charts, and evaluated on a 2,000-record test split.',
    learnings:
      'Observed how class imbalance (1,590 Normal vs 410 Incident test cases) yields 79.50% overall accuracy while skewing recall toward the majority class—highlighting class weighting or resampling as key next steps.',
    techStack: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Matplotlib', 'Seaborn'],
    keyFeatures: [
      'Processed 10,000 records across 11 engineered & cleaned features with zero remaining nulls',
      'Derived temporal signals (Hour, Is_Weekend) and label-encoded categorical conditions',
      '6 EDA plots: speed histogram, weather count plot, vehicle outlier boxplot, correlation heatmap, pairplot, scatter plot',
      'Trained Scikit-learn Random Forest classifier evaluated with confusion matrix & classification report',
    ],
    architectureSteps: [
      'Load 10,000 Excel Records',
      'Mean & Mode Null Imputation',
      'Feature Engineering & Encoding',
      '6-Chart Exploratory Analysis',
      'Random Forest Evaluation (79.50%)',
    ],
    githubUrl: 'https://github.com/Anubhvtripathi/Anubhvtripathi/tree/main/Traffic%20Incident%20Analysis',
    repoStatus: 'public',
    metrics: [
      { label: 'Dataset', value: '10,000 Records' },
      { label: 'Classifier', value: 'Random Forest' },
      { label: 'Test Accuracy', value: '79.50%' },
    ],
    previewType: 'traffic',
  },
  {
    id: 'disasterscope-powerbi',
    index: '03',
    title: 'DisasterScope — FEMA Intelligence',
    subtitle: 'Interactive Power BI & DAX Analytics Dashboard (1953–2025)',
    badge: 'Business Intelligence • Power BI',
    category: 'analytics',
    description:
      'An analytical dashboard examining historical FEMA disaster declarations (1953–2025) across states, years, incident categories, and seasonal cycles.',
    fullDescription:
      'Developed at Lovely Professional University, School of Computer Science Engineering, DisasterScope transforms FEMA DisasterDeclarationsSummaries CSV records into an interactive Power BI intelligence workbook driven by custom DAX measures and Excel data preparation.',
    problemSolved:
      'Making seven decades of federal disaster declaration records filterable by geography, incident category, and seasonal cadence for rapid trend inspection.',
    engineeringApproach:
      'Normalized raw declaration summaries in Excel, authored reusable DAX aggregations in US_disaster.pbix, and structured cross-filtering views across temporal, geographic, and incident dimensions.',
    learnings:
      'Balancing dense multi-decade metrics with clean visual hierarchy and responsive cross-filtering inside Power BI.',
    techStack: ['Microsoft Power BI', 'DAX', 'Microsoft Excel', 'Data Modeling'],
    keyFeatures: [
      'Longitudinal analysis of FEMA disaster declarations spanning 1953–2025',
      'Year-wise trend trajectories and seasonal incident pattern decomposition',
      'State-level geographic breakdown across U.S. disaster declarations',
      'Incident type distribution powered by custom DAX measures',
    ],
    architectureSteps: [
      'FEMA CSV Ingestion',
      'Excel Cleaning & Normalization',
      'DAX Measure Modeling',
      'Interactive Power BI Views',
    ],
    githubUrl: 'https://github.com/Anubhvtripathi/DisasterScope-PowerBI',
    repoStatus: 'public',
    metrics: [
      { label: 'Coverage', value: '1953 – 2025' },
      { label: 'Engine', value: 'Power BI + DAX' },
      { label: 'Artifacts', value: '.pbix + CSV' },
    ],
    previewType: 'disasterscope',
  },
  {
    id: 'jarvisos',
    index: '04',
    title: 'JarvisOS',
    subtitle: 'Multi-Agent Desktop Automation Architecture',
    badge: 'Private / Local Build • Agentic AI',
    category: 'systems',
    description:
      'A Python desktop assistant exploring stateful multi-agent orchestration for interpreting natural-language commands into planning, coding, OCR, and file-system workflows.',
    fullDescription:
      'JarvisOS explores how stateful graph orchestration can coordinate specialized agents—planning, reasoning, coding, and file management—alongside OCR text extraction, semantic memory retrieval, web automation, and scheduled tasks.',
    problemSolved:
      'Coordinating multi-step desktop routines cleanly through modular agent responsibilities instead of brittle single-prompt scripts.',
    engineeringApproach:
      'Modeled command routing as a directed graph of specialized sub-agents paired with bounded tool interfaces for OS file operations, OCR parsing, and background scheduling.',
    learnings:
      'Designing explicit state boundaries and tool contracts between reasoning, planning, and execution nodes.',
    techStack: ['Python', 'LangGraph', 'LangChain', 'OCR', 'Semantic Search', 'Task Automation'],
    keyFeatures: [
      'Stateful multi-agent orchestration separating planning, reasoning, coding, and file tasks',
      'Natural-language and voice command routing pipeline',
      'OCR module for screen text extraction and semantic context lookup',
      'Automated file operations and background task scheduling routines',
    ],
    architectureSteps: [
      'Voice / Text Command',
      'Orchestrator Router',
      'Planning & Reasoning Nodes',
      'Coding & File Tools',
      'Desktop Execution',
    ],
    repoStatus: 'private',
    metrics: [
      { label: 'Pattern', value: 'Multi-Agent Graph' },
      { label: 'Core Stack', value: 'Python / LangGraph' },
      { label: 'Repo Status', value: 'Local / Private' },
    ],
    previewType: 'jarvis',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    category: 'Programming Languages',
    summary: 'Systems foundations, algorithmic problem solving, scripting, and interactive frontend logic.',
    skills: [
      {
        name: 'C++',
        context: 'Primary language for Data Structures, Algorithms, and OOP implementation.',
        appliedIn: ['DSA & Problem Solving', 'Infosys Springboard C++'],
      },
      {
        name: 'C',
        context: 'Low-level procedural programming, pointers, and memory fundamentals.',
        appliedIn: ['Core CS Coursework'],
      },
      {
        name: 'Java',
        context: 'Object-oriented design, collections, inheritance, and abstraction patterns.',
        appliedIn: ['Core OOP Coursework'],
      },
      {
        name: 'Python',
        context: 'Primary language for AI applications, Pydantic validation, Streamlit UIs, and data analysis.',
        appliedIn: ['JSON Genie', 'Traffic Incident Analysis', 'JarvisOS'],
      },
      {
        name: 'JavaScript',
        context: 'Interactive DOM logic, client-side state, and modern TypeScript/React web interfaces.',
        appliedIn: ['Portfolio Web App'],
      },
    ],
  },
  {
    id: 'web',
    category: 'Web Technologies',
    summary: 'Semantic markup, responsive layouts, and interactive browser engineering.',
    skills: [
      {
        name: 'HTML',
        context: 'Accessible document structure, semantic landmarks, and SEO metadata.',
        appliedIn: ['Web Interfaces'],
      },
      {
        name: 'CSS',
        context: 'Responsive grid/flex layouts, Tailwind CSS utility architecture, and motion accessibility.',
        appliedIn: ['Portfolio Web App'],
      },
      {
        name: 'JavaScript',
        context: 'Event handling, asynchronous workflows, and component-driven UI interactivity.',
        appliedIn: ['Portfolio Web App'],
      },
    ],
  },
  {
    id: 'databases',
    category: 'Databases',
    summary: 'Relational modeling, normalization, querying, and transactional integrity.',
    skills: [
      {
        name: 'MySQL',
        context: 'Schema design, joins, indexing, normalization, and ACID transaction principles.',
        appliedIn: ['DBMS Certification', 'Academic Projects'],
      },
    ],
  },
  {
    id: 'tools',
    category: 'Tools & Platforms',
    summary: 'Version control, rapid Python interfaces, business intelligence, and spreadsheet analysis.',
    skills: [
      {
        name: 'Git',
        context: 'Branching, commit hygiene, history inspection, and reproducible source control.',
        appliedIn: ['All Public Repositories'],
      },
      {
        name: 'GitHub',
        context: 'Repository hosting, documentation, and GitHub Pages CI/CD deployment.',
        appliedIn: ['Anubhvtripathi Repos', 'GitHub Actions'],
      },
      {
        name: 'Streamlit',
        context: 'Interactive Python web interfaces and cloud deployment for data and AI tools.',
        appliedIn: ['JSON Genie (Live)'],
      },
      {
        name: 'Power BI',
        context: 'Interactive data modeling, DAX measures, and multi-view analytical dashboards.',
        appliedIn: ['DisasterScope FEMA Dashboard'],
      },
      {
        name: 'Microsoft Excel',
        context: 'Tabular inspection, cleaning, formulas, and structured dataset preparation.',
        appliedIn: ['DisasterScope', 'Traffic Incident Dataset'],
      },
    ],
  },
  {
    id: 'ai',
    category: 'AI Technologies',
    summary: 'Structured LLM extraction, stateful agent workflows, and applied ML pipelines.',
    skills: [
      {
        name: 'LLMs',
        context: 'Structured prompting and model integration (e.g., Groq Llama 3.3) with schema constraints.',
        appliedIn: ['JSON Genie', 'LOAI Launchpad'],
      },
      {
        name: 'Agentic AI',
        context: 'Multi-step reasoning, task decomposition, and stateful node orchestration with LangGraph.',
        appliedIn: ['JarvisOS', 'LOAI Launchpad'],
      },
      {
        name: 'AI-powered application development',
        context: 'Combining Pydantic validation, deterministic fallbacks, Pandas/Scikit-learn, and clean UIs.',
        appliedIn: ['JSON Genie', 'Traffic Incident Analysis'],
      },
    ],
  },
];

export const WORKFLOW_STAGES: WorkflowStage[] = [
  {
    id: 'understand',
    step: '01',
    title: 'Define Constraints',
    principle: 'Clarify inputs, edge cases, and failure modes before picking tools.',
    details:
      'Every reliable system starts with crisp boundaries: expected input formats, missing/invalid states, and exact output contracts.',
  },
  {
    id: 'decompose',
    step: '02',
    title: 'Decompose Modularly',
    principle: 'Split monolithic goals into small, testable components.',
    details:
      'In JSON Genie, separating schemas, file ingestion, LLM extractors, and fallback rules kept each module small and independently testable.',
  },
  {
    id: 'architect',
    step: '03',
    title: 'Select Right Abstractions',
    principle: 'Match data structures and pipelines to real problem constraints.',
    details:
      'Choose straightforward deterministic logic where possible, stateful orchestration where multi-step reasoning is needed, and appropriate time/space bounds.',
  },
  {
    id: 'implement',
    step: '04',
    title: 'Write Clean Code',
    principle: 'Prioritize readability, type validation, and predictable fallbacks.',
    details:
      'Enforce runtime contracts with Pydantic or strong TypeScript types and handle external API/data failures gracefully.',
  },
  {
    id: 'validate',
    step: '05',
    title: 'Test & Verify',
    principle: 'Check correctness empirically rather than assuming happy paths.',
    details:
      'Verify with automated tests (pytest), null/schema checks, confusion matrices, and responsive/accessibility checks across viewports.',
  },
  {
    id: 'refine',
    step: '06',
    title: 'Iterate Honestly',
    principle: 'Inspect weaknesses in metrics and simplify UX bottlenecks.',
    details:
      'Identify bottlenecks—such as minority-class recall on imbalanced datasets or redundant UI noise—and iterate deliberately.',
  },
];

export const DSA_DOMAINS: DSADomain[] = [
  {
    id: 'arrays',
    name: 'Arrays, Sliding Window & Two Pointers',
    topics: 'Prefix sums, subarray bounds, two-pointer partitioning, Kadane & window invariants',
    complexity: 'O(N) time • O(1) space',
    language: 'C++17',
    filename: 'sliding_window.cpp',
    snippet: `// Maximum sum subarray of size <= k with sliding window invariant
#include <vector>
#include <algorithm>

int longestSubarrayWithinBudget(const std::vector<int>& nums, int budget) {
    int left = 0, windowSum = 0, bestLen = 0;
    for (int right = 0; right < static_cast<int>(nums.size()); ++right) {
        windowSum += nums[right];
        while (windowSum > budget && left <= right) {
            windowSum -= nums[left++];
        }
        bestLen = std::max(bestLen, right - left + 1);
    }
    return bestLen;
}`,
  },
  {
    id: 'strings',
    name: 'Strings & Hashing',
    topics: 'Frequency maps, anagram grouping, pattern matching, parsing delimiters safely',
    complexity: 'O(N) time • O(Σ) space',
    language: 'C++17',
    filename: 'frequency_anagram.cpp',
    snippet: `// Constant-alphabet frequency signature check (no sorting overhead)
#include <array>
#include <string>

bool isAnagram(const std::string& a, const std::string& b) {
    if (a.size() != b.size()) return false;
    std::array<int, 26> freq{};
    for (std::size_t i = 0; i < a.size(); ++i) {
        ++freq[a[i] - 'a'];
        --freq[b[i] - 'a'];
    }
    for (int count : freq) {
        if (count != 0) return false;
    }
    return true;
}`,
  },
  {
    id: 'linked-lists',
    name: 'Linked Lists & Pointer Manipulation',
    topics: 'In-place reversal, Floyd cycle detection, merge routines, dummy head invariants',
    complexity: 'O(N) time • O(1) space',
    language: 'C++17',
    filename: 'cycle_detect.cpp',
    snippet: `// Floyd's tortoise-and-hare cycle entry detection
struct ListNode {
    int val;
    ListNode* next;
};

ListNode* detectCycleStart(ListNode* head) {
    ListNode *slow = head, *fast = head;
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
        if (slow == fast) {
            ListNode* entry = head;
            while (entry != slow) {
                entry = entry->next;
                slow = slow->next;
            }
            return entry;
        }
    }
    return nullptr;
}`,
  },
  {
    id: 'stacks-queues',
    name: 'Stacks, Queues & Monotonic Structures',
    topics: 'Next greater element, monotonic deque windows, expression parsing, BFS queues',
    complexity: 'O(N) amortized',
    language: 'C++17',
    filename: 'monotonic_stack.cpp',
    snippet: `// Next greater element to the right using a monotonic decreasing stack
#include <vector>
#include <stack>

std::vector<int> nextGreaterElements(const std::vector<int>& nums) {
    std::vector<int> result(nums.size(), -1);
    std::stack<int> st; // stores indices
    for (int i = 0; i < static_cast<int>(nums.size()); ++i) {
        while (!st.empty() && nums[i] > nums[st.top()]) {
            result[st.top()] = nums[i];
            st.pop();
        }
        st.push(i);
    }
    return result;
}`,
  },
  {
    id: 'trees',
    name: 'Trees & Binary Search Trees',
    topics: 'DFS/BFS traversals, BST range validation, lowest common ancestor, height balance',
    complexity: 'O(N) traversal • O(H) stack',
    language: 'C++17',
    filename: 'validate_bst.cpp',
    snippet: `// Strict range-bounded BST validation handling 32-bit boundary values
#include <limits>

struct TreeNode {
    int val;
    TreeNode *left, *right;
};

bool isValidBST(TreeNode* node,
                long long minVal = std::numeric_limits<long long>::min(),
                long long maxVal = std::numeric_limits<long long>::max()) {
    if (!node) return true;
    if (node->val <= minVal || node->val >= maxVal) return false;
    return isValidBST(node->left, minVal, node->val)
        && isValidBST(node->right, node->val, maxVal);
}`,
  },
  {
    id: 'sorting-searching',
    name: 'Binary Search & Sorting',
    topics: 'Lower/upper bound predicates, binary search on answer, MergeSort & QuickSort',
    complexity: 'O(log N) search • O(N log N) sort',
    language: 'C++17',
    filename: 'binary_search_answer.cpp',
    snippet: `// Lower-bound binary search template avoiding overflow
#include <vector>

int lowerBoundIndex(const std::vector<int>& sorted, int target) {
    int lo = 0, hi = static_cast<int>(sorted.size());
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (sorted[mid] < target) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}`,
  },
];

// Verified coding platform entries:
// Replace `handle` / `profileUrl` in this file once you confirm your exact handles.
// Kept strictly factual with zero fabricated problem counts or badge numbers.
export const CODING_PROFILES: CodingProfile[] = [
  {
    platform: 'LeetCode',
    handle: null,
    profileUrl: null,
    statusNote: 'Ready to connect verified LeetCode handle in portfolioData.ts',
    focusAreas: ['Arrays & Sliding Window', 'Trees & BST', 'Binary Search', 'Dynamic Programming'],
    languages: ['C++', 'Python'],
  },
  {
    platform: 'HackerRank',
    handle: null,
    profileUrl: null,
    statusNote: 'Ready to connect verified HackerRank handle in portfolioData.ts',
    focusAreas: ['C++ Foundations', 'Python Problem Solving', 'SQL / MySQL Queries'],
    languages: ['C++', 'Python', 'SQL'],
  },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    period: 'Aug 2024 — Present',
    title: 'Bachelor of Technology (B.Tech)',
    specialization: 'Computer Science & Engineering (Data Science)',
    institution: 'Lovely Professional University',
    score: 'CGPA: 7.57',
    details:
      'Undergraduate engineering coursework covering Data Structures & Algorithms, Object-Oriented Programming, Operating Systems, Database Management Systems, Computer Networks, and Python for Data Science.',
    highlights: ['Data Science Specialization', 'INT 375 Data Science Case Study', 'LOAI Agentic AI Launchpad'],
    isCurrent: true,
  },
  {
    period: '2024',
    title: 'Intermediate (12th Grade)',
    institution: 'Senior Secondary Education (PCM)',
    score: '73%',
    details: 'Completed senior secondary education with a focus on Physics, Chemistry, and Mathematics.',
  },
  {
    period: '2021',
    title: 'Matriculation (10th Grade)',
    institution: 'Secondary Education Board',
    score: '82%',
    details: 'Strong foundational coursework in Mathematics, Science, and Computer fundamentals.',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'LOAI Engineer Launchpad: Mastering LLMs and Agentic AI',
    issuer: 'Lovely Professional University',
    date: 'Aug 2026',
    type: 'training',
    skills: ['LLMs', 'Agentic AI', 'LangGraph', 'Prompt Engineering', 'Task Automation'],
    credentialUrl: 'https://github.com/Anubhvtripathi/certificate',
  },
  {
    title: 'Database Management System',
    issuer: 'Infosys Springboard',
    date: 'Jul 2026',
    type: 'certification',
    skills: ['DBMS', 'MySQL', 'Normalization', 'Relational Schemas', 'ACID Properties'],
    credentialUrl: 'https://github.com/Anubhvtripathi/certificate',
  },
  {
    title: 'Programming Using C++',
    issuer: 'Infosys Springboard',
    date: 'Aug 2025',
    type: 'certification',
    skills: ['C++', 'OOP', 'Pointers', 'Memory Management'],
    credentialUrl: 'https://github.com/Anubhvtripathi/certificate',
  },
  {
    title: 'Data Structures & Algorithms (CSE205)',
    issuer: 'Neo Colab',
    date: 'Jan 2025',
    type: 'certification',
    skills: ['Arrays & Strings', 'Trees & Graphs', 'Complexity Analysis', 'Sorting'],
    credentialUrl:
      'https://github.com/Anubhvtripathi/certificate/blob/main/https___exams-media.s3.amazonaws.com_CSE205_Student_Certificate_2025_12405215%40neocolab.ai.pdf',
  },
];

export const ACCOMPLISHMENTS: AccomplishmentItem[] = [
  {
    period: '2026',
    title: 'Deployed Production AI Utility (JSON Genie)',
    context: 'Streamlit Cloud • Open Source',
    detail:
      'Built and shipped a live natural-language-to-JSON tool featuring Pydantic v2 validation, Groq Llama 3.3 support, deterministic offline extraction, and 9 passing pytest unit tests.',
  },
  {
    period: '2026',
    title: 'LOAI Engineer Launchpad Training',
    context: 'Lovely Professional University',
    detail:
      'Completed intensive hands-on training focused on Large Language Models, multi-agent orchestration, and practical AI-powered application workflows.',
  },
  {
    period: '2025 — 2026',
    title: 'Applied Data Science & BI Deliverables',
    context: 'LPU School of Computer Science Engineering',
    detail:
      'Delivered DisasterScope (FEMA 1953–2025 Power BI & DAX dashboard) and Traffic Incident Analysis (INT 375 10,000-record ML classification study).',
  },
];
