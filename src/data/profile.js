// Single source of truth for the whole site.
// The pages render from this file, and the chat worker builds the AI's
// knowledge from it too, so editing here updates both.

export const profile = {
  name: 'Anees Saheba Guddi',
  firstName: 'Anees',
  headline: 'LLMs & Agentic AI · Deep Learning · Data Engineering',
  program: 'MS in Applied Data Intelligence',
  school: 'San José State University',
  location: 'San Jose, CA',
  graduating: 'May 2027',
  openTo: 'ML / GenAI Engineer roles starting 2027',
  email: 'aneessaheba.guddi@sjsu.edu',
  resume: '/resume.pdf',
  photo: '/profile.jpeg',
  about: [
    "I'm an MS student in Applied Data Intelligence at San José State University (graduating May 2027), focused on large language models, agentic AI and deep learning.",
    "My recent work spans the LLM stack: making long-context inference cheaper through KV-cache compression, building tool-using agents that fix real GitHub issues, and training Transformers, Vision Transformers, LSTMs and GANs from scratch in PyTorch. I care about careful evaluation: fair baselines, held-out test sets, controlled ablations, and honest write-ups of what didn't work.",
    'I also build the systems around the models, including RAG pipelines, Kafka and Spark streaming pipelines, data warehouses and microservices. Before grad school I spent a year as a Software Development Engineer at HP, building customer-support chatbots.',
  ],
  links: {
    github: 'https://github.com/aneessaheba',
    linkedin: 'https://www.linkedin.com/in/anees-saheba-guddi',
    youtube: 'https://www.youtube.com/@BytAByte',
    medium: 'https://medium.com/@aneessaheba.guddi',
    leetcode: 'https://leetcode.com/u/aneessaheba04/',
    tableau: 'https://public.tableau.com/app/profile/anees.saheba.guddi/vizzes',
  },
};

// Filter tabs on the projects section.
export const projectGroups = [
  { id: 'featured', label: 'Featured' },
  { id: 'llm', label: 'LLMs & Agents' },
  { id: 'dl', label: 'Deep Learning' },
  { id: 'ml', label: 'Machine Learning' },
  { id: 'data', label: 'Data' },
  { id: 'systems', label: 'Systems' },
  { id: 'all', label: 'All' },
];

