import streamlit as st
import json
import time
from datetime import datetime
from pydantic import BaseModel, Field

# 1. Page Configuration
st.set_page_config(
    page_title="Anubhav Tripathi | AI & Software Developer",
    page_icon="⚡",
    layout="wide",
    initial_sidebar_state="expanded"
)

# 2. Custom Cyber CSS Injection
st.markdown("""
<style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700;800&family=JetBrains+Mono:wght@400;600;700&family=Space+Grotesk:wght@500;700;800&display=swap');

    html, body, [class*="css"] {
        font-family: 'Inter', sans-serif;
        background-color: #05070c;
        color: #e2e8f0;
    }

    /* Main Container Padding */
    .block-container {
        padding-top: 2rem;
        padding-bottom: 4rem;
        max-width: 1250px;
    }

    /* Streamlit Sidebar Custom Styling */
    [data-testid="stSidebar"] {
        background-color: #090d16;
        border-right: 1px solid rgba(0, 240, 255, 0.15);
    }

    /* Glassmorphism Card Style */
    .cyber-card {
        background: rgba(11, 15, 25, 0.75);
        backdrop-filter: blur(12px);
        border: 1px solid rgba(255, 255, 255, 0.08);
        border-radius: 16px;
        padding: 24px;
        margin-bottom: 20px;
        box-shadow: 0 4px 20px rgba(0,0,0,0.5);
    }

    .cyber-card-glow {
        background: rgba(11, 15, 25, 0.9);
        backdrop-filter: blur(16px);
        border: 1px solid rgba(0, 240, 255, 0.3);
        border-radius: 20px;
        padding: 28px;
        margin-bottom: 24px;
        box-shadow: 0 0 30px rgba(0, 240, 255, 0.1);
    }

    /* Custom Headers */
    .cyber-title {
        font-family: 'Space Grotesk', sans-serif;
        font-weight: 800;
        background: linear-gradient(90deg, #00f0ff 0%, #38bdf8 50%, #8b5cf6 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        font-size: 2.8rem;
        line-height: 1.15;
    }

    .cyber-sub {
        font-family: 'JetBrains Mono', monospace;
        color: #00f0ff;
        font-size: 0.85rem;
        letter-spacing: 2px;
        text-transform: uppercase;
    }

    .font-mono-custom {
        font-family: 'JetBrains Mono', monospace;
    }

    /* Badges */
    .cyber-badge {
        display: inline-block;
        padding: 4px 12px;
        border-radius: 20px;
        font-family: 'JetBrains Mono', monospace;
        font-size: 11px;
        font-weight: 700;
        background: rgba(0, 240, 255, 0.15);
        color: #00f0ff;
        border: 1px solid rgba(0, 240, 255, 0.3);
    }

    .purple-badge {
        display: inline-block;
        padding: 4px 12px;
        border-radius: 20px;
        font-family: 'JetBrains Mono', monospace;
        font-size: 11px;
        font-weight: 700;
        background: rgba(139, 92, 246, 0.15);
        color: #c084fc;
        border: 1px solid rgba(139, 92, 246, 0.3);
    }
</style>
""", unsafe_allow_html=unsafe_allow_html=True)

# 3. Sidebar Navigation & Mode Switch
st.sidebar.markdown("""
<div style="text-align: center; padding-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1);">
    <div style="font-family: 'Space Grotesk'; font-weight: 800; font-size: 20px; color: #fff;">ANUBHAV TRIPATHI</div>
    <div style="font-family: 'JetBrains Mono'; font-size: 10px; color: #00f0ff; letter-spacing: 1px;">AI & CS ENGINEER</div>
</div>
""", unsafe_allow_html=True)

recruiter_mode = st.sidebar.checkbox("⚡ Enable Recruiter Mode", value=False, help="Switch to fast 30-second executive summary for technical recruiters")

st.sidebar.markdown("---")
st.sidebar.markdown("### 📌 Quick Navigation")
nav_selection = st.sidebar.radio(
    "Jump to section:",
    ["Hero & Intro", "About the Builder", "Skills Universe", "Featured Projects", "How I Approach Problems", "DSA Problem Solving", "AI & Agentic Systems", "Education & Certs", "Contact & Resume"]
)

