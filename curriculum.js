// Default roadmap. Safe to edit: your progress is keyed by item `id`, so keep ids stable.
// Add new items/skills/phases freely; removed ids simply stop showing (your saved data is kept).
window.CURRICULUM = {
  version: '2026.12.2',
  updated: '2026-12-22',
  profile: {
    from: 'Senior Data Analyst (SQL, Python/pandas, Excel, Power BI, Tableau)',
    to: 'AI Engineer - LLM apps, RAG & agents (Insurance)',
    pace: '5-10 hrs/week'
  },

  research: {
    asOf: 'December 2026',
    headline: [
      { stat: '#1 & #2', text: '"AI literacy" and "AI, automation & data application" are now the top two core skills employers prioritise; 82% expect increased use of AI literacy by 2032.', source: 'WEF Future of Jobs 2027', url: 'https://www.weforum.org/publications/the-future-of-jobs-report-2027' },
      { stat: 'Fastest growing', text: 'AI & ML specialists and process-automation specialists are among the fastest-growing roles. Clerical roles decline most; software testers and web developers are also among the fastest declining.', source: 'WEF Future of Jobs 2027', url: 'https://www.weforum.org/publications/the-future-of-jobs-report-2027' },
      { stat: '24%', text: 'of employers expect use of hand-written programming skills to FALL - value shifts to specifying, directing and verifying AI-generated work.', source: 'WEF Future of Jobs 2027', url: 'https://www.weforum.org/publications/the-future-of-jobs-report-2027' },
      { stat: 'New tasks', text: 'Emerging tasks: interpreting AI-generated insights, orchestrating human-AI teams, and verifying & governing AI outputs.', source: 'WEF Future of Jobs 2027', url: 'https://www.weforum.org/publications/the-future-of-jobs-report-2027' },
      { stat: '64 / 100', text: 'workers will need training by 2032; ~40% of core skills change within 5 years; AI deployed across 79% of job roles.', source: 'WEF Future of Jobs 2027', url: 'https://www.weforum.org/publications/the-future-of-jobs-report-2027' },
      { stat: '88%', text: 'organisational AI adoption. SWE-bench Verified jumped 60% -> ~100% in one year; agents on real computer tasks (OSWorld) 12% -> ~66% - capable, but still fail ~1 in 3.', source: 'Stanford AI Index 2026', url: 'https://hai.stanford.edu/ai-index/2026-ai-index-report' },
      { stat: '362', text: 'documented AI incidents in 2025 (up from 233). Responsible-AI practice lags capability - evaluation & governance skills are scarce.', source: 'Stanford AI Index 2026', url: 'https://hai.stanford.edu/ai-index/2026-ai-index-report' },
      { stat: '4x', text: 'growth in Forward Deployed Engineer (FDE) listings in 12 months - one of the few roles startups struggle to fill. Mostly at AI-product companies that need engineers to embed with enterprise customers and get AI into production.', source: 'The Pragmatic Engineer (2026 update)', url: 'https://newsletter.pragmaticengineer.com/p/forward-deployed-engineers' },
      { stat: 'Open stack', text: 'Agent interoperability is standardising under neutral governance: A2A v1.0 (agent-to-agent) and AGENTS.md now sit with the Agentic AI Foundation (Linux Foundation) alongside MCP; Agent Skills is an open format. Learn the protocols, not just one vendor SDK.', source: 'A2A Protocol / AAIF', url: 'https://a2a-protocol.org/latest/' },
      { stat: '12 states', text: 'piloting the NAIC AI Systems Evaluation Tool - the questionnaire regulators will use in exams to ask insurers about AI inventories, governance and high-risk models. Adoption was expected at the 2026 Fall National Meeting.', source: 'NAIC', url: 'https://content.naic.org/insurance-topics/artificial-intelligence' },
      { stat: '2 Dec 2027', text: 'EU AI Act high-risk (Annex III) obligations - which include life & health insurance pricing - now apply from this date; transparency duties for AI-generated content applied from Aug 2026.', source: 'EU AI Act Explorer', url: 'https://artificialintelligenceact.eu/implementation-timeline/' },
      { stat: 'Draft 2.0', text: 'NIST released a draft update to its AI Risk Management Framework on 9 Dec 2026 (comments close 8 Feb 2027) - the first revision since 2023. Governance frameworks are actively moving.', source: 'NIST', url: 'https://www.nist.gov/itl/ai-risk-management-framework' },
      { stat: '3,400', text: 'catalogued AI risks across 127 source frameworks (Dec 2026 update). MIT\'s expert survey flags Finance & Insurance as a particularly vulnerable sector; a 2026 MIT/SOA study names governance failure and explainability as top actuarial concerns.', source: 'MIT AI Risk Initiative', url: 'https://airisk.mit.edu/' },
      { stat: '7 in 10', text: 'companies call analytical thinking essential; AI & big data top the fastest-growing skills list.', source: 'WEF Future of Jobs 2025', url: 'https://www.weforum.org/publications/the-future-of-jobs-report-2025/digest/' }
    ],
    implications: [
      'The most automatable part of your current job is routine SQL, standard dashboards and ad-hoc pulls. Plan to delegate these to AI rather than compete with it.',
      'Your durable edge is insurance domain knowledge (loss ratio, frequency/severity, claims & underwriting flows), data intuition, statistics and stakeholder trust. AI systems need exactly this to be correct.',
      'The gap to AI Engineer is mostly (a) software-engineering habits: Python packaging, Git, APIs, tests, deployment; (b) LLM application patterns: structured output, tools, RAG, agents, MCP; (c) evaluation & observability.',
      'Evaluation is an analyst superpower: building test sets, choosing metrics, error analysis and A/B thinking are experimental design. Make this your signature skill.',
      'Insurance is regulated (NAIC AI Model Bulletin, Colorado SB21-169, EU AI Act for life/health pricing). Explainability, fairness testing and model governance are differentiators, not afterthoughts.',
      'Privacy first: learn local/open models and enterprise platforms. Never paste customer PII or claims data into public AI tools - use synthetic or public data for portfolio projects.',
      'Forward Deployed Engineer (FDE) is a strong-fit variant of AI Engineer: AI vendors selling claims, underwriting and document AI to insurers need engineers who can scope with business users, prove value with evals, and ship on the customer\'s stack. Domain knowledge + stakeholder skills + evals is exactly that profile.',
      'Governance is a credible pivot, not a detour: evals, fairness testing, documentation and insurance-regulation knowledge map directly onto AI Governance, Model Risk and AI Assurance roles. Phase 14 keeps that door open without slowing the engineer path.'
    ],
    targetRole: {
      title: 'AI Engineer (Insurance Analytics)',
      description: 'Builds and evaluates LLM-powered applications and agents that sit on top of enterprise data: text-to-SQL analytics assistants, policy/claims document Q&A, claims triage agents, and governed AI workflows - with measurable quality and regulatory-grade documentation.',
      bridges: ['Forward Deployed Engineer / Agent Engineer (AI vendors serving insurance)', 'Analytics Engineer (semantic layer + AI)', 'AI-augmented Senior Analyst / Analytics Lead', 'ML Engineer (pricing, fraud, claims)', 'AI Governance / Model Risk specialist']
    },
    priorities: [
      { skill: 'AI literacy & effective daily AI use', demand: 'Very high', headStart: 'Analytical thinking', priority: 'P0 - now' },
      { skill: 'Python engineering (beyond pandas), Git, APIs', demand: 'High (enabler)', headStart: 'Intermediate Python', priority: 'P1' },
      { skill: 'LLM app building: prompting, structured output, function calling', demand: 'Very high', headStart: 'SQL + Python', priority: 'P1' },
      { skill: 'RAG & context engineering', demand: 'Very high', headStart: 'Data modelling, search intuition', priority: 'P1' },
      { skill: 'Agents, tool use, MCP & A2A', demand: 'Very high (fastest growing)', headStart: 'You know the data systems agents need', priority: 'P1' },
      { skill: 'Evaluation, observability & LLMOps', demand: 'Very high & scarce', headStart: 'Stats, experiment design - your edge', priority: 'P1' },
      { skill: 'Customer discovery, scoping & delivery (FDE skills)', demand: 'Very high (FDE listings ~4x)', headStart: 'Stakeholder work, insurance domain', priority: 'P1 - practise at work' },
      { skill: 'Semantic layer / analytics engineering', demand: 'High', headStart: 'SQL, metric definitions', priority: 'P1' },
      { skill: 'Classical ML + explainability (GLM/GBM/SHAP)', demand: 'High in insurance', headStart: 'Stats background', priority: 'P2' },
      { skill: 'Responsible AI & insurance AI regulation', demand: 'High & rising', headStart: 'Domain knowledge', priority: 'P2' },
      { skill: 'AI governance, model risk & assurance (pivot option)', demand: 'High & rising (regulator-driven)', headStart: 'Insurance domain, stats, documentation habits', priority: 'P2 - keep warm' },
      { skill: 'Cloud AI platforms (Azure/AWS/GCP, Fabric/Databricks)', demand: 'High', headStart: 'Power BI ecosystem', priority: 'P2' },
      { skill: 'Math refresher (linear algebra, probability)', demand: 'Medium (enabler)', headStart: 'Stats basics', priority: 'P2 - light' },
      { skill: 'Fine-tuning / post-training, deep learning internals', demand: 'Medium for app builders', headStart: '-', priority: 'P3 - years 3-5' }
    ]
  },

  phases: [
    {
      id: 'p0', title: 'Orientation & AI Literacy', timeframe: 'Weeks 1-3',
      goal: 'Build accurate mental models of what LLMs can and cannot do, and understand where the job market is heading.',
      skills: [
        {
          id: 'p0-literacy', name: 'AI literacy & mental models',
          why: 'Ranked the #1 core skill by employers (WEF 2027). Everything else builds on this.',
          items: [
            { id: 'r-genai-everyone', title: 'Generative AI for Everyone', provider: 'DeepLearning.AI (Andrew Ng)', url: 'https://www.deeplearning.ai/courses/generative-ai-for-everyone', type: 'course', hours: 5, cost: 'Free' },
            { id: 'r-karpathy-intro', title: 'Intro to Large Language Models (1hr talk)', provider: 'Andrej Karpathy', url: 'https://www.youtube.com/watch?v=zjkBMFhNj_g', type: 'video', hours: 1, cost: 'Free' },
            { id: 'r-karpathy-deepdive', title: 'Deep Dive into LLMs like ChatGPT', provider: 'Andrej Karpathy', url: 'https://www.youtube.com/watch?v=7xTGNNLPyMI', type: 'video', hours: 3.5, cost: 'Free' },
            { id: 'r-ai-prompting', title: 'AI Prompting for Everyone', provider: 'DeepLearning.AI', url: 'https://www.deeplearning.ai/courses/ai-prompting-for-everyone', type: 'course', hours: 7, cost: 'Free' },
            { id: 'r-elements-ai', title: 'Elements of AI', provider: 'University of Helsinki', url: 'https://www.elementsofai.com/', type: 'course', hours: 15, cost: 'Free', optional: true }
          ]
        },
        {
          id: 'p0-landscape', name: 'Understand the job landscape',
          why: 'Know which tasks are being automated and which are growing so you invest time where it compounds.',
          items: [
            { id: 'r-wef-2027', title: 'Future of Jobs Report 2027 - key findings', provider: 'World Economic Forum', url: 'https://www.weforum.org/publications/the-future-of-jobs-report-2027', type: 'article', hours: 1, cost: 'Free' },
            { id: 'r-ai-index-2026', title: 'AI Index 2026 - top takeaways', provider: 'Stanford HAI', url: 'https://hai.stanford.edu/ai-index/2026-ai-index-report', type: 'article', hours: 1, cost: 'Free' },
            { id: 'r-anthropic-econ', title: 'Anthropic Economic Index (which tasks AI is used for)', provider: 'Anthropic', url: 'https://www.anthropic.com/economic-index', type: 'article', hours: 1, cost: 'Free' },
            { id: 't-impact-memo', title: 'Write a 1-page "How AI changes my team\'s work" memo: list your weekly tasks, mark automate / augment / human-only', provider: 'You', type: 'task', hours: 2 }
          ]
        }
      ]
    },

    {
      id: 'p1', title: 'AI-Augmented Analyst (quick wins at work)', timeframe: 'Months 1-3 (parallel)',
      goal: 'Get measurable productivity gains in your current role while you learn - this builds credibility and frees time.',
      skills: [
        {
          id: 'p1-copilot', name: 'AI pair-programming for SQL & Python',
          why: 'Directing and reviewing AI-written code is replacing hand-writing it (24% of employers expect programming use to fall).',
          items: [
            { id: 'r-gh-copilot-qs', title: 'GitHub Copilot quickstart', provider: 'GitHub Docs', url: 'https://docs.github.com/en/copilot/quickstart', type: 'docs', hours: 1, cost: 'Free' },
            { id: 'r-copilot-paired', title: 'Copilot for AI Paired Programming', provider: 'Microsoft', url: 'https://aka.ms/GitHubCopilotAI', type: 'course', hours: 6, cost: 'Free' },
            { id: 'r-genai-swdev', title: 'Generative AI for Software Development', provider: 'DeepLearning.AI', url: 'https://www.deeplearning.ai/specializations/generative-ai-for-software-development', type: 'course', hours: 31, cost: 'Free to audit', optional: true },
            { id: 't-refactor-sql', title: 'Use AI to refactor 3 of your production SQL queries + add data-quality checks; record time saved', provider: 'You', type: 'task', hours: 4 }
          ]
        },
        {
          id: 'p1-bi', name: 'AI inside your BI tools',
          why: 'Power BI / Tableau AI features are where business users will meet AI first - be the person who knows their limits.',
          items: [
            { id: 'r-pbi-copilot', title: 'Copilot in Power BI - overview & limitations', provider: 'Microsoft Learn', url: 'https://learn.microsoft.com/en-us/power-bi/create-reports/copilot-introduction', type: 'docs', hours: 2, cost: 'Free' },
            { id: 'r-tableau-ai', title: 'Tableau AI / Tableau Agent (search "Tableau Agent" in help)', provider: 'Tableau Help', url: 'https://help.tableau.com/', type: 'docs', hours: 2, cost: 'Free', optional: true },
            { id: 't-bi-ai-test', title: 'Run 20 real stakeholder questions through BI Copilot; log right/wrong/why - your first "eval"', provider: 'You', type: 'task', hours: 3 }
          ]
        },
        {
          id: 'p1-semantic', name: 'Semantic layer & analytics engineering',
          why: 'Text-to-SQL and data agents are only as accurate as your metric definitions. This is where analysts uniquely add value.',
          items: [
            { id: 'r-dbt-fund', title: 'dbt Fundamentals', provider: 'dbt Labs', url: 'https://learn.getdbt.com/courses/dbt-fundamentals', type: 'course', hours: 5, cost: 'Free' },
            { id: 'r-duckdb', title: 'DuckDB docs (fast local analytics DB for projects)', provider: 'DuckDB', url: 'https://duckdb.org/docs/', type: 'docs', hours: 3, cost: 'Free' },
            { id: 't-metric-dict', title: 'Write unambiguous definitions for 10 core insurance metrics (loss ratio, frequency, severity, combined ratio, retention...) incl. SQL', provider: 'You', type: 'task', hours: 4 }
          ]
        },
        {
          id: 'p1-automation', name: 'Workflow automation',
          why: 'Process-automation specialists are among the fastest-growing roles (WEF 2027).',
          items: [
            { id: 'r-automate-boring', title: 'Automate the Boring Stuff with Python', provider: 'Al Sweigart', url: 'https://automatetheboringstuff.com/', type: 'book', hours: 20, cost: 'Free' },
            { id: 'r-power-automate', title: 'Power Automate learning paths', provider: 'Microsoft Learn', url: 'https://learn.microsoft.com/en-us/training/powerplatform/power-automate', type: 'course', hours: 4, cost: 'Free', optional: true },
            { id: 't-automate-report', title: 'Automate one recurring report end-to-end (extract -> transform -> AI-written summary -> email)', provider: 'You', type: 'project', hours: 8 }
          ]
        }
      ]
    },

    {
      id: 'p2', title: 'Engineering Foundations', timeframe: 'Months 1-4',
      goal: 'Move from notebook scripts to engineer-grade Python: packages, Git, tests, APIs.',
      skills: [
        {
          id: 'p2-python', name: 'Python beyond pandas',
          why: 'Every AI framework assumes you can read/write modules, classes, type hints and async code.',
          items: [
            { id: 'r-py-tutorial', title: 'The Python Tutorial (chapters 4-9: functions, modules, classes, errors)', provider: 'python.org', url: 'https://docs.python.org/3/tutorial/', type: 'docs', hours: 10, cost: 'Free' },
            { id: 'r-rp-oop', title: 'Object-Oriented Programming in Python', provider: 'Real Python', url: 'https://realpython.com/python3-object-oriented-programming/', type: 'article', hours: 3, cost: 'Free' },
            { id: 'r-mypy-cheat', title: 'Type hints cheat sheet', provider: 'mypy', url: 'https://mypy.readthedocs.io/en/stable/cheat_sheet_py3.html', type: 'docs', hours: 1, cost: 'Free' },
            { id: 'r-uv', title: 'uv - Python project & environment manager', provider: 'Astral', url: 'https://docs.astral.sh/uv/', type: 'docs', hours: 2, cost: 'Free' },
            { id: 'r-pytest', title: 'pytest - getting started', provider: 'pytest', url: 'https://docs.pytest.org/en/stable/getting-started.html', type: 'docs', hours: 2, cost: 'Free' }
          ]
        },
        {
          id: 'p2-git', name: 'Git, GitHub & the command line',
          why: 'Your portfolio, collaboration and every deployment pipeline runs through Git.',
          items: [
            { id: 'r-gh-skills', title: 'GitHub Skills (interactive courses)', provider: 'GitHub', url: 'https://skills.github.com/', type: 'course', hours: 4, cost: 'Free' },
            { id: 'r-pro-git', title: 'Pro Git - chapters 1-3', provider: 'git-scm.com', url: 'https://git-scm.com/book/en/v2', type: 'book', hours: 6, cost: 'Free' },
            { id: 'r-missing-semester', title: 'The Missing Semester of Your CS Education', provider: 'MIT', url: 'https://missing.csail.mit.edu/', type: 'course', hours: 10, cost: 'Free' }
          ]
        },
        {
          id: 'p2-apis', name: 'APIs, JSON & data validation',
          why: 'LLMs are consumed via APIs and their outputs must be validated - Pydantic is the backbone of structured AI output.',
          items: [
            { id: 'r-requests', title: 'Requests quickstart', provider: 'Requests', url: 'https://requests.readthedocs.io/en/latest/user/quickstart/', type: 'docs', hours: 1, cost: 'Free' },
            { id: 'r-pydantic', title: 'Pydantic docs - models & validation', provider: 'Pydantic', url: 'https://docs.pydantic.dev/latest/', type: 'docs', hours: 3, cost: 'Free' },
            { id: 'r-fastapi', title: 'FastAPI tutorial', provider: 'FastAPI', url: 'https://fastapi.tiangolo.com/tutorial/', type: 'docs', hours: 8, cost: 'Free' },
            { id: 'pj-api-pkg', title: 'PROJECT: Python package that pulls a public API (e.g. NOAA weather/catastrophe data), validates with Pydantic, loads DuckDB, has tests & README on GitHub', provider: 'You', type: 'project', hours: 15 }
          ]
        }
      ]
    },

    {
      id: 'p3', title: 'Math & Statistics Refresher', timeframe: 'Months 2-6 (light, parallel)',
      goal: 'Enough intuition to understand embeddings, gradients and model evaluation - not proofs.',
      skills: [
        {
          id: 'p3-linalg', name: 'Linear algebra intuition',
          why: 'Embeddings, similarity search and attention are all vectors & matrix multiplication.',
          items: [
            { id: 'r-3b1b-linalg', title: 'Essence of Linear Algebra', provider: '3Blue1Brown', url: 'https://www.3blue1brown.com/topics/linear-algebra', type: 'video', hours: 4, cost: 'Free' },
            { id: 'r-khan-linalg', title: 'Linear Algebra', provider: 'Khan Academy', url: 'https://www.khanacademy.org/math/linear-algebra', type: 'course', hours: 15, cost: 'Free', optional: true }
          ]
        },
        {
          id: 'p3-calc', name: 'Calculus & gradients',
          why: 'Understand how models learn (gradient descent) and why training behaves as it does.',
          items: [
            { id: 'r-3b1b-calc', title: 'Essence of Calculus', provider: '3Blue1Brown', url: 'https://www.3blue1brown.com/topics/calculus', type: 'video', hours: 4, cost: 'Free' }
          ]
        },
        {
          id: 'p3-stats', name: 'Probability & statistics',
          why: 'Your evaluation edge: confidence intervals, sampling, hypothesis tests for comparing model versions.',
          items: [
            { id: 'r-statquest', title: 'StatQuest (stats & ML playlists)', provider: 'Josh Starmer', url: 'https://www.youtube.com/@statquest', type: 'video', hours: 10, cost: 'Free' },
            { id: 'r-seeing-theory', title: 'Seeing Theory (visual probability)', provider: 'Brown University', url: 'https://seeing-theory.brown.edu/', type: 'course', hours: 3, cost: 'Free' },
            { id: 'r-khan-stats', title: 'Statistics & Probability', provider: 'Khan Academy', url: 'https://www.khanacademy.org/math/statistics-probability', type: 'course', hours: 20, cost: 'Free', optional: true },
            { id: 'r-think-stats', title: 'Think Stats (3rd ed.) - stats with Python', provider: 'Allen Downey', url: 'https://allendowney.github.io/ThinkStats/', type: 'book', hours: 15, cost: 'Free' },
            { id: 'r-math4ml', title: 'Mathematics for ML & Data Science', provider: 'DeepLearning.AI', url: 'https://www.deeplearning.ai/specializations/mathematics-for-machine-learning-and-data-science', type: 'course', hours: 94, cost: 'Free to audit', optional: true }
          ]
        }
      ]
    },

    {
      id: 'p4', title: 'Applied ML for Insurance', timeframe: 'Months 4-8',
      goal: 'Build, explain and validate classical models on insurance-style data - still the backbone of pricing, fraud and claims.',
      skills: [
        {
          id: 'p4-core', name: 'Core supervised ML',
          why: 'AI & ML specialists are a top fastest-growing role; LLM work assumes this vocabulary.',
          items: [
            { id: 'r-google-mlcc', title: 'Machine Learning Crash Course', provider: 'Google', url: 'https://developers.google.com/machine-learning/crash-course', type: 'course', hours: 15, cost: 'Free' },
            { id: 'r-kaggle-learn', title: 'Kaggle Learn: Intro to ML + Intermediate ML', provider: 'Kaggle', url: 'https://www.kaggle.com/learn', type: 'course', hours: 8, cost: 'Free' },
            { id: 'r-ml-spec', title: 'Machine Learning Specialization (Andrew Ng)', provider: 'DeepLearning.AI / Stanford', url: 'https://www.deeplearning.ai/specializations/machine-learning', type: 'course', hours: 95, cost: 'Free to audit', optional: true },
            { id: 'r-islp', title: 'An Introduction to Statistical Learning (Python edition)', provider: 'James, Witten, Hastie, Tibshirani', url: 'https://www.statlearning.com/', type: 'book', hours: 40, cost: 'Free', optional: true },
            { id: 'r-sklearn-guide', title: 'scikit-learn User Guide (reference)', provider: 'scikit-learn', url: 'https://scikit-learn.org/stable/user_guide.html', type: 'docs', hours: 5, cost: 'Free' }
          ]
        },
        {
          id: 'p4-insurance', name: 'Insurance modelling: GLMs, GBMs, forecasting',
          why: 'GLMs are the regulatory standard for pricing; GBMs dominate fraud/claims; forecasting drives reserving & staffing.',
          items: [
            { id: 'r-kaggle-fe', title: 'Kaggle Learn: Feature Engineering', provider: 'Kaggle', url: 'https://www.kaggle.com/learn/feature-engineering', type: 'course', hours: 5, cost: 'Free' },
            { id: 'r-statsmodels-glm', title: 'statsmodels GLM (Poisson/Gamma/Tweedie)', provider: 'statsmodels', url: 'https://www.statsmodels.org/stable/glm.html', type: 'docs', hours: 2, cost: 'Free' },
            { id: 'r-fpp3', title: 'Forecasting: Principles and Practice', provider: 'Hyndman & Athanasopoulos', url: 'https://otexts.com/fpp3/', type: 'book', hours: 20, cost: 'Free' },
            { id: 'pj-severity', title: 'PROJECT: Claims severity model (GLM vs GBM) on Allstate Claims Severity data', provider: 'Kaggle', url: 'https://www.kaggle.com/c/allstate-claims-severity', type: 'project', hours: 15, cost: 'Free' },
            { id: 'pj-frequency', title: 'PROJECT: Claim frequency / safe-driver model on Porto Seguro data', provider: 'Kaggle', url: 'https://www.kaggle.com/c/porto-seguro-safe-driver-prediction', type: 'project', hours: 15, cost: 'Free', optional: true }
          ]
        },
        {
          id: 'p4-xai', name: 'Explainability',
          why: 'Regulators and underwriters require reasons for decisions. Explainability is non-negotiable in insurance.',
          items: [
            { id: 'r-iml-book', title: 'Interpretable Machine Learning', provider: 'Christoph Molnar', url: 'https://christophm.github.io/interpretable-ml-book/', type: 'book', hours: 10, cost: 'Free' },
            { id: 'r-shap', title: 'SHAP documentation & examples', provider: 'SHAP', url: 'https://shap.readthedocs.io/en/latest/', type: 'docs', hours: 3, cost: 'Free' }
          ]
        }
      ]
    },

    {
      id: 'p5', title: 'How LLMs Work', timeframe: 'Months 7-9',
      goal: 'Understand tokens, embeddings, attention, context windows, sampling and cost - enough to debug and choose models.',
      skills: [
        {
          id: 'p5-nn', name: 'Neural network basics',
          why: 'Demystifies model behaviour; you will reason about failures instead of guessing.',
          items: [
            { id: 'r-3b1b-nn', title: 'Neural Networks series (incl. transformers & attention)', provider: '3Blue1Brown', url: 'https://www.3blue1brown.com/topics/neural-networks', type: 'video', hours: 4, cost: 'Free' },
            { id: 'r-zero-to-hero', title: 'Neural Networks: Zero to Hero', provider: 'Andrej Karpathy', url: 'https://karpathy.ai/zero-to-hero.html', type: 'video', hours: 30, cost: 'Free', optional: true }
          ]
        },
        {
          id: 'p5-transformers', name: 'Transformers, tokens & embeddings',
          why: 'Core vocabulary of every AI Engineer interview and design discussion.',
          items: [
            { id: 'r-illustrated-transformer', title: 'The Illustrated Transformer', provider: 'Jay Alammar', url: 'https://jalammar.github.io/illustrated-transformer/', type: 'article', hours: 2, cost: 'Free' },
            { id: 'r-attention-statquest', title: 'Attention in Transformers: Concepts and Code in PyTorch', provider: 'DeepLearning.AI / StatQuest', url: 'https://www.deeplearning.ai/courses/attention-in-transformers-concepts-and-code-in-pytorch', type: 'course', hours: 1.5, cost: 'Free' },
            { id: 'r-hf-llm-course', title: 'Hugging Face LLM Course', provider: 'Hugging Face', url: 'https://huggingface.co/learn/llm-course', type: 'course', hours: 20, cost: 'Free' },
            { id: 'r-genai-llms', title: 'Generative AI with Large Language Models', provider: 'DeepLearning.AI / AWS', url: 'https://www.deeplearning.ai/courses/generative-ai-with-llms', type: 'course', hours: 13, cost: 'Free to audit' },
            { id: 'r-transformers-practice', title: 'Transformers in Practice', provider: 'DeepLearning.AI / AMD', url: 'https://www.deeplearning.ai/courses/transformers-in-practice', type: 'course', hours: 11, cost: 'Free', optional: true }
          ]
        },
        {
          id: 'p5-models', name: 'Model selection, cost & latency',
          why: 'Inference cost fell >280x in two years; picking the right model size is now a core engineering decision.',
          items: [
            { id: 'r-artificial-analysis', title: 'Artificial Analysis - model quality/price/speed comparisons', provider: 'Artificial Analysis', url: 'https://artificialanalysis.ai/', type: 'tool', hours: 1, cost: 'Free' },
            { id: 'r-lmarena', title: 'LMArena leaderboard', provider: 'LMArena', url: 'https://lmarena.ai/', type: 'tool', hours: 0.5, cost: 'Free' },
            { id: 'r-ms-compare-llms', title: 'Lesson 02: Exploring and comparing LLMs', provider: 'Microsoft GenAI for Beginners', url: 'https://github.com/microsoft/generative-ai-for-beginners/tree/main/02-exploring-and-comparing-different-llms', type: 'course', hours: 1, cost: 'Free' }
          ]
        }
      ]
    },

    {
      id: 'p6', title: 'Building LLM Applications', timeframe: 'Months 9-12',
      goal: 'Ship your first LLM apps: prompting, APIs, structured outputs, function calling, local models, simple UIs.',
      skills: [
        {
          id: 'p6-prompting', name: 'Prompt engineering for developers',
          why: 'Prompts are code: versioned, tested, and reviewed.',
          items: [
            { id: 'r-chatgpt-prompt-dev', title: 'ChatGPT Prompt Engineering for Developers', provider: 'DeepLearning.AI / OpenAI', url: 'https://www.deeplearning.ai/courses/chatgpt-prompt-eng', type: 'course', hours: 1.5, cost: 'Free' },
            { id: 'r-anthropic-prompt-tut', title: 'Interactive Prompt Engineering Tutorial', provider: 'Anthropic', url: 'https://github.com/anthropics/prompt-eng-interactive-tutorial', type: 'course', hours: 5, cost: 'Free' },
            { id: 'r-openai-prompt-guide', title: 'Prompt engineering guide', provider: 'OpenAI Docs', url: 'https://platform.openai.com/docs/guides/prompt-engineering', type: 'docs', hours: 1, cost: 'Free' }
          ]
        },
        {
          id: 'p6-apis', name: 'LLM APIs, structured output & function calling',
          why: 'Turning free text into validated JSON and tool calls is the bread-and-butter of enterprise AI.',
          items: [
            { id: 'r-ms-genai-beginners', title: 'Generative AI for Beginners (21 lessons)', provider: 'Microsoft', url: 'https://github.com/microsoft/generative-ai-for-beginners', type: 'course', hours: 40, cost: 'Free' },
            { id: 'r-pydantic-llm', title: 'Pydantic for LLM Workflows', provider: 'DeepLearning.AI', url: 'https://www.deeplearning.ai/courses/pydantic-for-llm-workflows', type: 'course', hours: 2, cost: 'Free' },
            { id: 'r-github-models', title: 'GitHub Models - free playground/API to experiment with many LLMs', provider: 'GitHub', url: 'https://github.com/marketplace/models', type: 'tool', hours: 1, cost: 'Free tier' },
            { id: 'r-ollama', title: 'Ollama - run open models locally (privacy-safe experiments)', provider: 'Ollama', url: 'https://ollama.com/', type: 'tool', hours: 2, cost: 'Free' }
          ]
        },
        {
          id: 'p6-coding-agents', name: 'Directing AI coding agents',
          why: 'Specifying, reviewing and testing agent-written code is becoming the main way software gets built.',
          items: [
            { id: 'r-claude-code', title: 'Claude Code: A Highly Agentic Coding Assistant', provider: 'DeepLearning.AI / Anthropic', url: 'https://www.deeplearning.ai/courses/claude-code-a-highly-agentic-coding-assistant', type: 'course', hours: 2, cost: 'Free' },
            { id: 'r-spec-driven', title: 'Spec-Driven Development with Coding Agents', provider: 'DeepLearning.AI / JetBrains', url: 'https://www.deeplearning.ai/courses/spec-driven-development-with-coding-agents', type: 'course', hours: 1.5, cost: 'Free' },
            { id: 'r-agents-md', title: 'AGENTS.md - open format for briefing coding agents on a repo (build, test, conventions)', provider: 'Agentic AI Foundation', url: 'https://agents.md/', type: 'docs', hours: 0.5, cost: 'Free' },
            { id: 'r-agent-skills', title: 'Agent Skills - open format for packaging reusable agent know-how (SKILL.md)', provider: 'agentskills.io', url: 'https://agentskills.io/', type: 'docs', hours: 1, cost: 'Free' },
            { id: 'r-ai-code-review', title: 'AI Code Review', provider: 'DeepLearning.AI / Qodo', url: 'https://www.deeplearning.ai/courses/ai-code-review', type: 'course', hours: 1, cost: 'Free' },
            { id: 'r-ai-coding-local', title: 'AI Coding Workflows: From Cloud to Local (privacy-friendly local models)', provider: 'DeepLearning.AI / JetBrains', url: 'https://www.deeplearning.ai/courses/ai-coding-workflows-from-cloud-to-local', type: 'course', hours: 1.5, cost: 'Free', optional: true }
          ]
        },
        {
          id: 'p6-prototype', name: 'Prototyping & shipping',
          why: 'A working demo beats a slide deck - for stakeholders and for hiring managers.',
          items: [
            { id: 'r-streamlit-genai', title: 'Fast Prototyping of GenAI Apps with Streamlit', provider: 'DeepLearning.AI / Snowflake', url: 'https://www.deeplearning.ai/courses/fast-prototyping-of-genai-apps-with-streamlit', type: 'course', hours: 9, cost: 'Free' },
            { id: 'r-streamlit-docs', title: 'Streamlit docs', provider: 'Streamlit', url: 'https://docs.streamlit.io/', type: 'docs', hours: 2, cost: 'Free' },
            { id: 'pj-text2sql', title: 'PROJECT: Text-to-SQL analyst assistant over a synthetic insurance DB (DuckDB) using your metric dictionary; read-only guardrails, query validation, shows SQL + chart', provider: 'You', type: 'project', hours: 20 },
            { id: 'pj-claims-extract', title: 'PROJECT: Claims-notes summariser & structured field extractor (Pydantic schema) on synthetic notes', provider: 'You', type: 'project', hours: 10 }
          ]
        }
      ]
    },

    {
      id: 'p7', title: 'RAG & Context Engineering', timeframe: 'Months 11-15',
      goal: 'Ground LLMs in enterprise documents and data with measurable retrieval quality and citations.',
      skills: [
        {
          id: 'p7-rag', name: 'Retrieval-Augmented Generation',
          why: 'Most enterprise GenAI = RAG over internal documents (policies, guidelines, claims manuals).',
          items: [
            { id: 'r-dlai-rag', title: 'Retrieval Augmented Generation (RAG)', provider: 'DeepLearning.AI', url: 'https://www.deeplearning.ai/courses/retrieval-augmented-generation', type: 'course', hours: 26, cost: 'Free' },
            { id: 'r-adv-retrieval', title: 'Advanced Retrieval for AI with Chroma', provider: 'DeepLearning.AI / Chroma', url: 'https://www.deeplearning.ai/courses/advanced-retrieval-for-ai', type: 'course', hours: 1, cost: 'Free' },
            { id: 'r-pinecone-learn', title: 'Pinecone Learn (vector search, chunking, hybrid search)', provider: 'Pinecone', url: 'https://www.pinecone.io/learn/', type: 'article', hours: 5, cost: 'Free' }
          ]
        },
        {
          id: 'p7-context', name: 'Context engineering',
          why: 'Giving models the right information, in the right format, at the right time is the core skill behind reliable agents.',
          items: [
            { id: 'r-context-eng', title: 'Context Engineering', provider: 'DeepLearning.AI / Chroma', url: 'https://www.deeplearning.ai/courses/context-engineering', type: 'course', hours: 20, cost: 'Free' },
            { id: 'r-hf-context', title: 'Context Course (context engineering for code agents)', provider: 'Hugging Face', url: 'https://huggingface.co/learn/context-course', type: 'course', hours: 8, cost: 'Free', optional: true }
          ]
        },
        {
          id: 'p7-docai', name: 'Document AI (policies, ACORD forms, claims docs)',
          why: 'Insurance runs on documents - extraction from PDFs, scans and forms is a high-value use case.',
          items: [
            { id: 'r-doc-ai', title: 'Document AI: From OCR to Agentic Doc Extraction', provider: 'DeepLearning.AI / LandingAI', url: 'https://www.deeplearning.ai/courses/document-ai-from-ocr-to-agentic-doc-extraction', type: 'course', hours: 3, cost: 'Free' },
            { id: 'r-event-doc-wf', title: 'Event-Driven Agentic Document Workflows', provider: 'DeepLearning.AI / LlamaIndex', url: 'https://www.deeplearning.ai/courses/event-driven-agentic-document-workflows', type: 'course', hours: 1.5, cost: 'Free' }
          ]
        },
        {
          id: 'p7-frameworks', name: 'Frameworks (reference)',
          why: 'Learn the patterns first, frameworks second - they change fast.',
          items: [
            { id: 'r-llamaindex', title: 'LlamaIndex docs', provider: 'LlamaIndex', url: 'https://docs.llamaindex.ai/', type: 'docs', hours: 3, cost: 'Free' },
            { id: 'r-langchain', title: 'LangChain / LangGraph docs', provider: 'LangChain', url: 'https://docs.langchain.com/', type: 'docs', hours: 3, cost: 'Free' },
            { id: 'pj-policy-rag', title: 'PROJECT: Policy-wording Q&A with citations over public sample homeowners/auto policy PDFs; build a 50-question test set & report retrieval hit-rate and answer accuracy', provider: 'You', type: 'project', hours: 25 }
          ]
        }
      ]
    },

    {
      id: 'p8', title: 'Agents, Tool Use & MCP', timeframe: 'Months 14-19',
      goal: 'Build agents that plan, call tools, use your data safely and keep a human in the loop.',
      skills: [
        {
          id: 'p8-design', name: 'Agent design patterns',
          why: 'Agentic workflows are the fastest-moving area; employers expect ~38% of roles to involve more autonomous AI by 2032.',
          items: [
            { id: 'r-building-effective-agents', title: 'Building Effective Agents', provider: 'Anthropic Engineering', url: 'https://www.anthropic.com/engineering/building-effective-agents', type: 'article', hours: 1, cost: 'Free' },
            { id: 'r-agentic-ai-ng', title: 'Agentic AI (Andrew Ng)', provider: 'DeepLearning.AI', url: 'https://www.deeplearning.ai/courses/agentic-ai', type: 'course', hours: 10, cost: 'Free' },
            { id: 'r-ms-agents-beginners', title: 'AI Agents for Beginners (18 lessons)', provider: 'Microsoft', url: 'https://github.com/microsoft/ai-agents-for-beginners', type: 'course', hours: 30, cost: 'Free' },
            { id: 'r-hf-agents', title: 'Agents Course', provider: 'Hugging Face', url: 'https://huggingface.co/learn/agents-course', type: 'course', hours: 30, cost: 'Free', optional: true }
          ]
        },
        {
          id: 'p8-mcp', name: 'Agent protocols: MCP & A2A',
          why: 'MCP connects agents to tools and data; A2A (v1.0) connects agents to other agents. Both are open standards under the Linux Foundation - a natural fit for someone who owns data systems.',
          items: [
            { id: 'r-mcp-docs', title: 'MCP official docs & spec', provider: 'modelcontextprotocol.io', url: 'https://modelcontextprotocol.io/', type: 'docs', hours: 3, cost: 'Free' },
            { id: 'r-mcp-dlai', title: 'MCP: Build Rich-Context AI Apps with Anthropic', provider: 'DeepLearning.AI / Anthropic', url: 'https://www.deeplearning.ai/courses/mcp-build-rich-context-ai-apps-with-anthropic', type: 'course', hours: 2, cost: 'Free' },
            { id: 'r-mcp-beginners', title: 'MCP for Beginners', provider: 'Microsoft', url: 'https://github.com/microsoft/mcp-for-beginners', type: 'course', hours: 15, cost: 'Free' },
            { id: 'r-a2a-dlai', title: 'A2A: The Agent2Agent Protocol', provider: 'DeepLearning.AI / Google', url: 'https://learn.deeplearning.ai/courses/a2a-the-agent2agent-protocol/information', type: 'course', hours: 1.5, cost: 'Free' },
            { id: 'r-a2a-docs', title: 'A2A v1.0 docs - "A2A and MCP" + Python tutorial', provider: 'a2a-protocol.org', url: 'https://a2a-protocol.org/latest/', type: 'docs', hours: 3, cost: 'Free' }
          ]
        },
        {
          id: 'p8-orchestration', name: 'Orchestration, memory & data agents',
          why: 'Stateful, multi-step agents and data-science agents are where analyst skills translate directly.',
          items: [
            { id: 'r-langgraph-intro', title: 'Introduction to LangGraph', provider: 'LangChain Academy', url: 'https://academy.langchain.com/courses/intro-to-langgraph', type: 'course', hours: 6, cost: 'Free' },
            { id: 'r-agent-memory', title: 'Long-Term Agentic Memory with LangGraph', provider: 'DeepLearning.AI / LangChain', url: 'https://www.deeplearning.ai/courses/long-term-agentic-memory-with-langgraph', type: 'course', hours: 1.5, cost: 'Free' },
            { id: 'r-agent-harness', title: 'Agent Harness Engineering', provider: 'DeepLearning.AI', url: 'https://www.deeplearning.ai/courses/agent-harness-engineering', type: 'course', hours: 1, cost: 'Free' },
            { id: 'r-tabular-fm', title: 'Tabular Foundation Models for Data Science Agents', provider: 'DeepLearning.AI / Prior Labs', url: 'https://www.deeplearning.ai/courses/tabular-foundation-models-for-data-science-agents', type: 'course', hours: 1.5, cost: 'Free' },
            { id: 'r-ms-agent-framework', title: 'Microsoft Agent Framework (successor to Semantic Kernel + AutoGen; agents, harness, graph workflows)', provider: 'Microsoft Learn', url: 'https://learn.microsoft.com/en-us/agent-framework/overview/agent-framework-overview', type: 'docs', hours: 4, cost: 'Free' },
            { id: 'r-computer-use', title: 'Building toward Computer Use with Anthropic', provider: 'DeepLearning.AI / Anthropic', url: 'https://www.deeplearning.ai/courses/building-toward-computer-use-with-anthropic', type: 'course', hours: 2, cost: 'Free', optional: true },
            { id: 'pj-mcp-server', title: 'PROJECT: Read-only MCP server exposing a synthetic claims warehouse + your metric dictionary to Copilot/Claude', provider: 'You', type: 'project', hours: 15 },
            { id: 'pj-fnol-agent', title: 'PROJECT: FNOL claims-triage agent - reads first-notice-of-loss email, extracts fields, checks policy via tool, flags fraud indicators, requires human approval', provider: 'You', type: 'project', hours: 30 }
          ]
        }
      ]
    },

    {
      id: 'p9', title: 'Evaluation, LLMOps & Production', timeframe: 'Months 18-24',
      goal: 'Make AI systems measurable, observable, secure and deployable. Your signature skill as an ex-analyst.',
      skills: [
        {
          id: 'p9-evals', name: 'Evaluation (your edge)',
          why: '"Verifying and governing AI outputs" is a named emerging task (WEF 2027). Evals = experiment design + error analysis.',
          items: [
            { id: 'r-hamel-evals', title: 'Your AI Product Needs Evals', provider: 'Hamel Husain', url: 'https://hamel.dev/blog/posts/evals/', type: 'article', hours: 1, cost: 'Free' },
            { id: 'r-applied-llms', title: 'What We Learned from a Year of Building with LLMs', provider: 'applied-llms.org', url: 'https://applied-llms.org/', type: 'article', hours: 2, cost: 'Free' },
            { id: 'r-arize-evals', title: 'Evaluating and Improving Agentic Applications', provider: 'DeepLearning.AI / Arize', url: 'https://www.deeplearning.ai/courses/evaluating-and-improving-agentic-applications', type: 'course', hours: 15, cost: 'Free' },
            { id: 'r-evaluating-agents', title: 'Evaluating AI Agents (shorter primer)', provider: 'DeepLearning.AI / Arize', url: 'https://www.deeplearning.ai/courses/evaluating-ai-agents', type: 'course', hours: 2.5, cost: 'Free', optional: true },
            { id: 'r-loop-eng', title: 'Loop Engineering with LangChain Deep Agents', provider: 'DeepLearning.AI / LangChain', url: 'https://www.deeplearning.ai/courses/loop-engineering-with-langchain-deep-agents', type: 'course', hours: 1.5, cost: 'Free', optional: true }
          ]
        },
        {
          id: 'p9-ops', name: 'LLMOps / MLOps',
          why: 'Moving from demo to production is where most AI projects fail - and where engineers are paid.',
          items: [
            { id: 'r-made-with-ml', title: 'Made With ML (MLOps)', provider: 'Goku Mohandas', url: 'https://madewithml.com/', type: 'course', hours: 30, cost: 'Free' },
            { id: 'r-docker', title: 'Docker - Get Started', provider: 'Docker Docs', url: 'https://docs.docker.com/get-started/', type: 'docs', hours: 4, cost: 'Free' },
            { id: 'r-gh-actions', title: 'GitHub Actions (CI for tests & evals)', provider: 'GitHub Docs', url: 'https://docs.github.com/en/actions', type: 'docs', hours: 2, cost: 'Free' },
            { id: 'r-langfuse', title: 'Langfuse - open-source LLM tracing & evals', provider: 'Langfuse', url: 'https://langfuse.com/docs', type: 'docs', hours: 3, cost: 'Free' },
            { id: 'r-mlflow', title: 'MLflow (experiment tracking, GenAI evaluation)', provider: 'MLflow', url: 'https://mlflow.org/docs/latest/', type: 'docs', hours: 3, cost: 'Free' },
            { id: 'r-airflow-genai', title: 'Orchestrating Workflows for GenAI Applications', provider: 'DeepLearning.AI / Astronomer', url: 'https://www.deeplearning.ai/courses/orchestrating-workflows-for-genai-applications', type: 'course', hours: 2, cost: 'Free' },
            { id: 'r-dspy', title: 'DSPy: Build and Optimize Agentic Apps', provider: 'DeepLearning.AI / Databricks', url: 'https://www.deeplearning.ai/courses/dspy-build-optimize-agentic-apps', type: 'course', hours: 1, cost: 'Free', optional: true }
          ]
        },
        {
          id: 'p9-security', name: 'AI security',
          why: 'Prompt injection and data leakage are the top risks when agents touch customer data.',
          items: [
            { id: 'r-owasp-llm', title: 'OWASP Top 10 for LLM Applications', provider: 'OWASP', url: 'https://genai.owasp.org/llm-top-10/', type: 'docs', hours: 2, cost: 'Free' },
            { id: 'r-willison-pi', title: 'Prompt injection articles', provider: 'Simon Willison', url: 'https://simonwillison.net/tags/prompt-injection/', type: 'article', hours: 2, cost: 'Free' },
            { id: 'r-owasp-agentic', title: 'OWASP Top 10 for Agentic Applications (2026)', provider: 'OWASP GenAI Security Project', url: 'https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/', type: 'docs', hours: 2, cost: 'Free' },
            { id: 'r-guardrails', title: 'Safe and Reliable AI via Guardrails', provider: 'DeepLearning.AI / GuardrailsAI', url: 'https://www.deeplearning.ai/courses/safe-and-reliable-ai-via-guardrails', type: 'course', hours: 1.5, cost: 'Free' },
            { id: 'pj-eval-harness', title: 'PROJECT: Add eval suite + tracing + CI to your RAG/agent project; publish quality trends in a Power BI dashboard', provider: 'You', type: 'project', hours: 20 }
          ]
        }
      ]
    },

    {
      id: 'p10', title: 'Cloud & Enterprise Data Platforms', timeframe: 'Months 20-26',
      goal: 'Deploy on the platform your employer actually uses. Pick ONE cloud first.',
      skills: [
        {
          id: 'p10-cloud', name: 'Cloud AI platform (choose one)',
          why: 'Enterprises build on managed platforms; platform fluency turns prototypes into approved projects.',
          items: [
            { id: 'r-ai900', title: 'Azure AI Fundamentals learning path', provider: 'Microsoft Learn', url: 'https://learn.microsoft.com/en-us/credentials/certifications/azure-ai-fundamentals/', type: 'course', hours: 10, cost: 'Free' },
            { id: 'r-ai-engineer', title: 'Azure AI Engineer learning path (check current cert name/version)', provider: 'Microsoft Learn', url: 'https://learn.microsoft.com/en-us/credentials/certifications/azure-ai-engineer/', type: 'course', hours: 40, cost: 'Free' },
            { id: 'r-aws-skillbuilder', title: 'AWS Skill Builder - GenAI / Bedrock paths (if AWS shop)', provider: 'AWS', url: 'https://skillbuilder.aws/', type: 'course', hours: 20, cost: 'Free tier', optional: true },
            { id: 'r-gcp-skills', title: 'Google Cloud Skills Boost - GenAI paths (if GCP shop)', provider: 'Google Cloud', url: 'https://www.cloudskillsboost.google/', type: 'course', hours: 20, cost: 'Free tier', optional: true }
          ]
        },
        {
          id: 'p10-data', name: 'Data platforms with built-in AI',
          why: 'Fabric, Databricks and Snowflake now ship data agents - analysts who can configure them are in demand.',
          items: [
            { id: 'r-fabric', title: 'Microsoft Fabric learning paths (natural next step from Power BI)', provider: 'Microsoft Learn', url: 'https://learn.microsoft.com/en-us/training/browse/?products=fabric', type: 'course', hours: 15, cost: 'Free' },
            { id: 'r-databricks', title: 'Databricks learning (Free Edition + self-paced courses)', provider: 'Databricks', url: 'https://www.databricks.com/learn', type: 'course', hours: 10, cost: 'Free tier', optional: true },
            { id: 'r-snowflake-qs', title: 'Snowflake Quickstarts (Cortex AI)', provider: 'Snowflake', url: 'https://quickstarts.snowflake.com/', type: 'docs', hours: 5, cost: 'Free tier', optional: true },
            { id: 'r-dlai-data-eng', title: 'Data Engineering Professional Certificate', provider: 'DeepLearning.AI / AWS', url: 'https://www.deeplearning.ai/specializations/data-engineering', type: 'course', hours: 105, cost: 'Free to audit', optional: true }
          ]
        }
      ]
    },

    {
      id: 'p11', title: 'Responsible AI & Insurance Regulation', timeframe: 'Continuous (start ~Month 6)',
      goal: 'Be the person who can ship AI that passes model-risk, compliance and regulator review.',
      skills: [
        {
          id: 'p11-frameworks', name: 'Risk frameworks',
          why: 'Responsible AI is lagging capability (AI Index 2026) - people who can bridge the gap are scarce.',
          items: [
            { id: 'r-nist-rmf', title: 'NIST AI Risk Management Framework 1.0 (+ GenAI profile); skim the Dec 2026 draft 2.0 for what is changing', provider: 'NIST', url: 'https://www.nist.gov/itl/ai-risk-management-framework', type: 'docs', hours: 4, cost: 'Free' },
            { id: 'r-eu-ai-act', title: 'EU AI Act Explorer (life/health insurance pricing = high-risk)', provider: 'artificialintelligenceact.eu', url: 'https://artificialintelligenceact.eu/', type: 'docs', hours: 3, cost: 'Free' },
            { id: 'r-ms-rai', title: 'Responsible AI principles & tools', provider: 'Microsoft', url: 'https://www.microsoft.com/en-us/ai/responsible-ai', type: 'article', hours: 2, cost: 'Free' }
          ]
        },
        {
          id: 'p11-insurance', name: 'Insurance AI regulation',
          why: 'US state regulators require governance, testing and documentation for AI used in insurance decisions.',
          items: [
            { id: 'r-naic-ai', title: 'NAIC - Artificial Intelligence topic & Model Bulletin on Use of AI Systems by Insurers', provider: 'NAIC', url: 'https://content.naic.org/insurance-topics/artificial-intelligence', type: 'docs', hours: 3, cost: 'Free' },
            { id: 'r-colorado-169', title: 'Colorado SB21-169 - governance & testing rules for insurers (search DOI site if link moves)', provider: 'Colorado Division of Insurance', url: 'https://doi.colorado.gov/for-consumers/sb21-169-protecting-consumers-from-unfair-discrimination-in-insurance-practices', type: 'docs', hours: 3, cost: 'Free' },
            { id: 'r-nydfs-cl7', title: 'NYDFS Circular Letter No. 7 (2024) - AI & external data in underwriting/pricing: 3-step fairness test, named metrics (AIR, SMD, odds ratios), inventory & vendor duties', provider: 'NY Department of Financial Services', url: 'https://www.dfs.ny.gov/industry-guidance/circular-letters/cl2024-07', type: 'docs', hours: 2, cost: 'Free' },
            { id: 't-company-policy', title: 'Read your company\'s AI acceptable-use & model-risk policies; identify the approval path for a new AI use case', provider: 'You', type: 'task', hours: 2 }
          ]
        },
        {
          id: 'p11-fairness', name: 'Fairness testing & documentation',
          why: 'Proxy discrimination testing is explicitly required in several states.',
          items: [
            { id: 'r-fairlearn', title: 'Fairlearn user guide', provider: 'Fairlearn', url: 'https://fairlearn.org/', type: 'docs', hours: 5, cost: 'Free' },
            { id: 'pj-bias-audit', title: 'PROJECT: Bias audit + model card for your claims model (Phase 4) using Fairlearn', provider: 'You', type: 'project', hours: 10 }
          ]
        }
      ]
    },

    {
      id: 'p12', title: 'Specialise & Lead', timeframe: 'Years 3-5',
      goal: 'Go deeper where the market and your interests point; start leading AI initiatives.',
      skills: [
        {
          id: 'p12-finetune', name: 'Fine-tuning & post-training',
          why: 'Useful when prompting + RAG plateau, or for small private models on sensitive data.',
          items: [
            { id: 'r-smol-course', title: 'a smol course (post-training small models)', provider: 'Hugging Face', url: 'https://huggingface.co/learn/smol-course', type: 'course', hours: 15, cost: 'Free' },
            { id: 'r-ft-rl', title: 'Fine-tuning & RL for LLMs: Intro to Post-training', provider: 'DeepLearning.AI / AMD', url: 'https://www.deeplearning.ai/courses/fine-tuning-and-reinforcement-learning-for-llms-intro-to-post-training', type: 'course', hours: 13, cost: 'Free' },
            { id: 'r-post-training', title: 'Post-training of LLMs (SFT, DPO, online RL)', provider: 'DeepLearning.AI / Nexusflow / UW', url: 'https://www.deeplearning.ai/courses/post-training-of-llms', type: 'course', hours: 1.5, cost: 'Free', optional: true },
            { id: 'r-unsloth', title: 'Unsloth docs (efficient fine-tuning)', provider: 'Unsloth', url: 'https://docs.unsloth.ai/', type: 'docs', hours: 3, cost: 'Free', optional: true }
          ]
        },
        {
          id: 'p12-dl', name: 'Deep learning & knowledge graphs',
          why: 'Depth for harder problems (images of vehicle damage, complex entity relationships in fraud rings).',
          items: [
            { id: 'r-fastai', title: 'Practical Deep Learning for Coders', provider: 'fast.ai', url: 'https://course.fast.ai/', type: 'course', hours: 30, cost: 'Free' },
            { id: 'r-kg-agentic', title: 'Agentic Knowledge Graph Construction', provider: 'DeepLearning.AI / Neo4j', url: 'https://www.deeplearning.ai/courses/agentic-knowledge-graph-construction', type: 'course', hours: 3, cost: 'Free', optional: true }
          ]
        },
        {
          id: 'p12-lead', name: 'AI system design & leadership',
          why: '"Orchestrating human-AI teams" is a named emerging task (WEF 2027).',
          items: [
            { id: 'r-huyen-blog', title: 'Chip Huyen\'s blog (AI engineering & system design)', provider: 'Chip Huyen', url: 'https://huyenchip.com/blog/', type: 'article', hours: 5, cost: 'Free' },
            { id: 'r-fsdl-llm', title: 'LLM Bootcamp', provider: 'Full Stack Deep Learning', url: 'https://fullstackdeeplearning.com/llm-bootcamp/', type: 'video', hours: 10, cost: 'Free' },
            { id: 'r-ai-teamwork', title: 'Adapting Teamwork for AI-Assisted Software Development', provider: 'DeepLearning.AI / Microsoft', url: 'https://www.deeplearning.ai/courses/adapting-teamwork-for-ai-assisted-software-development', type: 'course', hours: 1.5, cost: 'Free' },
            { id: 't-usecase-roi', title: 'Lead an AI use-case assessment at work: problem, data, risk, eval plan, expected value, go/no-go', provider: 'You', type: 'task', hours: 10 }
          ]
        }
      ]
    },

    {
      id: 'p13', title: 'Career, Portfolio & Community', timeframe: 'Continuous',
      goal: 'Make your learning visible, get internal opportunities, and stay connected.',
      skills: [
        {
          id: 'p13-portfolio', name: 'Portfolio & personal brand',
          why: 'Employers increasingly assess skills over degrees (degree relevance fell to 23% - WEF 2027). Show, don\'t tell.',
          items: [
            { id: 't-gh-profile', title: 'GitHub profile README + pin your 3 best projects', provider: 'You', type: 'task', hours: 2 },
            { id: 't-write-posts', title: 'Publish one write-up (LinkedIn/blog) per finished project: problem, approach, eval results, lessons', provider: 'You', type: 'task', hours: 6 },
            { id: 'r-ml-interviews', title: 'Machine Learning Interviews Book', provider: 'Chip Huyen', url: 'https://huyenchip.com/ml-interviews-book/', type: 'book', hours: 10, cost: 'Free', optional: true }
          ]
        },
        {
          id: 'p13-fde', name: 'Forward-deployed skills (FDE / Agent Engineer)',
          why: 'FDEs scope with users, agree evals as acceptance criteria, then ship on the customer\'s stack. Expect real engineering bar, 25-50% onsite, SWE-level pay.',
          items: [
            { id: 'r-pe-fde', title: 'What are Forward Deployed Engineers, and why are they so in demand?', provider: 'The Pragmatic Engineer', url: 'https://newsletter.pragmaticengineer.com/p/forward-deployed-engineers', type: 'article', hours: 1, cost: 'Free' },
            { id: 'r-ramp-fde', title: 'How Ramp hires and runs Forward Deployed Engineering ("Always be scoping")', provider: 'Ramp Engineering', url: 'https://engineering.ramp.com/post/forward-deployed-engineering', type: 'article', hours: 0.5, cost: 'Free' },
            { id: 'r-sierra-agent-eng', title: 'Meet the AI Agent Engineer', provider: 'Sierra', url: 'https://sierra.ai/blog/meet-the-ai-agent-engineer', type: 'article', hours: 0.5, cost: 'Free' },
            { id: 'r-palantir-delta', title: 'Dev versus Delta: demystifying engineering roles (the original FDE model)', provider: 'Palantir Blog', url: 'https://blog.palantir.com/dev-versus-delta-demystifying-engineering-roles-at-palantir-ad44c2a6e87', type: 'article', hours: 0.5, cost: 'Free', optional: true },
            { id: 't-fde-scoping', title: 'Run a scoping session with one business team: sit with users, map the process, pick the highest-value slice, write a 1-page scope with success criteria as evals', provider: 'You', type: 'task', hours: 4 },
            { id: 't-fde-demo', title: 'Give a 10-minute live demo + Q&A of a project to non-technical stakeholders; record it and review what landed', provider: 'You', type: 'task', hours: 2 },
            { id: 't-fde-postings', title: 'Read 10 FDE / Agent Engineer postings (prefer AI vendors selling to insurers); log skill gaps as Job market trend notes', provider: 'You', type: 'task', hours: 2 },
            { id: 'pj-fde-engagement', title: 'PROJECT: Simulated FDE engagement - take your Text-to-SQL or FNOL project through scope -> validation (evals agreed with a "customer") -> delivery -> readout of eval results vs objectives', provider: 'You', type: 'project', hours: 12 }
          ]
        },
        {
          id: 'p13-internal', name: 'Internal mobility',
          why: '50% of employers plan to move staff from declining to growing roles internally - be first in line.',
          items: [
            { id: 't-find-coe', title: 'Find your company\'s AI / data-science CoE; ask to join a pilot or working group', provider: 'You', type: 'task', hours: 2 },
            { id: 't-lunch-learn', title: 'Run a lunch-and-learn demoing one of your projects to your team', provider: 'You', type: 'task', hours: 4 }
          ]
        },
        {
          id: 'p13-community', name: 'Community',
          why: 'Peers surface new tools and jobs faster than any course.',
          items: [
            { id: 'r-mlops-community', title: 'MLOps Community', provider: 'mlops.community', url: 'https://mlops.community/', type: 'tool', hours: 1, cost: 'Free' },
            { id: 'r-hf-forum', title: 'Hugging Face forums', provider: 'Hugging Face', url: 'https://discuss.huggingface.co/', type: 'tool', hours: 1, cost: 'Free' },
            { id: 'r-kaggle-comp', title: 'Join one Kaggle competition per year (tabular or NLP)', provider: 'Kaggle', url: 'https://www.kaggle.com/competitions', type: 'project', hours: 15, cost: 'Free', optional: true }
          ]
        }
      ]
    },

    {
      id: 'p14', title: 'AI Governance & Assurance', timeframe: 'Light now, deep only if you pivot', track: 'Pivot track',
      goal: 'Keep a credible door open to AI Governance, Model Risk or AI Assurance roles. Your evals, fairness testing and insurance knowledge transfer directly.',
      skills: [
        {
          id: 'p14-foundations', name: 'Governance foundations & certification',
          why: 'A shared vocabulary (AI lifecycle, risk tiers, controls, accountability) is the first thing governance hiring managers screen for.',
          items: [
            { id: 'r-aigp-bok', title: 'IAPP AIGP - Body of Knowledge & exam blueprint (use it as a syllabus even if you never sit the exam)', provider: 'IAPP', url: 'https://iapp.org/certify/aigp/', type: 'docs', hours: 2, cost: 'Free' },
            { id: 'r-nist-playbook', title: 'NIST AI RMF Playbook - suggested actions for Govern / Map / Measure / Manage', provider: 'NIST', url: 'https://airc.nist.gov/airmf-resources/playbook/', type: 'docs', hours: 4, cost: 'Free' },
            { id: 'r-iso-42001', title: 'ISO/IEC 42001 - AI management system standard (read the overview; the full text is paid)', provider: 'ISO', url: 'https://www.iso.org/standard/42001', type: 'docs', hours: 1 },
            { id: 'r-aigp-cert', title: 'AIGP certification - only if you decide to pivot', provider: 'IAPP', url: 'https://iapp.org/certify/aigp/', type: 'course', hours: 40, cost: 'Paid', optional: true }
          ]
        },
        {
          id: 'p14-regs', name: 'Regulatory landscape (moving target)',
          why: 'Dates and obligations shift every few months - track primary sources, not summaries.',
          items: [
            { id: 'r-eu-ai-timeline', title: 'EU AI Act implementation timeline (Annex III high-risk, incl. life/health pricing, from 2 Dec 2027)', provider: 'Future of Life Institute', url: 'https://artificialintelligenceact.eu/implementation-timeline/', type: 'docs', hours: 1, cost: 'Free' },
            { id: 'r-colorado-ai-act', title: 'Colorado AI Act (SB24-205) - deployer duties & impact assessments; insurers under SB21-169 rules are deemed compliant', provider: 'Colorado General Assembly', url: 'https://leg.colorado.gov/bills/sb24-205', type: 'docs', hours: 1.5, cost: 'Free', note: 'The effective date has been amended since passage - confirm the current date before citing it.' },
            { id: 'r-naic-bdai-wg', title: 'NAIC Big Data & AI (H) Working Group - AI Systems Evaluation Tool & AI Risk Evaluation Supplement', provider: 'NAIC', url: 'https://content.naic.org/committees/h/big-data-artificial-intelligence-wg', type: 'docs', hours: 2, cost: 'Free' },
            { id: 'r-naic-third-party', title: 'NAIC Third-Party Data and Models (H) Working Group - vendor model oversight framework', provider: 'NAIC', url: 'https://content.naic.org/committees/h/third-party-data-models-wg', type: 'docs', hours: 1, cost: 'Free', optional: true },
            { id: 'r-mit-gov-map', title: 'MIT AI Governance map - global laws & frameworks mapped to the risks they cover', provider: 'MIT AI Risk Initiative', url: 'https://airisk.mit.edu/ai-governance', type: 'tool', hours: 1, cost: 'Free', optional: true }
          ]
        },
        {
          id: 'p14-mrm', name: 'Model risk management & AI assurance',
          why: 'Insurers increasingly route AI through model-risk functions: inventories, independent validation, effective challenge, ongoing monitoring.',
          items: [
            { id: 'r-sr-11-7', title: 'SR 11-7: Supervisory Guidance on Model Risk Management (banking origin; the de-facto MRM template)', provider: 'Federal Reserve', url: 'https://www.federalreserve.gov/supervisionreg/srletters/sr1107.htm', type: 'docs', hours: 3, cost: 'Free' },
            { id: 'r-mit-risk-repo', title: 'MIT AI Risk Repository & Risk Navigator (risks, incidents, mitigations database)', provider: 'MIT AI Risk Initiative', url: 'https://airisk.mit.edu/', type: 'tool', hours: 2, cost: 'Free' },
            { id: 'r-soa-mit-actuarial', title: 'AI Risks in the Actuarial Profession - insights from senior leaders (Oct 2026)', provider: 'MIT FutureTech / SOA Research Institute', url: 'https://airisk.mit.edu/blog/ai-risks-in-the-actuarial-profession-insights-from-senior-leaders', type: 'article', hours: 1, cost: 'Free' },
            { id: 'r-ai-incident-db', title: 'AI Incident Database - learn failure modes from real incidents', provider: 'Responsible AI Collaborative', url: 'https://incidentdatabase.ai/', type: 'tool', hours: 1, cost: 'Free', optional: true }
          ]
        },
        {
          id: 'p14-agents', name: 'Governing agentic AI',
          why: 'Agents act, not just answer - identity, permissions, approvals and audit trails are the new governance frontier.',
          items: [
            { id: 'r-aaif-wgs', title: 'Agentic AI Foundation working groups (Governance & Regulatory Alignment, Identity & Trust, Observability & Traceability)', provider: 'Agentic AI Foundation', url: 'https://aaif.io/', type: 'article', hours: 1, cost: 'Free' },
            { id: 't-agent-controls', title: 'Write a control checklist for one agent you built: identity & permissions, tool allow-list, human-approval points, trace retention, kill switch, incident path', provider: 'You', type: 'task', hours: 3 }
          ]
        },
        {
          id: 'p14-portfolio', name: 'Governance portfolio',
          why: 'Artifacts prove you can do the work - same principle as the engineering projects.',
          items: [
            { id: 'pj-ai-inventory', title: 'PROJECT: AI use-case inventory & risk-tiering template for a fictional insurer (fields mirror NYDFS CL7 s.29 / NAIC bulletin), with a Power BI view', provider: 'You', type: 'project', hours: 10 },
            { id: 'pj-reg-crosswalk', title: 'PROJECT: One-page crosswalk - NAIC Model Bulletin -> NIST AI RMF functions -> ISO 42001 clauses', provider: 'You', type: 'project', hours: 8 },
            { id: 'pj-impact-assessment', title: 'PROJECT: AI impact assessment + model card for your FNOL agent (Phase 8), incl. a fairness test plan using NYDFS CL7 metrics (AIR, SMD)', provider: 'You', type: 'project', hours: 8 },
            { id: 't-gov-chats', title: 'Have 3 informational chats with people in model risk, compliance or AI governance at your company', provider: 'You', type: 'task', hours: 3 }
          ]
        }
      ]
    },

    {
      id: 'inbox', title: 'Inbox - things I found', timeframe: 'Anytime',
      goal: 'Capture new courses, tools and ideas from your trend reviews. Triage into phases (or skip) during quarterly reviews.',
      skills: [
        { id: 'inbox-main', name: 'Inbox', why: 'Use "+ Add" here or "Send to Inbox" from a trend note.', items: [] }
      ]
    }
  ],

  trendSources: [
    { id: 'src-batch', name: 'The Batch (weekly AI news)', url: 'https://www.deeplearning.ai/the-batch/', cadenceDays: 7, why: 'Balanced weekly digest by Andrew Ng\'s team.' },
    { id: 'src-willison', name: 'Simon Willison\'s Weblog', url: 'https://simonwillison.net/', cadenceDays: 7, why: 'Hands-on, practical LLM tooling & security.' },
    { id: 'src-latent', name: 'Latent Space (AI Engineer newsletter/podcast)', url: 'https://www.latent.space/', cadenceDays: 14, why: 'What AI Engineers are actually building.' },
    { id: 'src-dlai-courses', name: 'DeepLearning.AI new short courses', url: 'https://www.deeplearning.ai/courses/', cadenceDays: 30, why: 'New free courses appear almost weekly.' },
    { id: 'src-hf-learn', name: 'Hugging Face Learn', url: 'https://huggingface.co/learn', cadenceDays: 30, why: 'New free open-source courses.' },
    { id: 'src-hf-papers', name: 'Hugging Face Daily Papers', url: 'https://huggingface.co/papers', cadenceDays: 14, why: 'Skim titles - spot research trends early.' },
    { id: 'src-raschka', name: 'Ahead of AI (Sebastian Raschka)', url: 'https://magazine.sebastianraschka.com/', cadenceDays: 30, why: 'Clear explanations of LLM research.' },
    { id: 'src-importai', name: 'Import AI (Jack Clark)', url: 'https://jack-clark.net/', cadenceDays: 14, why: 'Research + policy implications.' },
    { id: 'src-aa', name: 'Artificial Analysis', url: 'https://artificialanalysis.ai/', cadenceDays: 30, why: 'Model quality/price/speed - re-check model choices.' },
    { id: 'src-naic', name: 'NAIC - AI in insurance', url: 'https://content.naic.org/insurance-topics/artificial-intelligence', cadenceDays: 90, why: 'Insurance AI regulation updates.' },
    { id: 'src-aaif', name: 'Agentic AI Foundation', url: 'https://aaif.io/', cadenceDays: 30, why: 'MCP / A2A / AGENTS.md standards and agent governance working groups.' },
    { id: 'src-owasp-genai', name: 'OWASP GenAI Security Project', url: 'https://genai.owasp.org/', cadenceDays: 30, why: 'LLM & agentic security guidance as it is published.' },
    { id: 'src-eu-ai-act', name: 'EU AI Act Newsletter (biweekly)', url: 'https://artificialintelligenceact.substack.com/', cadenceDays: 30, why: 'Implementation dates and guidance - they keep moving.' },
    { id: 'src-iapp', name: 'IAPP news (AI governance)', url: 'https://iapp.org/news', cadenceDays: 30, why: 'Governance-profession view of new laws and enforcement.' },
    { id: 'src-mit-airisk', name: 'MIT AI Risk Initiative blog', url: 'https://airisk.mit.edu/blog', cadenceDays: 90, why: 'Risk repository updates, incident tracker, insurance/actuarial research.' },
    { id: 'src-nist-ai', name: 'NIST AI Risk Management Framework', url: 'https://www.nist.gov/itl/ai-risk-management-framework', cadenceDays: 90, why: 'Draft 2.0 comment period closes Feb 2027 - watch for the final version.' },
    { id: 'src-anthropic-ei', name: 'Anthropic Economic Index', url: 'https://www.anthropic.com/economic-index', cadenceDays: 90, why: 'Which work tasks AI is actually doing.' },
    { id: 'src-ai-index', name: 'Stanford AI Index (annual, ~April)', url: 'https://hai.stanford.edu/ai-index', cadenceDays: 365, why: 'Annual state of AI - re-validate this plan.' },
    { id: 'src-wef', name: 'WEF Future of Jobs (biennial)', url: 'https://www.weforum.org/publications/the-future-of-jobs-report-2027', cadenceDays: 365, why: 'Skills & roles demand outlook.' }
  ],

  quarterlyReview: [
    'Skim my trend notes from this quarter - any skill to add, drop or re-prioritise?',
    'Read 10 current "AI Engineer" / "Forward Deployed Engineer" / "Analytics Engineer AI" job postings (ideally insurance/finance or AI vendors serving them). Log the top skills as trend notes (category: Job market).',
    'Compare those skills with my roadmap - add missing ones to the Inbox.',
    'Triage the Inbox: move items into the right phase, or mark Skipped.',
    'Mark outdated resources as Skipped (with a note why).',
    'Re-rate my confidence (0-5) for each skill I worked on.',
    'Governance pulse: any new insurance AI bulletin, state law, NAIC tool, or EU AI Act date change? Log it (category: AI governance / risk) and update Phase 11/14 notes.',
    'Export a JSON backup of this tracker.',
    'Set 3 concrete goals for next quarter (one must be a shipped project).'
  ]
};
