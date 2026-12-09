/* =========================================================
   All content of the Data Science portfolio lives here.
   To add a YouTube video: paste the link into  video: ""
   (certificates) or  introVideo: ""  (About me).
   ========================================================= */
window.DS = {
  person: {
    name: "Seyran Gurbanov",
    pro: "Seiran Abdullah",
    studentId: "531561",
    course: "Programming for Data Science",
    teacher: "Prof. Amit Joshi",
    uni: "Riga Nordic University",
    program: "MSc Computer Systems",
    email: "seiranabdullah@gmail.com",
    location: "Riga, Latvia",
    cv: "../seiranabdullah.pdf",
    linkedin: "https://www.linkedin.com/in/seiranabdullah",
    github: "https://github.com/seiranabdullah",
    youtube: "https://www.youtube.com/@seiranabdullah",
    behance: "https://www.behance.net/seiranabdullah",
    instagram: "https://www.instagram.com/seiranabdullah",
    introVideo: "", // YouTube link of the intro video
    certPlaylist: "PLJyl4nVlHzk8" // YouTube playlist with the 11 certificate videos (each cert also has its own video link)
  },

  journey: [
    { from: "1999", to: "2010", title: "School No. 3, Khirdalan", kind: "edu" },
    { from: "2010", to: "2014", title: "BSc Computer Engineering · Azerbaijan Technical University", kind: "edu" },
    { from: "2016", to: "2017", title: "Graphic & Web Designer · INNOA Design", kind: "work" },
    { from: "2017", to: "2021", title: "Graphic & Motion Designer, Video Editor · Globus Travel", kind: "work" },
    { from: "2021", to: "2026", title: "Graphic & Motion Designer, Video Editor · MTK International School", kind: "work" },
    { from: "2026", to: "2028", title: "MSc Computer Systems · Riga Nordic University", kind: "edu", now: true }
  ],

  projects: [
    {
      id: "agency",
      title: "AI Creative & Video Marketing Agency",
      tag: "Mini project · AI agents",
      text: "8 AI employees (7 specialists + a Project Manager) create a full short-video campaign for a client: research, plan, scripts, design, storyboard, posting plan and partners. A Review Board of 5 AI reviewers checks the work and says IMPLEMENT only when all 5 say YES. The Boss Command Center lets the Boss assign tasks, watch a live task board, read reports and chat with the Project Manager, all from real Google Sheet data.",
      stack: ["Gemini API", "Google Apps Script", "Google Sheets", "JavaScript", "GitHub Pages"],
      live: "https://seiranabdullah.github.io/ai-creative-video-agency/",
      repo: "https://github.com/seiranabdullah/ai-creative-video-agency",
      links: [
        { label: "Boss Command Center", url: "https://seiranabdullah.github.io/ai-creative-video-agency/boss/" },
        { label: "Demo video", url: "https://drive.google.com/file/d/1DjgPu_bC8nsdkA1nl7fXL6dlDJZbA6My/view?usp=sharing" },
        { label: "Presentation", url: "files/agency/AI_Agency_Final_Presentation.pdf" }
      ],
      color: "#e04a22"
    },
    {
      id: "aiorhuman",
      title: "AI or Human? Text Detector",
      tag: "Mini project · Machine learning",
      text: "A machine learning app that reads an essay and predicts if a person or an AI wrote it. Trained on a large essay dataset, with a full analysis notebook and a live web app.",
      stack: ["Python", "pandas", "scikit-learn", "Streamlit", "Jupyter"],
      live: "https://ai-or-human-seyran.streamlit.app",
      repo: "https://github.com/seiranabdullah/ai-or-human-detector",
      links: [
        { label: "Presentation", url: "https://docs.google.com/presentation/d/1559_ljlaircqluT8-SmVCZU0vE42VbTj/edit?usp=sharing" },
        { label: "Final report", url: "https://drive.google.com/file/d/14xhauSB6MO_SW6Qx0mp6miE2uvqbU9Qw/view?usp=sharing" },
        { label: "Demo video", url: "https://drive.google.com/file/d/15KEj-IeaSjKO5R0piMdDILDvUaHpe9er/view?usp=sharing" }
      ],
      color: "#1f6feb"
    },
    {
      id: "hireready",
      title: "HireReady: AI Interview Coach",
      tag: "AI agent prototype",
      text: "An AI interview coach for Data and Python jobs. It reads your CV and the job ad, interviews you in simple English, asks follow-up questions and coding tasks, and gives a scored feedback report.",
      stack: ["Claude", "Prompt engineering", "HTML / JS", "PDF & DOCX reading"],
      live: "https://claude.ai/artifact/XXwnkrTPXmDGM5ViVpvdGE",
      slides: "files/hireready/HireReady_Presentation.pptx",
      color: "#0f9d8a"
    },
    {
      id: "menuapp",
      title: "Menu-Driven Python App",
      tag: "Programming assignment",
      text: "23 Python tasks in one menu. Pick a task, enter inputs, see the result and save it to a PDF. It runs right here in the browser with real Python (Pyodide), and also in Google Colab.",
      stack: ["Python", "Pyodide", "jsPDF", "reportlab"],
      live: "menu-app/",
      repo: "https://github.com/seiranabdullah/seiranabdullah-site/tree/main/data_science/menu-app",
      color: "#7c3aed"
    }
  ],

  // Tasks log (sorted by date in the page) — titles = the lecturer's assignment names
  tasks: [
    {
      date: "2026-09-30",
      title: "Profile & Project Idea: CV, LinkedIn, GitHub and Intro Animation",
      text: "ATS-friendly CV, LinkedIn and GitHub profiles, and an animated introduction that explains who I am and my full profile.",
      files: [
        { label: "ATS CV (PDF)", url: "../seiranabdullah.pdf" },
        { label: "LinkedIn", url: "https://www.linkedin.com/in/seiranabdullah" },
        { label: "GitHub", url: "https://github.com/seiranabdullah" },
        { label: "Intro animation", url: "#about" }
      ]
    },
    {
      date: "2026-10-07",
      title: "IBM AI Fundamentals: Foundations for Understanding AI & Language and Vision in AI",
      text: "The first two IBM SkillsBuild certifications, each with the certificate, a presentation and a screen recording.",
      files: [
        { label: "Foundations for Understanding AI", cert: "05" },
        { label: "Language and Vision in AI", cert: "10" }
      ]
    },
    {
      date: "2026-10-14",
      title: "IBM Certifications: AI Literacy & AI-Enabled Applications for Customer Service",
      text: "Two more IBM SkillsBuild certifications with detailed presentations: what I learned, the tasks I did, screenshots and certificates.",
      files: [
        { label: "AI Literacy", cert: "06" },
        { label: "AI for Customer Service", cert: "04" }
      ]
    },
    {
      date: "2026-10-21",
      title: "Own AI Agent: HireReady AI Interview Coach",
      text: "My own public AI agent with a presentation: it reads a CV and a job ad, interviews the student and gives a scored report. Plus the IBM Artificial Intelligence Fundamentals certification.",
      files: [
        { label: "Live AI agent", url: "https://claude.ai/artifact/XXwnkrTPXmDGM5ViVpvdGE" },
        { label: "Presentation (PPTX)", url: "files/hireready/HireReady_Presentation.pptx" },
        { label: "Artificial Intelligence Fundamentals", cert: "11" }
      ]
    },
    {
      date: "2026-11-01",
      title: "11 IBM SkillsBuild Certifications",
      text: "All 11 IBM SkillsBuild digital credentials completed (28 Oct – 1 Nov 2026, about 66 study hours). Each has a certificate, a 10-slide presentation and a screen recording.",
      files: [{ label: "Open all certificates", url: "#certifications" }]
    },
    {
      date: "2026-11-04",
      title: "Autonomous AI Agency: 8 AI Employees (Marketing Agency)",
      text: "An AI Creative & Video Marketing Agency built with the ai-employees repository: 7 specialists + 1 Project Manager, Google Sheet ledger, daily email report, GitHub code and presentation.",
      files: [
        { label: "Live agency", url: "https://seiranabdullah.github.io/ai-creative-video-agency/" },
        { label: "Google Sheet ledger", url: "https://docs.google.com/spreadsheets/d/1kQIthVf84eAV-QY9xxGR8ejcgewBRdvRsMU3WhxDb8o/edit?usp=sharing" },
        { label: "GitHub", url: "https://github.com/seiranabdullah/ai-creative-video-agency" },
        { label: "Demo video", url: "https://drive.google.com/file/d/12hdu2wrP6jrVFeOoyVLrXzogLME8DnLr/view?usp=sharing" }
      ]
    },
    {
      date: "2026-11-04",
      title: "Python Basics: Operators, Conditions, Loops and Functions",
      text: "Class activity Tasks 0–6 + Final Task in Google Colab. The notebook writes every result into one PDF report.",
      files: [
        { label: "Open in Colab", url: "https://colab.research.google.com/github/seiranabdullah/seiranabdullah-site/blob/main/data_science/files/python-basics/Seyran_Gurbanov_PythonBasics.ipynb" },
        { label: "Notebook (.ipynb)", url: "files/python-basics/Seyran_Gurbanov_PythonBasics.ipynb" },
        { label: "PDF report", url: "files/python-basics/Seyran_Gurbanov_PythonBasics.pdf" }
      ]
    },
    {
      date: "2026-11-04",
      title: "Mini Project: AI or Human? Text Detector",
      text: "Machine learning classifier that predicts if a text was written by a person or by AI: live web app, code, final report, presentation and demo video.",
      files: [
        { label: "Live app", url: "https://ai-or-human-seyran.streamlit.app" },
        { label: "GitHub", url: "https://github.com/seiranabdullah/ai-or-human-detector" },
        { label: "Presentation", url: "https://docs.google.com/presentation/d/1559_ljlaircqluT8-SmVCZU0vE42VbTj/edit?usp=sharing" },
        { label: "Final report", url: "https://drive.google.com/file/d/14xhauSB6MO_SW6Qx0mp6miE2uvqbU9Qw/view?usp=sharing" },
        { label: "Demo video", url: "https://drive.google.com/file/d/15KEj-IeaSjKO5R0piMdDILDvUaHpe9er/view?usp=sharing" }
      ]
    },
    {
      date: "2026-11-25",
      title: "Design, Deploy & Manage an Autonomous AI Agency: Boss Command Center",
      text: "The hosted AI Agency with a Boss login: assign tasks to the Project Manager or any employee, live task board, reports with charts and export, chat with the Project Manager from real Google Sheet data, and daily status emails.",
      files: [
        { label: "Boss Command Center", url: "https://seiranabdullah.github.io/ai-creative-video-agency/boss/", hot: true },
        { label: "Demo video", url: "https://drive.google.com/file/d/1DjgPu_bC8nsdkA1nl7fXL6dlDJZbA6My/view?usp=sharing" },
        { label: "Google Sheet ledger", url: "https://docs.google.com/spreadsheets/d/1kQIthVf84eAV-QY9xxGR8ejcgewBRdvRsMU3WhxDb8o/edit?usp=sharing" },
        { label: "GitHub", url: "https://github.com/seiranabdullah/ai-creative-video-agency" },
        { label: "Agency Proposal", url: "files/agency/Agency_Proposal.docx" },
        { label: "Agency Plan", url: "files/agency/Agency_Plan.docx" },
        { label: "Presentation (PDF)", url: "files/agency/AI_Agency_Final_Presentation.pdf" },
        { label: "Presentation (PPTX)", url: "files/agency/AI_Agency_Final_Presentation.pptx" }
      ]
    },
    {
      date: "2026-11-25",
      title: "Menu-Driven App with PDF Export",
      text: "23 coding tasks in one Python menu program. The user selects a task, enters inputs, sees the result and can save Task Name, Inputs and Result to a PDF.",
      files: [
        { label: "Run live in browser", url: "menu-app/", hot: true },
        { label: "Open in Colab", url: "https://colab.research.google.com/github/seiranabdullah/seiranabdullah-site/blob/main/data_science/menu-app/menu_app.ipynb" },
        { label: "Source (menu_app.py)", url: "menu-app/menu_app.py" }
      ]
    },
    {
      date: "2026-11-25",
      title: "Complete Student Portfolio Page",
      text: "This page: About Me, Projects, 11 Certifications with presentations and recordings, Tasks log and Contact form.",
      files: [{ label: "You are here", url: "#top" }]
    },
    {
      date: "2026-12-02",
      title: "Profile Page Update: Certificate Presentations, Videos and All Prototypes",
      text: "All certificate presentations (PDF + PPT) with screen recordings, and all AI prototypes on one page.",
      files: [{ label: "Certifications", url: "#certifications" }, { label: "Projects", url: "#projects" }]
    }
  ],

  certs: [
 {
  "n": "01",
  "file": "01_Getting_Started_with_Generative_AI",
  "name": "Getting Started with Generative AI",
  "level": "Foundational",
  "issued": "1 Nov 2026",
  "minutes": 240,
  "credly": "bae5d7e2-722b-42db-89dd-21c678493773",
  "modules": [
   "Foundations in Generative AI",
   "Ethical Considerations for Generative AI",
   "Introduction to Large Language Models"
  ],
  "skills": [
   "Generative AI",
   "Large Language Models",
   "IBM Granite",
   "Prompting techniques",
   "IBM AI Risk Atlas"
  ],
  "video": "https://www.youtube.com/watch?v=VoFEZ4aNi-I"
 },
 {
  "n": "02",
  "file": "02_Make_Agentic_AI_Work_for_You",
  "name": "Make Agentic AI Work for You",
  "level": "Foundational",
  "issued": "1 Nov 2026",
  "minutes": 270,
  "credly": "f13a3ae7-53d9-448d-9615-d7853c286557",
  "modules": [
   "Unleashing the Power of AI Agents",
   "Introduction to Retrieval Augmented Generation",
   "The Rise of Multiagent Systems"
  ],
  "skills": [
   "AI agents",
   "Retrieval-augmented generation",
   "Multiagent systems",
   "IBM watsonx",
   "IBM Granite"
  ],
  "video": "https://www.youtube.com/watch?v=RYo1Ezgj_DE"
 },
 {
  "n": "03",
  "file": "03_Retrieval_Augmented_Generation",
  "name": "Retrieval-Augmented Generation for Enhanced AI Outputs",
  "level": "Intermediate",
  "issued": "1 Nov 2026",
  "minutes": 240,
  "credly": "5930d51b-452b-4d0a-acd4-6f7d69420bee",
  "modules": [
   "Retrieval-Augmented Generation for Enhanced AI Outputs"
  ],
  "skills": [
   "RAG workflow",
   "Document retrieval",
   "RAG metrics",
   "Text generation",
   "RAG implementation techniques"
  ],
  "video": "https://www.youtube.com/watch?v=gB4cGnAAlnQ"
 },
 {
  "n": "04",
  "file": "04_AI_Enabled_Applications_for_Customer_Service",
  "name": "AI-Enabled Applications for Customer Service",
  "level": "Advanced",
  "issued": "31 Oct 2026",
  "minutes": 450,
  "credly": "eb18219e-7233-4ba8-89c9-849907c50079",
  "modules": [
   "AI-Powered Chatbots",
   "AI-Powered Ticket Routing and Recommendation Systems",
   "Knowledge Management Systems and Customer Analytics"
  ],
  "skills": [
   "Conversational AI",
   "Natural language understanding",
   "Flow logic",
   "IBM watsonx",
   "Knowledge management systems"
  ],
  "video": "https://www.youtube.com/watch?v=cvTNq83lKaY"
 },
 {
  "n": "05",
  "file": "05_AI_Fundamentals_Foundations_for_Understanding_AI",
  "name": "AI Fundamentals: Foundations for Understanding AI",
  "level": "Intermediate",
  "issued": "31 Oct 2026",
  "minutes": 550,
  "credly": "134cea12-2fb6-4d63-8de0-11f30977cab6",
  "modules": [
   "Introduction to Artificial Intelligence",
   "The Intelligence Behind AI",
   "Machine Learning",
   "Neural Networks and Deep Learning",
   "AI Forms and Functions"
  ],
  "skills": [
   "Machine learning",
   "Neural networks",
   "Deep learning",
   "Computer vision basics",
   "AI prompt writing"
  ],
  "video": "https://www.youtube.com/watch?v=UxLJqgWOC-o"
 },
 {
  "n": "06",
  "file": "06_AI_Literacy",
  "name": "AI Literacy",
  "level": "Foundational",
  "issued": "31 Oct 2026",
  "minutes": 225,
  "credly": "0af4bf84-536b-431d-b966-401b7b9775a3",
  "modules": [
   "Exploring Artificial Intelligence",
   "Interacting with AI"
  ],
  "skills": [
   "AI prompt writing",
   "Data literacy",
   "Working with AI assistants",
   "Pattern recognition",
   "Generative AI use"
  ],
  "video": "https://www.youtube.com/watch?v=ID4TJYNuQFE"
 },
 {
  "n": "07",
  "file": "07_Craft_Precise_Prompts_for_AI_Models",
  "name": "Craft Precise Prompts for AI Models",
  "level": "Intermediate",
  "issued": "31 Oct 2026",
  "minutes": 240,
  "credly": "2c6112dc-9cea-44e0-b8bd-4c5ea0a23f97",
  "modules": [
   "Craft Precise Prompts for AI Models"
  ],
  "skills": [
   "Prompt engineering",
   "Prompt techniques",
   "Prompt templates",
   "Prompt variables",
   "Generative AI"
  ],
  "video": "https://www.youtube.com/watch?v=NRZP4dq_7Wc"
 },
 {
  "n": "08",
  "file": "08_Explore_Emerging_Tech",
  "name": "Explore Emerging Tech",
  "level": "Foundational",
  "issued": "31 Oct 2026",
  "minutes": 405,
  "credly": "46624095-7668-4b8c-a946-9e70b3dc0911",
  "modules": [
   "Exploring Data",
   "Exploring Artificial Intelligence",
   "Exploring Cloud Computing",
   "Exploring Cybersecurity",
   "Exploring Quantum Computing"
  ],
  "skills": [
   "Data analysis basics",
   "Cloud service models",
   "Cloud deployment",
   "Threat identification",
   "Quantum computing basics"
  ],
  "video": "https://www.youtube.com/watch?v=H0jZES0KTyI"
 },
 {
  "n": "09",
  "file": "09_Generative_AI_Essentials_Using_LLMs_to_Work_with_Data",
  "name": "Generative AI Essentials: Using LLMs to Work with Data",
  "level": "Foundational",
  "issued": "31 Oct 2026",
  "minutes": 270,
  "credly": "6c551a22-bfba-4e7d-801b-da064a36a87c",
  "modules": [
   "Introduction to Large Language Models",
   "Summarizing Data Using IBM Granite",
   "Classifying Data Using IBM Granite"
  ],
  "skills": [
   "Large language models",
   "IBM Granite",
   "IBM watsonx",
   "Data classification",
   "Sentiment analysis"
  ],
  "video": "https://www.youtube.com/watch?v=SCGFL7p3f9A"
 },
 {
  "n": "10",
  "file": "10_AI_Fundamentals_Language_and_Vision_in_AI",
  "name": "AI Fundamentals: Language and Vision in AI",
  "level": "Intermediate",
  "issued": "29 Oct 2026",
  "minutes": 640,
  "credly": "83c60e5f-c2c4-4a2e-8fe3-5cec44ac5550",
  "modules": [
   "AI in the Real World",
   "Natural and Artificial Language Processing",
   "Computer Vision",
   "AI Agents",
   "Your Future in AI"
  ],
  "skills": [
   "Natural language processing",
   "Computer vision",
   "Image classification",
   "Generative AI image creation",
   "Agentic AI"
  ],
  "video": "https://www.youtube.com/watch?v=DmgkMo_DPRs"
 },
 {
  "n": "11",
  "file": "11_Artificial_Intelligence_Fundamentals",
  "name": "Artificial Intelligence Fundamentals",
  "level": "Intermediate",
  "issued": "29 Oct 2026",
  "minutes": 545,
  "credly": "7f93216c-64b5-48c0-9aa9-d459ab18b624",
  "modules": [
   "Introduction to Artificial Intelligence",
   "Natural Language Processing and Computer Vision",
   "Machine Learning and Deep Learning",
   "Run AI Models with IBM Watson Studio",
   "AI Ethics",
   "Your Future in AI: The Job Landscape"
  ],
  "skills": [
   "Machine learning",
   "Deep learning",
   "NLP",
   "Computer vision",
   "IBM Watson Studio"
  ],
  "video": "https://www.youtube.com/watch?v=6vAcoAsiYjA"
 }
]
};
