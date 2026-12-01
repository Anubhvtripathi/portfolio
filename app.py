import json
import re
import streamlit as st
from pydantic import BaseModel, Field

st.set_page_config(
    page_title="Anubhav Tripathi | Software Developer",
    page_icon="AT",
    layout="wide",
    initial_sidebar_state="expanded",
)

st.markdown(
    """
<style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap');

    html, body, [class*="css"] {
        font-family: 'Inter', sans-serif;
        background-color: #09090b;
        color: #f4f4f5;
    }

    .block-container {
        padding-top: 2.2rem;
        padding-bottom: 4rem;
        max-width: 1120px;
    }

    [data-testid="stSidebar"] {
        background-color: #111216;
        border-right: 1px solid rgba(255, 255, 255, 0.08);
    }

    .panel-card {
        background: #111216;
        border: 1px solid rgba(255, 255, 255, 0.09);
        border-radius: 14px;
        padding: 22px;
        margin-bottom: 18px;
    }

    .eyebrow {
        font-family: 'JetBrains Mono', monospace;
        color: #38bdf8;
        font-size: 0.78rem;
        letter-spacing: 0.08em;
        text-transform: uppercase;
    }

    .hero-heading {
        font-family: 'Space Grotesk', sans-serif;
        font-weight: 700;
        color: #f4f4f5;
        font-size: 2.6rem;
        line-height: 1.12;
        margin: 8px 0 12px 0;
    }

    .tag-pill {
        display: inline-block;
        padding: 3px 10px;
        border-radius: 999px;
        font-family: 'JetBrains Mono', monospace;
        font-size: 11px;
        background: rgba(255, 255, 255, 0.05);
        color: #d4d4d8;
        border: 1px solid rgba(255, 255, 255, 0.1);
        margin-right: 6px;
        margin-bottom: 6px;
    }
</style>
""",
    unsafe_allow_html=True,
)

st.sidebar.markdown(
    """
<div style="padding-bottom: 12px; border-bottom: 1px solid rgba(255,255,255,0.08);">
    <div style="font-family: 'Space Grotesk', sans-serif; font-weight: 700; font-size: 18px; color: #f4f4f5;">Anubhav Tripathi</div>
    <div style="font-family: 'JetBrains Mono', monospace; font-size: 11px; color: #38bdf8;">Software Developer • B.Tech CSE (Data Science)</div>
</div>
""",
    unsafe_allow_html=True,
)

recruiter_mode = st.sidebar.checkbox("10-Second Recruiter Brief", value=False)
section = st.sidebar.radio(
    "Section",
    ["All Sections", "Projects", "Skills", "Problem Solving", "Education & Certifications", "Contact"],
)

RESUME_TEXT = """====================================================================
ANUBHAV TRIPATHI — RESUME
Software Developer | Computer Science Engineering Student
Email: panditanubhav2004@gmail.com | Mobile: +91-8470895625
GitHub: https://github.com/Anubhvtripathi
LinkedIn: https://www.linkedin.com/in/anubhavtripathi007/
====================================================================

EDUCATION
- B.Tech in Computer Science & Engineering (Data Science)
  Lovely Professional University | CGPA: 7.57 | Aug 2024 — Present
- Intermediate (12th Grade): 73% (2024)
- Matriculation (10th Grade): 82% (2021)

TECHNICAL SKILLS
- Programming Languages: C++, C, Java, Python, JavaScript
- Web Technologies: HTML, CSS, JavaScript
- Databases: MySQL
- Tools & Platforms: Git, GitHub, Streamlit, Power BI, Microsoft Excel
- AI Technologies: LLMs, Agentic AI, AI-powered application development

PROJECTS
1. JSON Genie – Text to Structured Data
   GitHub: https://github.com/Anubhvtripathi/json-genie-text-to-structured-data
   Live Demo: https://json-genie-text-to-structured-data-ntksiqtp7tbeyvsngyvjfu.streamlit.app/
2. Traffic Incident Analysis (INT 375)
   GitHub: https://github.com/Anubhvtripathi/Anubhvtripathi/tree/main/Traffic%20Incident%20Analysis
3. DisasterScope — FEMA Data Intelligence Dashboard (1953–2025)
   GitHub: https://github.com/Anubhvtripathi/DisasterScope-PowerBI
4. JarvisOS — Multi-Agent Desktop Assistant (Local / Private Build)

CERTIFICATIONS & TRAINING
- LOAI Engineer Launchpad: Mastering LLMs and Agentic AI (LPU, Aug 2026)
- Database Management System (Infosys Springboard, Jul 2026)
- Programming Using C++ (Infosys Springboard, Aug 2025)
- Data Structures & Algorithms CSE205 (Neo Colab, Jan 2025)
====================================================================
"""