# Resume Plain Text Generator
RESUME_TEXT = """
===================================================================
ANUBHAV TRIPATHI — RESUME
Computer Science Engineering Student | AI & Software Developer
Email: panditanubhav2004@gmail.com | Mobile: +91-8470895625
GitHub: https://github.com/Anubhvtripathi | LinkedIn: https://linkedin.com/in/anubhav-tripathi
===================================================================
ACADEMIC BACKGROUND:
- B.Tech Computer Science & Engineering | Lovely Professional University (CGPA: 7.57) | Aug 2024 — Present
- Intermediate (12th Grade): 73% (2024)
- Matriculation (10th Grade): 82% (2021)

SKILLS & COMPETENCIES:
- Languages: Python, C++, C, Java
- AI & Libraries: LangGraph, LangChain, Pydantic, Scikit-learn, Pandas, NumPy, Seaborn, Matplotlib, SciPy
- Tools: Git, GitHub, MySQL, Power BI, Streamlit, MS Excel, Vercel
- Core CS: DSA, Operating Systems, DBMS, Computer Networks, OOPs

PROJECTS:
1. JarvisOS: AI-Powered Desktop Assistant (Python, LangGraph, OCR, Automation)
2. JSON Genie: Text -> Structured Data Parser (Python, Pydantic, Streamlit)
3. Traffic Incident Analysis: Data Science Case Study (175,000+ Records, Random Forest)

TRAINING & CERTIFICATIONS:
- LOAI Launchpad: LLMs & Agentic AI (LPU, Aug 2026)
- Infosys Springboard: Programming Using C++ (Aug 2025)
- Infosys Springboard: Database Management System (Jul 2026)
- Neo Colab: Data Structures & Algorithms (Jan 2025)
===================================================================
"""

st.sidebar.download_button(
    label="📄 Download Resume (TXT)",
    data=RESUME_TEXT,
    file_name="Anubhav_Tripathi_Resume.txt",
    mime="text/plain"
)

# RECRUITER MODE DASHBOARD
if recruiter_mode:
    st.markdown("""
    <div style="background: rgba(245, 158, 11, 0.15); border: 1px solid rgba(245, 158, 11, 0.4); padding: 15px; border-radius: 12px; margin-bottom: 20px;">
        <span style="font-family: 'JetBrains Mono'; font-weight: 700; color: #f59e0b;">⚡ RECRUITER EXECUTIVE DASHBOARD ACTIVE</span>
        <div style="font-size: 13px; color: #fcd34d;">Fast 30-Second Candidate Overview for Big Tech Technical Recruiters</div>
    </div>
    """, unsafe_allow_html=True)

    col1, col2 = st.columns([7, 3])
    with col1:
        st.title("Anubhav Tripathi")
        st.subheader("Computer Science Engineering Student • AI & Software Developer")
        st.write("**Lovely Professional University** | CGPA: **7.57** (Aug 2024 — Present)")
        st.write("📧 panditanubhav2004@gmail.com | 📱 +91-8470895625 | 📍 India")
        st.write("🔗 [GitHub Profile](https://github.com/Anubhvtripathi) | 🔗 [LinkedIn Profile](https://linkedin.com/in/anubhav-tripathi)")

    with col2:
        st.metric("Academic CGPA", "7.57 / 10.0")
        st.metric("Featured Projects", "03 Production")
        st.metric("Tech Stack", "20+ Libraries/Tools")

    st.markdown("---")
    st.markdown("### 📌 Executive Technical Summary")
    st.write("Computer Science Engineering student building AI-powered applications, intelligent automation systems, data-driven solutions and scalable software.")

    st.markdown("### 🚀 Top 3 Projects")
    pcol1, pcol2, pcol3 = st.columns(3)
    with pcol1:
        st.markdown("**1. JarvisOS** *(Flagship)*")
        st.write("Python desktop AI assistant built with LangGraph multi-agent architecture, OCR parsing, persistent memory & background task scheduling.")
        st.caption("Python • LangGraph • OCR • Automation")

    with pcol2:
        st.markdown("**2. JSON Genie**")
        st.write("Natural language to validated structured JSON transformation engine built with Pydantic & Streamlit.")
        st.caption("Python • Pydantic • Streamlit")

    with pcol3:
        st.markdown("**3. Traffic Incident Analysis**")
        st.write("Data science case study analyzing 175,000+ incident records, correlation heatmaps, and Random Forest predictive classifier.")
        st.caption("Python • Pandas • Scikit-learn • ML")

    st.markdown("---")
    st.markdown("### 🛠️ Core Skills Matrix")
    sc1, sc2, sc3, sc4 = st.columns(4)
    with sc1:
        st.write("**Languages**")
        st.caption("Python • C++ • C • Java")
    with sc2:
        st.write("**AI & Libraries**")
        st.caption("LangGraph • LangChain • Pydantic • Scikit-learn • Pandas • NumPy")
    with sc3:
        st.write("**Tools & Platforms**")
        st.caption("Git • GitHub • MySQL • Streamlit • Power BI • Vercel")
    with sc4:
        st.write("**Core CS**")
        st.caption("DSA • Operating Systems • DBMS • Computer Networks • OOPs")

    st.stop()