export const projects = [
  {
    name: 'KV-Cache Compression for Long-Context LLM Inference',
    category: 'Large Language Models',
    group: 'llm',
    featured: true,
    highlight: '94% less KV-cache memory, within 1.1 points of full cache on LongBench',
    tech: ['Python', 'PyTorch', 'Hugging Face Transformers', 'NVIDIA kvpress', 'CUDA', 'Llama-3.1-8B / Llama-3.2-3B', 'LongBench', 'RULER', 'NVIDIA RTX 5090'],
    description:
      'Cut Llama-3.1-8B KV-cache memory by 94% while staying within 1.1 points of the full cache on LongBench (46.63 vs 47.72) by adding 4-bit KIVI-style quantization to RestoreKV eviction, a combination untested in its paper, beating eviction alone by 10.5 points at equal memory. Built the shared PyTorch and NVIDIA kvpress evaluation harness and led a 5-person team comparing five KV-cache compression methods (RestoreKV, ResidualKV, TurboQuant, TriAttention, RDKV) at equal memory on an RTX 5090. Extended the evaluation beyond published settings to multi-turn follow-up questions and RULER up to 16K tokens, showing RestoreKV stays 21 points above KVzip at 5% of the cache and, unlike SnapKV, loses nothing on a second question.',
    github: 'https://github.com/aneessaheba/298a-kv-cache-compression',
  },
  {
    name: 'Autonomous Issue-to-Patch Coding Agent with Gemma 4',
    category: 'Agentic AI',
    group: 'llm',
    featured: true,
    highlight: 'Resolves 23% of real GitHub issues on the first evaluation shard',
    tech: ['Python', 'Gemma 4', 'Hugging Face Transformers', 'PEFT / LoRA', 'PyTorch', 'vLLM', 'ReAct-style Tool Calling', 'Git / Unified Diffs', 'pytest', 'Docker', 'Kaggle', 'Weights & Biases'],
    description:
      'ReAct coding agent on Gemma 4, built for the Kaggle Gemma 4 Developer Agent competition. It reads a GitHub issue, searches and navigates the repository, locates the faulty code and emits a unified diff, resolving 23% of issues (10 of 43 tasks) on the first evaluation shard of the benchmark. pytest runs inside Docker sandboxes feed failing test output back for self-correction, and a skill-based tool variant cut agent timeouts from 8 to 2 on that shard and raised fault localization from 31% to 48% across 129 tasks. Fine-tuned LoRA adapters with PEFT on issue-to-patch data served through vLLM, logged every run in Weights & Biases and grouped errors by failure type, finding that 41% of skill calls (22 of 53) were rejected as malformed tool calls.',
    github: 'https://github.com/aneessaheba/autonomous-software-engineering-agent-gemma4',
  },
  {
    name: 'Multi-Agent Blog System',
    category: 'Agentic AI',
    group: 'llm',
    tech: ['Ollama', 'Docker', 'AWS ECS', 'HTML/CSS/JS'],
    description:
      'Multi-agent workflow using Ollama LLMs (Planner, Reviewer, Finalizer) for automated blog content creation. Web front-end for blog submission. Deployed on Docker + AWS ECS with lightweight local LLMs (smollm:1.7b, Phi3:mini). Outputs include tags, summaries and a publishable content package.',
    github: 'https://github.com/aneessaheba/ollama-agentic-ai',
  },
  {
    name: 'AI Memory Chatbot Agent',
    category: 'Agentic AI',
    group: 'llm',
    tech: ['FastAPI', 'MongoDB', 'Google Gemini', 'Motor'],
    description:
      'Chatbot with a multi-tiered memory architecture: short-term conversational memory, session summaries, lifetime user context condensation, and episodic memory retrieval with vector embeddings. Automatic memory consolidation and importance-weighted fact extraction.',
    github: 'https://github.com/aneessaheba/Chat-agentic-ai',
  },
  {
    name: 'Bike-Share Pass Optimizer',
    category: 'Agentic AI',
    group: 'llm',
    tech: ['ReAct', 'MRKL', 'DuckDB', 'Express'],
    description:
      'Single-agent ReAct + MRKL workflow analyzing Divvy bike-share trip data to recommend membership vs pay-per-ride pricing. Custom tools (CSV SQL via DuckDB, policy retrieval with web scraping, calculator) with transparent Thought → Action → Observation traces and policy citations.',
    github: 'https://github.com/aneessaheba/auth-route-and-bike-share-analysis',
  },
  {
    name: 'Career Counseling Agent',
    category: 'Agentic AI',
    group: 'llm',
    tech: ['Streamlit', 'Gemini', 'LangChain'],
    description:
      'Career planning assistant with a Skills Gap Analyzer, Resume Scorer with improvement suggestions (0–10 scale), Salary Estimator and Interview Question Generator.',
    github: 'https://github.com/aneessaheba/streamlit-career-agent-gemini',
  },
  {
    name: 'Airbnb Prototype with Agentic AI',
    category: 'Agentic AI',
    group: 'llm',
    tech: ['LangChain', 'FastAPI', 'React', 'MySQL'],
    description:
      'Full-stack Airbnb-style platform with listings, bookings and secure authentication. A LangChain AI concierge generates personalized travel plans, integrated with backend APIs for context-aware interactions.',
    github: 'https://github.com/aneessaheba/airbnb-agentic-ai',
  },
  {
    name: 'RAG Tax Advisory System for International Students',
    category: 'Retrieval-Augmented Generation',
    group: 'llm',
    featured: true,
    highlight: 'Hybrid retrieval lifted hit rate from 70% to 100%',
    tech: ['Python', 'LangChain', 'ChromaDB', 'Elasticsearch', 'BM25', 'PyMuPDF', 'sentence-transformers', 'LLaMA', 'Google Gemini'],
    description:
      'RAG-based chatbot answering U.S. tax questions for international students, grounded in 41 real IRS documents (publications, forms, tax treaties, university guides) extracted page-by-page with PyMuPDF and split into 2,247 chunks. Hybrid retrieval (vector search + BM25 via Reciprocal Rank Fusion) boosted hit rate from 70% to 100%. Dual safety guards, personalized answers conditioned on 7 student profile attributes, and a 5-metric evaluation framework achieving a final LLM-as-a-Judge score of 0.770.',
    github: 'https://github.com/aneessaheba/RAG-Tax-Advisory-System-for-Intl-Students',
    live: 'https://rag-tax-advisory-system-for-students.onrender.com/',
  },
  {
    name: 'Pokémon TCG AI Battle Challenge',
    category: 'Reinforcement Learning',
    group: 'dl',
    tech: ['Python', 'PyTorch', 'Kaggle PTCG Simulator SDK', 'Gymnasium', 'PPO / Self-Play RL (Stable-Baselines3)', 'Monte Carlo Tree Search', 'NumPy', 'pandas', 'Matplotlib'],
    description:
      'Autonomous agent that plays competitive Pokémon Trading Card Game matches, built for the Kaggle PTCG AI Battle Challenge. Decides under hidden information (unknown opponent hands and decks), plans several turns ahead and adapts to different opponent strategies. Progressed from a rule-based heuristic baseline to Monte Carlo Tree Search with determinization, then to a PPO-trained policy/value network trained through self-play in the official simulator. Strategies compared through local round-robin tournaments and the Kaggle ladder, with full experiment tracking and analysis of failed strategies.',
    github: 'https://github.com/aneessaheba/pokemon-tcg-ai-battle-agent-rl',
  },
  {
    name: 'Character-Level GPT Language Model',
    category: 'Natural Language Processing',
    group: 'dl',
    featured: true,
    highlight: '1.0875 validation bits per character, built from scratch',
    tech: ['Python', 'PyTorch', 'CUDA', 'Hugging Face Datasets', 'NumPy', 'Matplotlib'],
    description:
      "Decoder-only Transformer built from scratch that predicts the next character of a story, trained on TinyStories. Multi-head self-attention, causal masking, feedforward blocks and positional embeddings are written with plain tensor operations, without nn.Transformer, nn.MultiheadAttention or PyTorch's built-in attention. 4 blocks, width 256, 4 heads, 128-character context, 3.2M parameters. Reached 1.0875 validation bits per character and 76.1% top-1 next-character accuracy.",
    github: 'https://github.com/aneessaheba/DATA-266-Lab-1/tree/main/task1_llm/anees_saheba',
  },
  {
    name: 'Yelp Review Sentiment Classification',
    category: 'Natural Language Processing',
    group: 'dl',
    tech: ['Python', 'PyTorch', 'LSTM', 'Attention', 'scikit-learn', 'pandas'],
    description:
      'Three binary sentiment classifiers trained from scratch on 504K Yelp Polarity reviews, with no pretrained embeddings or language models. All three share the same vocabulary, preprocessing and training loop and differ only in how a review becomes a single vector (max pooling baseline, 2-layer LSTM, learned attention pooling). Preprocessing keeps negation words so "not good" is never read as "good". Best model (LSTM) reached 95.02% test accuracy and 0.950 macro F1.',
    github: 'https://github.com/aneessaheba/DATA-266-Lab-1/tree/main/task2_sentiment/anees_saheba',
  },
  {
    name: 'PatchVision: Vision Transformer from Scratch',
    category: 'Computer Vision',
    group: 'dl',
    tech: ['Python', 'PyTorch', 'torchvision', 'NumPy', 'pandas', 'scikit-learn', 'Matplotlib', 'Seaborn', 'CUDA'],
    description:
      'Vision Transformer built from first principles and trained from scratch, with no pretraining, to classify 200 visually similar bird species in CUB-200-2011 (11,788 images), testing whether a compact ViT can compete with a CNN when data is limited. Implemented patch embedding (224×224 → 196 tokens), a learnable class token, positional embeddings, 6 encoder blocks with multi-head self-attention and a 200-class head. Compared against a CNN baseline under the same split, augmentation, budget and protocol. Controlled ablations over patch size (8×8 vs 16×16), depth (2/4/6 blocks) and regularization, with best configs repeated over 3 seeds (mean ± std). Interpreted with confusion matrices, per-class error analysis and attention maps.',
    github: 'https://github.com/aneessaheba/PatchVision-ViT-from-Scratch-for-Bird-Classification',
  },
  {
    name: 'CycleGAN Photo-to-Monet Style Transfer',
    category: 'Computer Vision',
    group: 'dl',
    tech: ['Python', 'PyTorch', 'CycleGAN', 'PatchGAN', 'SciPy', 'Pillow', 'Kaggle'],
    description:
      'CycleGAN trained from scratch to translate between photographs and Monet paintings in both directions using unpaired data. Two ResNet generators (6 residual blocks, 12.2M parameters), two PatchGAN discriminators, least-squares adversarial loss and cycle-consistency loss. Scored with FID and KID, entered in a Kaggle evaluation, and backed by a 30-sample human audit. FID 86.59, KID 0.0075, Kaggle score -52.84.',
    github: 'https://github.com/aneessaheba/DATA-266-Lab-1/tree/main/task3_gan/anees_saheba',
  },
  {
    name: 'EgoHomes: Egocentric Household Activity Dataset',
    category: 'Computer Vision',
    group: 'dl',
    tech: ['Python', 'MediaPipe', 'YOLOv8', 'SAM 3', 'Whisper', 'OpenCV', 'FFmpeg', 'MLX'],
    description:
      'Fully automated multimodal annotation pipeline for egocentric household activity video, producing synchronized hand pose, segmentation masks, depth maps and narration transcripts per frame for robotics foundation model pretraining. Integrates MediaPipe HandLandmarker (21-point hand skeleton), YOLOv8 pose estimation, SAM 3 for segmentation and Whisper for narration. JSON frame-level annotation schemas with automated quality control. Targeting open release alongside a VLA research paper.',
    github: 'https://github.com/aneessaheba/Egocentric_Homes',
    live: 'https://egocentric-homes.vercel.app/',
  },
  {
    name: 'Face Mask Detection',
    category: 'Computer Vision',
    group: 'dl',
    tech: ['MobileNetV2', 'OpenCV', 'TensorFlow', 'Python'],
    description:
      'Real-time face mask detection using transfer learning with MobileNetV2, achieving 95%+ accuracy at 30+ FPS. OpenCV-based face detection with multi-face classification, optimized for edge deployment.',
    github: 'https://github.com/aneessaheba/Face-Mask-Detection-Using-ML',
  },
  {
    name: '4DX Movie Technology',
    category: 'Computer Vision',
    group: 'dl',
    tech: ['TensorFlow', 'CNN', 'Python', 'OpenCV', 'Audio Processing'],
    description:
      'CNN-based system processing synchronized audio-visual streams to detect dynamic movie events in real time and trigger physical theater effects (water, wind, seat motion) with millisecond-level precision for immersive 4DX experiences.',
  },
  {
    name: 'Enveda CASMI 2026: Molecule Identification from Mass Spectra',
    category: 'Deep Learning',
    group: 'dl',
    tech: ['Python', 'PyTorch', 'PyTorch Geometric', 'RDKit', 'matchms', 'Transformers', 'Contrastive Learning', 'LightGBM (Learning-to-Rank)', 'scikit-learn', 'Kaggle'],
    description:
      'Pipeline that identifies unknown small molecules from tandem mass spectrometry (MS/MS) data, built for the Kaggle Enveda CASMI 2026 competition. Cleans and normalizes spectra, combines evidence from multiple spectra of the same compound, and ranks candidate 2D structures using learned spectrum and molecule embeddings. Compared a cosine-similarity spectral-matching baseline against neural approaches (a spectrum transformer encoder, graph neural network molecule encoders, and a contrastive spectrum-to-structure model), with a learning-to-rank re-ranker combining their scores. Documented experiment log and error analysis.',
    github: 'https://github.com/aneessaheba/ai-molecular-structure-identification-mass-spectra',
  },
  {
    name: 'Hurricane Food Relief Priority: Predicting Food Aid Needs Before Landfall',
    category: 'Machine Learning',
    group: 'ml',
    featured: true,
    highlight: 'Caught 82% of the worst-hit areas on 5 unseen storms',
    tech: ['Python', 'pandas', 'GeoPandas', 'scikit-learn', 'XGBoost', 'Optuna', 'SHAP', 'Fairlearn', 'Streamlit', 'Folium', 'pytest'],
    description:
      "Predicts how badly each ZIP code will be damaged before a hurricane makes landfall, so relief teams can send food to the most vulnerable communities first. Combined 8 public data sources (FEMA, Census, CDC, USDA and NOAA) into a dataset covering 14 Atlantic hurricanes from 2016 to 2024. An XGBoost model reached a ROC-AUC of 0.78 and caught 82% of the most severely damaged areas on 5 storms it had never seen. A Food Relief Priority Index combines the model's predictions with a food-access score. A fairness audit shows the model works well for high-vulnerability communities, and a Streamlit dashboard shows maps and SHAP explanations. First-author paper to appear at IEEE Big Data 2026.",
    github: 'https://github.com/aneessaheba/hurricane-food-relief-ml',
  },
  {
    name: 'Credit Card Fraud Detection',
    category: 'Machine Learning',
    group: 'ml',
    tech: ['PCA', 'Random Forest', 'Isolation Forest', 'Python', 'scikit-learn'],
    description:
      'Anomaly detection pipeline for fraudulent transactions in highly imbalanced data, using PCA dimensionality reduction and ensemble methods (Isolation Forest + Random Forest) with SMOTE oversampling and precision-recall optimization.',
  },
  {
    name: 'Real-Time Flight Delay Prediction Pipeline',
    category: 'Big Data',
    group: 'data',
    featured: true,
    highlight: '11,648 events/sec streaming inference, AUC-ROC 0.94',
    tech: ['Apache Kafka', 'Apache Spark', 'PySpark', 'HDFS', 'Apache Airflow', 'Docker'],
    description:
      'End-to-end big data ML pipeline ingesting 19M+ flight records into HDFS, training GBT and Logistic Regression classifiers with Spark MLlib (3-fold CrossValidator), achieving AUC-ROC 0.94 and F1 0.90. Real-time streaming inference with Kafka + Spark Structured Streaming at 11,648 events/sec (23× above target). Serialized PipelineModels to HDFS, eliminating training/serving feature skew across batch and streaming paths. First-author paper to appear at IEEE Big Data 2026.',
    github: 'https://github.com/aneessaheba/realtime-flight-delay-predictor-bigdata',
  },
  {
    name: 'Stock Data ETL & Data Warehouse Pipeline',
    category: 'Data Engineering',
    group: 'data',
    tech: ['PostgreSQL', 'Docker', 'ETL', 'Dimensional Modeling', 'Apache Airflow', 'Kafka', 'TimescaleDB'],
    description:
      'ETL pipeline for stock market data integrating multiple sources and automating ingestion across 50,567 records with 9 daily Airflow DAGs. Star-schema dimensional data warehouse in TimescaleDB. Dockerized workflows for reproducible deployments. 13 analytics visualizations in Tableau and Apache Superset covering YoY trends, volatility analysis, ROE rankings and correlation heatmaps.',
    github: 'https://github.com/aneessaheba/stock-data-etl-warehouse-pipelinee',
  },
  {
    name: 'Spotify Data Analysis',
    category: 'Data Engineering',
    group: 'data',
    tech: ['AWS Glue', 'Snowflake', 'Power BI'],
    description:
      'ETL pipeline with the Spotify API, AWS Glue and Snowflake. Interactive Power BI dashboards on peak listening hours, weekend patterns and top artists/tracks.',
    github: 'https://github.com/aneessaheba/Spotify-Data-Analysis',
  },
  {
    name: 'Comprehensive Public Health Analytics Dashboard',
    category: 'Data Analytics & Visualization',
    group: 'data',
    tech: ['Python', 'SQL', 'Tableau', 'Pandas', 'CDC Socrata API'],
    description:
      'Multi-source pipeline aggregating CDC PLACES, CDC BRFSS, SAMHSA and WHO data across 721 US counties. Statistical analysis identifying a significant obesity–diabetes correlation (Pearson r=0.79, R²=0.63, p=1.56e-137) across 630 counties. Tableau dashboards with county-level choropleth maps, regional bar charts and scatter analytics for non-technical stakeholders.',
    github: 'https://github.com/aneessaheba/Comprehensive-Public-Health-Analytics-Dashboard',
  },
  {
    name: 'Retail Orders Analytics',
    category: 'Data Analytics & Visualization',
    group: 'data',
    tech: ['Python', 'Pandas', 'SQL Server'],
    description:
      'End-to-end data pipeline processing a retail orders dataset with Python and Pandas, loaded into SQL Server. Analytics identifying top-performing products, regional sales patterns, monthly trends and year-over-year growth.',
    github: 'https://github.com/aneessaheba/Retail-Orders-Analytics-Project',
  },
  {
    name: 'Distributed Kayak Travel Booking System',
    category: 'Distributed Systems',
    group: 'systems',
    tech: ['FastAPI', 'Kafka', 'MySQL', 'MongoDB', 'Redis'],
    description:
      'Distributed travel booking system supporting search, booking, billing and analytics for flights, hotels and cars. FastAPI microservices with Kafka and relational + NoSQL databases. AI-powered recommendation service for personalized travel deals and real-time updates.',
    github: 'https://github.com/aneessaheba/distributed-kayak-booking-system',
  },
  {
    name: 'Stock Analysis Application',
    category: 'Software Engineering',
    group: 'systems',
    tech: ['Python', 'OOP', 'GUI', 'SQLite'],
    description:
      'Object-oriented stock tracking application with console and GUI interfaces. Embedded SQLite database for stock data, historical price tracking from web APIs and CSV imports, profit/loss reports and interactive charts.',
    github: 'https://github.com/aneessaheba/StockMarketAnalysis',
  },
  {
    name: 'CheckMyGrade OOP Python',
    category: 'Software Engineering',
    group: 'systems',
    tech: ['Python', 'OOP', 'CSV', 'Encryption'],
    description:
      'Console-based student grade management using OOP and CSV persistence. CRUD, search, sort with timing analysis, data encryption, academic reports and statistics. Array and linked-list backends with role-based menus and unit tests.',
    github: 'https://github.com/aneessaheba/CheckMyGrade-OOP-Python',
  },
];