st.sidebar.download_button(
    label="Download Resume (.txt)",
    data=RESUME_TEXT,
    file_name="Anubhav_Tripathi_Resume.txt",
    mime="text/plain",
)


class PersonExtract(BaseModel):
    name: str | None = Field(default=None, description="Extracted name")
    email: str | None = Field(default=None, description="Extracted email")
    skills: list[str] = Field(default_factory=list, description="Detected technical keywords")


if recruiter_mode:
    st.markdown('<div class="eyebrow">10-Second Recruiter Brief</div>', unsafe_allow_html=True)
    st.title("Anubhav Tripathi")
    st.write("**Software Developer | B.Tech CSE (Data Science) @ Lovely Professional University** • CGPA: **7.57**")
    st.write(
        "Email: panditanubhav2004@gmail.com | "
        "[GitHub](https://github.com/Anubhvtripathi) | "
        "[LinkedIn](https://www.linkedin.com/in/anubhavtripathi007/)"
    )

    c1, c2, c3 = st.columns(3)
    c1.markdown("**JSON Genie**\n\nStreamlit + Pydantic + Groq Llama 3.3 structured text parser ([Live](https://json-genie-text-to-structured-data-ntksiqtp7tbeyvsngyvjfu.streamlit.app/)).")
    c2.markdown("**Traffic Incident Analysis**\n\n10,000-row data cleaning, 6 EDA plots & Random Forest classifier (79.50% test accuracy).")
    c3.markdown("**DisasterScope**\n\nPower BI & DAX dashboard analyzing FEMA disaster declarations (1953–2025).")
    st.stop()


st.markdown('<div class="eyebrow">Software Developer | Computer Science Engineering Student</div>', unsafe_allow_html=True)
st.markdown('<h1 class="hero-heading">Anubhav Tripathi</h1>', unsafe_allow_html=True)
st.write(
    "B.Tech Computer Science & Engineering (Data Science) student at Lovely Professional University (CGPA: 7.57). "
    "Building structured AI tools, data workflows, and reliable software."
)

col1, col2, col3 = st.columns([1, 1, 4])
col1.link_button("GitHub", "https://github.com/Anubhvtripathi")
col2.link_button("LinkedIn", "https://www.linkedin.com/in/anubhavtripathi007/")

st.markdown("---")