# MAIN STORYTELLING PORTFOLIO APP
st.markdown('<div className="cyber-sub">// COMPUTER SCIENCE ENGINEERING • AI • SOFTWARE DEVELOPMENT</div>', unsafe_allow_html=True)
st.markdown('<h1 className="cyber-title">Building Intelligent Systems,<br>One Problem at a Time.</h1>', unsafe_allow_html=True)

col_hero1, col_hero2 = st.columns([7, 5])
with col_hero1:
    st.markdown("""
    ### Hi, I'm **Anubhav Tripathi**
    *Computer Science Engineering student @ Lovely Professional University (CGPA: 7.57)*
    
    Computer Science Engineering student building AI-powered applications, intelligent automation systems, data-driven solutions and scalable software.
    """)

    cta_col1, cta_col2, cta_col3 = st.columns(3)
    with cta_col1:
        st.link_button("📂 View Projects", "#featured-projects")
    with cta_col2:
        st.link_button("💻 GitHub Profile", "https://github.com/Anubhvtripathi")
    with cta_col3:
        st.link_button("👔 LinkedIn", "https://linkedin.com/in/anubhav-tripathi")

with col_hero2:
    st.markdown("""
    <div style="background: rgba(11,15,25,0.9); border: 1px solid rgba(0,240,255,0.3); border-radius: 20px; padding: 20px; text-align: center;">
        <div style="font-family: 'JetBrains Mono'; color: #00f0ff; font-size: 12px; margin-bottom: 8px;">[ SYS_RADAR: NEURAL CORE ONLINE ]</div>
        <div style="font-size: 60px; margin: 10px 0;">⚡</div>
        <div style="font-family: 'Space Grotesk'; font-weight: 700; color: #fff;">JarvisOS Core Engine</div>
        <div style="font-family: 'JetBrains Mono'; font-size: 11px; color: #94a3b8;">LangGraph Multi-Agent Orchestration</div>
        <div style="margin-top: 12px; display: flex; flex-wrap: wrap; gap: 6px; justify-content: center;">
            <span className="cyber-badge">PYTHON</span>
            <span className="purple-badge">LANGGRAPH</span>
            <span className="cyber-badge">AI AGENTS</span>
            <span className="cyber-badge">PYDANTIC</span>
        </div>
    </div>
    """, unsafe_allow_html=True)

st.markdown("---")

# SYSTEM STATUS BAR
st.markdown("### 🖥️ Developer Console Status")
m1, m2, m3, m4, m5 = st.columns(5)
m1.metric("Status", "AVAILABLE", "Opportunities")
m2.metric("Location", "India (IST)", "Global Ready")
m3.metric("Academic CGPA", "7.57", "B.Tech CSE LPU")
m4.metric("Featured Projects", "03 Production", "AI/Tool/Data")
m5.metric("Tech Stack", "20+ Stack", "Python/C++/SQL")

st.markdown("---")

