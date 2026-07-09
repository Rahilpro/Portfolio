export const profile = {
  name: 'Rahil Shaikh',
  roles: ['Data Analyst', 'Data Engineer', 'Data Scientist'],
  location: 'Buffalo, NY, United States',
  phone: '(716) 247-7986',
  email: 'rshaikh@buffalo.edu',
  github: 'https://github.com/Rahilpro',
  linkedin: 'https://www.linkedin.com/in/rahil-shakir-shaikh/',
  powerbi: 'https://app.powerbi.com/view?r=eyJrIjoiMTcxMjg3YzItYTJkYi00MTIwLWE1OGQtNTVmZjU1YTMyMTM2IiwidCI6Ijk2NDY0YThhLWY4ZWQtNDBiMS05OWUyLTVmNmI1MGEyMDI1MCIsImMiOjN9',
  summary:
    "Master's student in Data Science at the University at Buffalo with hands-on experience across the full data lifecycle — building ETL/ELT pipelines, cloud Lakehouse architectures, and interactive BI dashboards using PySpark, Databricks, Airflow, SQL, Power BI, Azure, and AWS. I thrive at the intersection of data engineering and analytics: engineering pipelines that move data reliably, then telling the story that data has to tell.",
  resumes: [
    { label: 'Data Analyst Resume', file: 'resumes/rahil-shaikh-data-analyst.pdf' },
    { label: 'Data Engineer Resume', file: 'resumes/rahil-shaikh-data-engineer.pdf' },
  ],
}

export const stats = [
  { value: '2+', label: 'Years Experience' },
  { value: '4', label: 'Data Projects Shipped' },
  { value: '25+', label: 'Power BI Dashboards Built' },
  { value: '2', label: 'Databricks Certifications' },
]

export const skills = [
  {
    category: 'Data Visualization & Reporting',
    items: ['Power BI', 'DAX', 'Row-Level Security', 'Scheduled Refresh', 'Tableau', 'SSRS', 'QlikView'],
  },
  {
    category: 'Orchestration & ETL',
    items: ['Apache Airflow', 'Python', 'PySpark', 'Apache Spark', 'AWS Glue', 'Azure Data Factory', 'SSIS', 'dbt'],
  },
  {
    category: 'Data Modeling',
    items: ['Star Schema', 'Snowflake Schema', 'Dimensional Modeling', 'SCD Type 1/2', 'Medallion Architecture', 'Delta Lake'],
  },
  {
    category: 'Databases & Warehousing',
    items: ['PostgreSQL', 'MySQL', 'SQL Server', 'Azure Synapse Analytics', 'Snowflake'],
  },
  {
    category: 'Cloud & Platforms',
    items: ['Microsoft Fabric', 'Databricks', 'AWS (S3, Glue, Lambda)', 'Azure (ADF, Synapse, Data Lake Gen2)'],
  },
  {
    category: 'DevOps & Tools',
    items: ['Docker', 'Terraform', 'Git', 'GitHub', 'Azure DevOps', 'CI/CD'],
  },
]

export const experience = [
  {
    company: 'Trikshana Tech Private Limited',
    role: 'Data Science & Engineering Intern',
    location: 'Mumbai, India',
    period: 'May 2026',
    bullets: [
      'Engineered 5+ end-to-end ETL pipelines with Apache Airflow and PySpark on Databricks using Medallion Architecture, cutting average data ingestion latency by 35% through incremental watermarking and Delta Lake ACID guarantees.',
      'Executed the end-to-end predictive analytics project "Predictive Analytics for Business Optimization," applying ML classification and regression models to real-world business datasets to improve decision-making efficiency.',
      'Optimized 10+ Spark transformation jobs and SQL queries (cutting processing time 40%) and built interactive Power BI dashboards translating model outputs into stakeholder-ready insights for 20+ business stakeholders.',
      'Documented ETL workflows and data models across 3 pipelines, cutting new engineer onboarding time by an estimated 50%.',
    ],
  },
  {
    company: 'ENGVB',
    role: 'Data Analyst & Data Engineer Intern',
    location: 'Mumbai, India',
    period: 'Dec 2023 – Mar 2024',
    bullets: [
      'Designed and deployed ETL/ELT pipelines in Python and SQL processing 10,000+ daily records, improving throughput 30% through targeted SQL optimization, indexing, and automated Airflow scheduling.',
      'Analyzed 10K+ daily business records via EDA and statistical evaluation, uncovering operational inefficiencies that informed leadership decisions; built and deployed ML models (Scikit-learn) with feature engineering pipelines.',
      'Architected Star Schema dimensional models for 5+ reporting use cases and designed 25+ interactive Power BI/Tableau dashboards with 40+ visualizations, empowering 50+ stakeholders with reliable self-serve analytics.',
      'Reduced data pipeline errors by 25% by introducing automated data quality checks, bridging technical analysis and business strategy for cross-functional teams.',
    ],
  },
]