if section in ("All Sections", "Projects"):
    st.subheader("01 / Selected Projects")

    st.markdown(
        """
        <div class="panel-card">
            <div class="eyebrow">Live App • Python &amp; Pydantic</div>
            <h3 style="margin: 6px 0;">JSON Genie – Text to Structured Data</h3>
            <p style="color: #a1a1aa;">
                Streamlit application converting messy invoices, emails, job posts, and custom documents into Pydantic-validated JSON using Groq Llama models or a deterministic local fallback extractor.
            </p>
            <span class="tag-pill">Python</span>
            <span class="tag-pill">Streamlit</span>
            <span class="tag-pill">Pydantic</span>
            <span class="tag-pill">Groq API</span>
            <span class="tag-pill">pytest (9 passed)</span>
        </div>
        """,
        unsafe_allow_html=True,
    )
    pcol1, pcol2 = st.columns([1, 4])
    pcol1.link_button("Live Demo", "https://json-genie-text-to-structured-data-ntksiqtp7tbeyvsngyvjfu.streamlit.app/")
    pcol2.link_button("GitHub Repo", "https://github.com/Anubhvtripathi/json-genie-text-to-structured-data")

    sample_input = st.text_input(
        "Test Pydantic Model Extraction:",
        value="Anubhav Tripathi (panditanubhav2004@gmail.com) works with Python, C++, SQL, and Git.",
    )
    if st.button("Validate with Pydantic"):
        found_email = re.search(r"[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}", sample_input)
        found_skills = [
            kw for kw in ["Python", "C++", "Java", "JavaScript", "SQL", "MySQL", "Git", "Streamlit", "Power BI"]
            if kw.lower() in sample_input.lower()
        ]
        model = PersonExtract(
            name=sample_input.split("(")[0].strip() if "(" in sample_input else None,
            email=found_email.group(0) if found_email else None,
            skills=found_skills,
        )
        st.json(json.loads(model.model_dump_json()))

    st.markdown(
        """
        <div class="panel-card">
            <div class="eyebrow">Data Science • INT 375</div>
            <h3 style="margin: 6px 0;">Traffic Incident Analysis</h3>
            <p style="color: #a1a1aa;">
                Cleaned 10,000 urban traffic telemetry rows (mean/mode imputation to 0 nulls), generated 6 EDA visualizations, and trained a Scikit-learn Random Forest classifier achieving 79.50% test accuracy.
            </p>
        </div>
        """,
        unsafe_allow_html=True,
    )
    st.link_button("View Notebook & Report", "https://github.com/Anubhvtripathi/Anubhvtripathi/tree/main/Traffic%20Incident%20Analysis")

    st.markdown(
        """
        <div class="panel-card">
            <div class="eyebrow">Business Intelligence • Power BI</div>
            <h3 style="margin: 6px 0;">DisasterScope — FEMA Data Intelligence Dashboard (1953–2025)</h3>
            <p style="color: #a1a1aa;">
                Interactive Power BI &amp; DAX dashboard exploring year-wise disaster trends, state-wise distribution, incident types, and seasonal cycles.
            </p>
        </div>
        """,
        unsafe_allow_html=True,
    )
    st.link_button("View DisasterScope Repo", "https://github.com/Anubhvtripathi/DisasterScope-PowerBI")

if section in ("All Sections", "Skills"):
    st.subheader("02 / Technical Skills")
    s1, s2, s3 = st.columns(3)
    s1.markdown("**Programming Languages**\n- C++\n- C\n- Java\n- Python\n- JavaScript")
    s2.markdown("**Web & Databases**\n- HTML\n- CSS\n- JavaScript\n- MySQL")
    s3.markdown("**Tools & AI Technologies**\n- Git & GitHub\n- Streamlit, Power BI, Microsoft Excel\n- LLMs, Agentic AI, AI-powered application development")

if section in ("All Sections", "Problem Solving"):
    st.subheader("03 / Problem Solving & Core DSA")
    st.write("Practicing core Data Structures & Algorithms in C++ and Python across arrays, strings, linked lists, stacks, queues, trees, and binary search.")

if section in ("All Sections", "Education & Certifications"):
    st.subheader("04 / Education & Certifications")
    e1, e2 = st.columns(2)
    e1.markdown(
        "**Education**\n"
        "- **B.Tech CSE (Data Science)** — Lovely Professional University (CGPA: 7.57 | Aug 2024 — Present)\n"
        "- **Intermediate (12th)** — 73% (2024)\n"
        "- **Matriculation (10th)** — 82% (2021)"
    )
    e2.markdown(
        "**Certifications & Training**\n"
        "- LOAI Engineer Launchpad: Mastering LLMs and Agentic AI (LPU, Aug 2026)\n"
        "- Database Management System (Infosys Springboard, Jul 2026)\n"
        "- Programming Using C++ (Infosys Springboard, Aug 2025)\n"
        "- Data Structures & Algorithms CSE205 (Neo Colab, Jan 2025)"
    )
    st.link_button("Browse Certificate PDFs", "https://github.com/Anubhvtripathi/certificate")

if section in ("All Sections", "Contact"):
    st.subheader("05 / Contact")
    st.write("Email: panditanubhav2004@gmail.com • Phone: +91-8470895625 • Location: India")