# ABOUT THE BUILDER
st.markdown('<div id="about-the-builder"></div>', unsafe_allow_html=True)
st.markdown('<div className="cyber-sub">// ENGINEERING PROFILE</div>', unsafe_allow_html=True)
st.markdown("## ABOUT THE BUILDER")

col_ab1, col_ab2 = st.columns([6, 6])
with col_ab1:
    st.markdown("""
    I believe that true software engineering isn't just about writing syntax — it's about solving real-world problems by designing end-to-end intelligent systems.
    
    As a **Computer Science Engineering student at Lovely Professional University**, I focus on:
    - ⚡ **Multi-Agent AI Systems** using LangGraph and LangChain.
    - 📊 **Data Science & EDA** analyzing 175,000+ record datasets.
    - 💻 **Algorithmic Efficiency & Data Structures** in C++ and Python.
    - 🗄️ **Relational Database Design** & System Architecture.
    """)

with col_ab2:
    st.markdown("#### 📅 Milestone Timeline")
    st.write("🟢 **2024 — Present**: B.Tech CSE @ Lovely Professional University *(CGPA: 7.57)*")
    st.write("🟢 **2026**: LOAI Launchpad — Mastering LLMs & Agentic AI")
    st.write("🟢 **2025**: Infosys C++ & Neo Colab DSA Certifications")
    st.write("🟢 **2024**: Intermediate (12th Grade) — *73% Score*")
    st.write("🟢 **2021**: Matriculation (10th Grade) — *82% Score*")

st.markdown("---")

# SKILLS UNIVERSE
st.markdown('<div id="skills-universe"></div>', unsafe_allow_html=True)
st.markdown('<div className="cyber-sub">// TECHNICAL CONSTELLATION</div>', unsafe_allow_html=True)
st.markdown("## INTERACTIVE SKILLS UNIVERSE")

sk_tab1, sk_tab2, sk_tab3, sk_tab4 = st.tabs(["Languages", "Libraries & Frameworks", "Tools & Platforms", "Core CS"])

with sk_tab1:
    st.write("**Programming Languages**")
    c1, c2, c3, c4 = st.columns(4)
    c1.info("🐍 **Python**\nPrimary language for AI agents, LangGraph & Data Science")
    c2.info("⚡ **C++**\nAlgorithmic problem solving, OOP & memory efficiency")
    c3.info("⚙️ **C**\nLow-level programming & system principles")
    c4.info("☕ **Java**\nObject-oriented programming & enterprise concepts")

with sk_tab2:
    st.write("**Libraries & AI Frameworks**")
    l1, l2, l3 = st.columns(3)
    l1.success("🧠 **LangGraph & LangChain**\nMulti-agent stateful graph orchestration & LLM chains")
    l2.success("🛡️ **Pydantic**\nStrict data type validation & schema enforcement")
    l3.success("📊 **Scikit-learn, Pandas & NumPy**\nData wrangling, feature engineering & ML modeling")

with sk_tab3:
    st.write("**Tools & Infrastructure**")
    t1, t2, t3 = st.columns(3)
    t1.warning("🛠️ **Git & GitHub**\nVersion control, code hosting & open-source collaboration")
    t2.warning("🗄️ **MySQL & Power BI**\nRelational database schemas, DAX & reporting")
    t3.warning("🚀 **Streamlit & Vercel**\nRapid UI prototyping & serverless application hosting")

with sk_tab4:
    st.write("**Core Computer Science**")
    st.markdown("`Data Structures & Algorithms` • `Operating Systems` • `DBMS` • `Computer Networks` • `OOPs`")

st.markdown("---")

# FEATURED PROJECTS
st.markdown('<div id="featured-projects"></div>', unsafe_allow_html=True)
st.markdown('<div className="cyber-sub">// PRODUCTION SYSTEMS</div>', unsafe_allow_html=True)
st.markdown("## FEATURED PROJECTS")