export const projects = [
  {
    title: 'Automated GitHub Data ETL Pipeline',
    period: 'Jul – Aug 2025',
    stack: ['Apache Airflow', 'PySpark', 'Databricks', 'PostgreSQL/Supabase'],
    bullets: [
      'Built a fault-tolerant ETL pipeline ingesting 1,000+ GitHub repos via REST APIs, using Medallion Architecture (Bronze/Silver/Gold) and idempotent upserts to eliminate duplicate records entirely.',
      'Automated nightly orchestration via Airflow across 3 DAGs with retry logic and incremental loading — achieving 99%+ workflow reliability and zero SLA breaches over a 30-day production window.',
    ],
    link: '',
  },
  {
    title: 'Consumer Analytics Lakehouse Pipeline',
    period: 'Sep – Nov 2025',
    stack: ['PySpark', 'Databricks', 'Delta Lake', 'AWS S3', 'Power BI'],
    bullets: [
      'Developed scalable Lakehouse ETL/ELT pipelines processing 500K+ records across CSV, Parquet, and Delta Lake with schema enforcement and data quality checks, achieving a <1% error rate.',
      'Delivered a Delta Lake-based Power BI reporting layer with ACID compliance, time-travel, and incremental watermarking — cutting ad-hoc query turnaround from hours to under 5 minutes for 15+ analysts.',
    ],
    link: '',
  },
  {
    title: 'Apple Ecosystem Consumer Analytics Pipeline',
    period: 'Sep – Nov 2025',
    stack: ['PySpark', 'Databricks', 'Delta Lake', 'Medallion Architecture'],
    bullets: [
      'Processed 1M+ multi-format Apple consumer records on Databricks with retry logic and incremental watermarks, achieving 99.9% ingestion reliability across an 8-week runtime.',
      'Reduced code duplication by 40% via a modular Factory Design Pattern and Medallion Architecture, cutting new feature development time by 30%.',
    ],
    link: '',
  },
  {
    title: 'Project Performance Dashboard',
    period: 'Freelance',
    stack: ['Power BI', 'Azure Data Factory', 'Azure Synapse', 'DAX', 'SQL'],
    bullets: [
      'Built a centralized Power BI dashboard integrating multi-source data into Azure Synapse via ADF, with DAX measures, drill-through filters, and row-level security (RLS) for 20+ project managers.',
      'Managed Power BI Service production deployments, scheduled refreshes, and workspace permissions in live environments.',
    ],
    link: '',
  },
]

export const certifications = [
  {
    title: 'Databricks Certified: 2025 Data Engineering Learning Plan',
    issuer: 'Databricks',
    year: '2025',
  },
  {
    title: 'Data Engineering on Databricks',
    issuer: 'Databricks',
    year: '2025',
  },
]

export const education = [
  {
    school: 'State University of New York at Buffalo',
    degree: 'Master of Engineering Science — Data Science',
    location: 'Buffalo, NY',
    period: 'Dec 2026',
  },
  {
    school: 'University of Mumbai',
    degree: 'Bachelor of Engineering — Information Technology',
    location: 'Mumbai, India',
    period: 'May 2025',
  },
]