export const experience = [
  {
    role: 'Software Development Engineer',
    company: 'Hewlett Packard (HP)',
    location: 'Bengaluru, India',
    period: 'Jul 2023 – Aug 2024',
    points: [
      'Built a Python, pandas and SQL pipeline that cleaned, deduplicated and normalized 40K+ support transcripts and troubleshooting documents, extracting keywords and n-grams to map printer queries to 120 chatbot intents in a versioned intent table',
      'Instrumented every call from conversation steps to backend device status APIs with timing logs, traced p95 delays to two slow printer state lookups, and added timeouts, retries and cached results that cut step latency from 1.8 s to 0.6 s',
      'Benchmarked early LLM tools against the rule-based flows on a labeled set of 2,000 historical queries, holding prompts and scoring rules fixed across runs to compare intent accuracy and answer coverage for each type of printer query',
      'Wrote a pytest replay harness that ran 600 recorded conversations through every chatbot flow change, comparing reached intents and fallback replies with expected paths to catch regressions before each weekly release',
    ],
  },
  {
    role: 'Software Engineer Intern',
    company: 'Pheuna Technologies',
    location: 'Bengaluru, India',
    period: 'May 2022 – Aug 2022',
    points: [
      'Designed RESTful APIs with Node.js, Express and Sequelize for real-time event features, backed by Kafka producers and consumers with consumer groups, retries with backoff and idempotent handlers so replayed events were never double counted',
      'Load tested the event pipeline by replaying recorded traffic at rising rates, measuring consumer lag and end-to-end latency at each partition count, and tuned batching to sustain 4,000 events/sec with p99 latency under 250 ms',
    ],
  },
];