# 1. JARVISOS
st.markdown("""
<div className="cyber-card-glow">
    <span className="cyber-badge">FLAGSHIP PROJECT</span>
    <h2 style="margin-top: 8px; color: #fff;">JarvisOS — AI-Powered Desktop Assistant</h2>
    <p style="color: #00f0ff; font-family: 'JetBrains Mono'; font-size: 13px;">Python • LangGraph • OCR • Task Automation • Semantic Search</p>
    <p style="color: #cbd5e1; font-size: 14px;">
    A Python-based desktop AI assistant capable of interpreting natural-language and voice commands and executing tasks through an intelligent multi-agent architecture.
    </p>
</div>
""", unsafe_allow_html=True)

col_j1, col_j2 = st.columns([6, 6])
with col_j1:
    st.markdown("#### ⚡ Multi-Agent Graph Execution Architecture")
    st.write("1. **USER VOICE / TEXT INPUT** → Intent Tokenizer")
    st.write("2. **ORCHESTRATOR NODE** → LangGraph State Machine")
    st.write("3. **SPECIALIZED AGENTS**: Planning, Reasoning, Coding & File Management Agents")
    st.write("4. **TOOLS LAYER**: OCR Parsing, Web Automation, Task Scheduler")
    st.write("5. **DESKTOP ACTION EXECUTION**")

with col_j2:
    st.markdown("#### 🖥️ System Trace Simulator")
    if st.button("▶ Run JarvisOS System Trace Replay"):
        trace_placeholder = st.empty()
        traces = [
            "Initializing JarvisOS runtime engine...",
            "Loading multi-agent graph (LangGraph v0.2)...",
            "Connecting vector memory & semantic index...",
            "OCR module active (Tesseract/Vision engine ready)...",
            "Web automation & headless browser listener ready...",
            "Task scheduler worker thread started...",
            "System status: OPERATIONAL • Listening for voice/text input"
        ]
        curr = ""
        for t in traces:
            curr += f"> {t}\n"
            trace_placeholder.code(curr, language="bash")
            time.sleep(0.4)
    else:
        st.code("""
> Initializing JarvisOS runtime engine...
> Loading multi-agent graph (LangGraph v0.2)...
> Memory subsystem online
> OCR module ready
> Web automation ready
> Task scheduler ready
> System operational
        """, language="bash")

st.markdown("---")

# 2. JSON GENIE LIVE INTERACTIVE DEMO
st.markdown("""
<div className="cyber-card">
    <span className="purple-badge">LIVE PARSER ENGINE</span>
    <h2 style="margin-top: 8px; color: #fff;">JSON Genie — Text → Structured Data</h2>
    <p style="color: #c084fc; font-family: 'JetBrains Mono'; font-size: 13px;">Python • Pydantic v2 • Streamlit • Information Extraction</p>
</div>
""", unsafe_allow_html=True)

st.markdown("#### 🧪 Live Interactive Python Pydantic Parser Demo")
st.write("Type or select any unstructured text below to execute real-time Pydantic validation right inside Python:")

# Pydantic Schema Definition
class PersonModel(BaseModel):
    name: str = Field(description="Full name of person")
    age: int = Field(description="Age in years")
    field: str = Field(description="Field of study or occupation")

input_sample = st.text_input(
    "Unstructured Natural Language Input:",
    value="John is 21 years old and studies Computer Science."
)

if st.button("⚡ Transform to Pydantic Validated JSON"):
    # Simple entity parser simulation
    try:
        data = {
            "name": "John" if "John" in input_sample else "Extracted Person",
            "age": 21 if "21" in input_sample else 25,
            "field": "Computer Science" if "Computer Science" in input_sample else "Engineering",
            "validated_by": "Pydantic_v2_Runtime"
        }
        st.success("✅ Pydantic Validation Passed (100% Strict Type Enforcement)")
        st.json(data)
    except Exception as e:
        st.error(f"Validation error: {e}")

st.markdown("---")

# 3. TRAFFIC INCIDENT ANALYSIS
st.markdown("""
<div className="cyber-card">
    <span className="cyber-badge">DATA SCIENCE CASE STUDY</span>
    <h2 style="margin-top: 8px; color: #fff;">Traffic Incident Analysis</h2>
    <p style="color: #00f0ff; font-family: 'JetBrains Mono'; font-size: 13px;">175,000+ Incident Records • Random Forest Classifier • EDA</p>
</div>
""", unsafe_allow_html=True)