export const publications = [
  {
    title: 'A Unified Batch-Streaming Machine Learning Pipeline for Flight Arrival Delay Prediction',
    venue: 'IEEE International Conference on Big Data',
    date: 'Dec 2026',
    note: 'First author · to appear',
    code: 'https://github.com/aneessaheba/realtime-flight-delay-predictor-bigdata',
  },
  {
    title: 'Equitable Pre-Landfall Food Relief Prioritization via Multi-Source Machine Learning: A ZIP-Code Framework Across 14 Atlantic Hurricanes',
    venue: 'IEEE International Conference on Big Data',
    date: 'Dec 2026',
    note: 'First author · to appear',
    code: 'https://github.com/aneessaheba/hurricane-food-relief-ml',
  },
];

export const skills = [
  { area: 'LLMs & Generative AI', items: ['Hugging Face Transformers', 'PEFT / LoRA', 'Fine-tuning', 'vLLM', 'LLM inference optimization', 'Llama', 'Gemma', 'Gemini', 'OpenAI', 'Ollama', 'Prompt engineering'] },
  { area: 'Agentic AI & RAG', items: ['LangChain', 'LangGraph', 'ReAct', 'Tool calling', 'Multi-agent systems', 'RAG', 'Hybrid search (BM25 + vector)', 'ChromaDB', 'Elasticsearch', 'sentence-transformers', 'LLM-as-a-Judge', 'RAGAS'] },
  { area: 'Deep Learning', items: ['PyTorch', 'TensorFlow', 'Keras', 'CUDA', 'Transformers', 'Vision Transformers', 'CNNs', 'LSTMs / RNNs', 'GANs', 'GNNs (PyTorch Geometric)', 'Contrastive learning', 'Transfer learning'] },
  { area: 'Computer Vision', items: ['OpenCV', 'YOLOv8', 'MediaPipe', 'Segment Anything (SAM)', 'Whisper'] },
  { area: 'Reinforcement Learning', items: ['PPO', 'Self-play', 'Monte Carlo Tree Search', 'Stable-Baselines3', 'Gymnasium'] },
  { area: 'Machine Learning', items: ['scikit-learn', 'XGBoost', 'LightGBM', 'Optuna', 'Learning-to-rank', 'Anomaly detection', 'SMOTE', 'Feature engineering', 'SHAP', 'Fairlearn'] },
  { area: 'Data Engineering', items: ['Kafka', 'Spark / PySpark', 'Spark MLlib', 'Hadoop / HDFS', 'Airflow', 'ETL', 'Dimensional modeling', 'Snowflake', 'AWS Glue'] },
  { area: 'Databases', items: ['PostgreSQL', 'TimescaleDB', 'MySQL', 'SQL Server', 'MongoDB', 'Redis', 'SQLite', 'DuckDB'] },
  { area: 'Cloud & DevOps', items: ['Docker', 'AWS (S3, EC2, ECS, SageMaker)', 'GCP', 'Kubernetes', 'Terraform'] },
  { area: 'Analysis & Visualization', items: ['pandas', 'NumPy', 'GeoPandas', 'Matplotlib', 'Seaborn', 'Plotly', 'Folium', 'Tableau', 'Power BI', 'Apache Superset'] },
  { area: 'Languages & Frameworks', items: ['Python', 'SQL', 'JavaScript', 'TypeScript', 'Go', 'FastAPI', 'Streamlit', 'Flask', 'Node.js', 'Express', 'React', 'HTML / CSS'] },
  { area: 'Tools', items: ['Git', 'GitHub', 'Weights & Biases', 'pytest', 'Jupyter', 'Colab', 'Kaggle', 'LaTeX', 'VS Code', 'Postman', 'Jira'] },
];

export const education = [
  {
    school: 'San José State University',
    location: 'San Jose, CA',
    degree: 'MS, Applied Data Intelligence',
    period: 'Jan 2025 – May 2027',
    gpa: '3.6 / 4.0',
    courses: ['Deep Learning', 'Generative AI', 'Machine Learning', 'Big Data Technologies', 'Distributed Systems', 'Agentic AI'],
  },
  {
    school: 'Visvesvaraya Technological University',
    location: 'Karnataka, India',
    degree: 'BE, Information Science and Engineering',
    period: 'Aug 2019 – Jun 2023',
    gpa: '7.9 / 10.0',
    courses: ['Data Structures and Algorithms', 'Operating Systems', 'Computer Networks', 'Database Management Systems'],
  },
];