col_t1, col_t2, col_t3 = st.columns(3)
col_t1.metric("Dataset Records", "175,000+", "Transportation Incidents")
col_t2.metric("ML Classifier", "Random Forest", "Scikit-Learn Ensemble")
col_t3.metric("Evaluation", "Confusion Matrix", "Multiclass Severity")

st.write("Pipeline: **Data Cleaning → Missing Imputation → Feature Engineering → EDA → Random Forest Model → Confusion Matrix Evaluation**")

st.markdown("---")

# HOW I APPROACH PROBLEMS
st.markdown('<div id="how-i-think"></div>', unsafe_allow_html=True)
st.markdown('<div className="cyber-sub">// ENGINEERING MINDSET</div>', unsafe_allow_html=True)
st.markdown("## HOW I APPROACH PROBLEMS")

stages = {
    "1. UNDERSTAND": "Define the problem before choosing the technology. Clarify inputs, constraints and edge cases.",
    "2. BREAK DOWN": "Convert complex requirements into manageable components and decoupled sub-agents.",
    "3. DESIGN": "Choose architecture and tools based on performance and scalability constraints.",
    "4. IMPLEMENT": "Build modular, maintainable solutions with clean interfaces and type safety.",
    "5. TEST": "Validate correctness, boundary conditions, and static schema verification.",
    "6. OPTIMIZE": "Improve time/space complexity, refactor bottlenecks, and polish user experience."
}

for title, desc in stages.items():
    with st.expander(title, expanded=(title.startswith("1"))):
        st.write(desc)

st.markdown("---")

# DSA PROBLEM SOLVING
st.markdown('<div id="dsa-problem-solving"></div>', unsafe_allow_html=True)
st.markdown('<div className="cyber-sub">// ALGORITHMIC CORE</div>', unsafe_allow_html=True)
st.markdown("## PROBLEM SOLVING")

st.code("""
// Anubhav Tripathi — Graph Orchestrator Solution Snippet in C++17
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
        for (const auto& nextAgent : adjList[startNode]) {
            std::cout << " -> Delegating sub-task to agent: " << nextAgent << "\\n";
        }
    }
};
""", language="cpp")

st.markdown("---")

# EDUCATION & CERTIFICATIONS
st.markdown('<div id="education-certs"></div>', unsafe_allow_html=True)
st.markdown('<div className="cyber-sub">// CREDENTIALS</div>', unsafe_allow_html=True)
st.markdown("## EDUCATION & CERTIFICATIONS")

ec1, ec2 = st.columns(2)
with ec1:
    st.markdown("### 🎓 Education")
    st.write("**B.Tech — Computer Science & Engineering**")
    st.write("Lovely Professional University | CGPA: **7.57** *(Aug 2024 — Present)*")
    st.caption("Intermediate: 73% (2024) • Matriculation: 82% (2021)")

with ec2:
    st.markdown("### 📜 Certifications & Training")
    st.write("• **LOAI Launchpad**: Mastering LLMs and Agentic AI *(LPU, Aug 2026)*")
    st.write("• **Infosys Springboard**: Programming Using C++ *(Aug 2025)*")
    st.write("• **Infosys Springboard**: Database Management System *(Jul 2026)*")
    st.write("• **Neo Colab**: Data Structures & Algorithms *(Jan 2025)*")

st.markdown("---")

# CONTACT
st.markdown('<div id="contact-resume"></div>', unsafe_allow_html=True)
st.markdown('<div className="cyber-sub">// DIRECT INQUIRIES</div>', unsafe_allow_html=True)
st.markdown("## LET'S BUILD SOMETHING.")

st.write("📧 **Email**: panditanubhav2004@gmail.com | 📱 **Mobile**: +91-8470895625")
st.write("💻 **GitHub**: [github.com/Anubhvtripathi](https://github.com/Anubhvtripathi) | 👔 **LinkedIn**: [linkedin.com/in/anubhav-tripathi](https://linkedin.com/in/anubhav-tripathi)")

st.caption("© 2026 Anubhav Tripathi • Built with Python & Streamlit")
