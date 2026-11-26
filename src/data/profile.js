/**
 * Single source of truth for every word on the site.
 * Sourced from the October 2026 CV and the mohan-sys GitHub profile.
 */

export const profile = {
  name: "Mohan Raj Loganathan",
  firstName: "Mohan",
  role: "Data Engineer",
  company: "Amesium Analytics",
  location: "Glasgow, United Kingdom",
  email: "mohanrajloganathan9@gmail.com",
  links: {
    linkedin: "https://www.linkedin.com/in/mohanrajloganathan/",
    github: "https://github.com/mohan-sys",
  },
};

export const navLinks = [
  { name: "Work", href: "#work" },
  { name: "Experience", href: "#experience" },
  { name: "Skills", href: "#skills" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
];

export const hero = {
  eyebrow: "Data Engineer · Glasgow",
  headline: "Mohan Raj Loganathan",
  tagline: "Backend by trade. Data platforms by day.",
  description:
    "Building Microsoft Fabric and Azure data platforms at Amesium Analytics. Before that: Spring Boot at Zoho, React at ADP, and PySpark pipelines on GCP.",
  primary: { label: "See the work", href: "#work" },
  secondary: { label: "Get in touch", href: "#contact" },
  portrait: {
    src: "/images/opt/portrait-1400.webp",
    srcSet: "/images/opt/portrait-800.webp 800w, /images/opt/portrait-1400.webp 1400w",
    alt: "Portrait of Mohan Raj Loganathan",
    width: 1400,
    height: 1867,
  },
};

export const intro = {
  eyebrow: "Hello.",
  // Rendered word by word with a scroll-driven highlight.
  paragraph:
    "I'm a software engineer in Glasgow who works mostly on the backend: the services, the queues between them, and the infrastructure underneath. Right now that means designing Microsoft Fabric and Azure data platforms for clients at Amesium Analytics. Outside work, I rebuild the systems I want to understand properly.",
};

/** Section openers (eyebrow, headline, lede) in page order. */
export const sectionCopy = {
  numbers: {
    eyebrow: "By the numbers",
    headline: "Measured in production.",
    lede: "Results from internships, production pipelines and the systems I build after hours.",
  },
  experience: {
    eyebrow: "Experience",
    headline: "Four teams. One throughline: production.",
    lede: "From Spring Boot services at Zoho to Microsoft Fabric data platforms at Amesium Analytics.",
  },
  projects: {
    eyebrow: "Projects",
    headline: "Built to understand how real systems work.",
    lede: "Side projects that rebuild the interesting parts of production software: multi-tenancy, escalation, event pipelines, real-time play.",
  },
  skills: {
    eyebrow: "Toolbox",
    headline: "The stack, in detail.",
    lede: "What I reach for, grouped the way I actually use it.",
  },
  education: {
    eyebrow: "Education",
    headline: "Two degrees. One distinction.",
    lede: "Formal training in Glasgow and Chennai, plus the certifications that keep the cloud work honest.",
    certifications: "Certifications.",
  },
};

export const stats = [
  {
    value: 300,
    suffix: "K",
    label: "records processed daily",
    detail: "Python and PySpark ETL pipelines on GCP Cloud Composer, running in production at StoryPointsAI.",
    size: "lg",
  },
  {
    value: 70,
    suffix: "%",
    label: "faster incident acknowledgement",
    detail: "A multi-level escalation engine on Lambda, SQS and SNS that pages each on-call tier until someone responds.",
    size: "lg",
  },
  {
    value: 35,
    suffix: "%",
    label: "lower BigQuery latency",
    detail: "Restructured partition strategies and removed redundant joins on high-volume transaction data.",
  },
  {
    value: 64,
    suffix: "",
    label: "AWS resources in Terraform",
    detail: "Four Spring Boot services on ECS Fargate, provisioned end to end and deployed through GitHub Actions.",
  },
  {
    value: 25,
    suffix: "%",
    label: "faster page loads",
    detail: "Across 10+ enterprise HR modules at ADP, by refactoring React components to lazy load.",
  },
  {
    value: 15,
    suffix: "%",
    label: "fewer crashes",
    detail: "Resolved 50+ backend defects in Java and Spring Boot production services at Zoho.",
  },
];

export const experience = [
  {
    company: "Amesium Analytics",
    role: "Data Engineer",
    period: "Aug 2026 – Present",
    start: "2026-08",
    location: "Glasgow, UK",
    current: true,
    logo: null, // no public logo available; rendered as a wordmark
    monogram: "A",
    tags: ["Microsoft Fabric", "Azure", "Databricks", "Synapse", "Data Factory", "Power BI"],
    summary: "Designing and building Microsoft Fabric and Azure data platforms for clients.",
    bullets: [
      "Contribute to the design and build of Microsoft Fabric and Azure data platforms for clients, developing Synapse, Data Factory and Databricks pipelines that feed Fabric lakehouses, including migrations off legacy Power BI Premium and Synapse estates.",
      "Develop Power BI semantic models and DAX measures across Import, Direct Lake and Composite modes for executive reporting, with a focus on data model design and query performance.",
      "Apply data governance and reliability practices across client environments: data quality checks, refresh scheduling, and access and security setup in Fabric and Azure.",
    ],
  },
  {
    company: "StoryPointsAI",
    role: "Data Engineering Intern",
    period: "Sep 2025 – Oct 2025",
    start: "2025-09",
    location: "London, UK",
    logo: "/images/opt/logo-storypoints.webp",
    tags: ["Python", "PySpark", "GCP", "BigQuery", "Airflow"],
    summary: "Production ETL pipelines on Google Cloud, processing around 300K records a day.",
    bullets: [
      "Built and maintained Python and PySpark ETL pipelines processing around 300K daily records, running scheduled workloads on GCP Cloud Composer (managed Airflow) and improving ingestion reliability in production.",
      "Reduced BigQuery query latency by roughly 35% on high-volume transaction data by restructuring partition strategies and removing redundant JOIN operations.",
      "Added automated schema, null/duplicate and referential-integrity checks before load, strengthening data quality across the ingestion pipeline.",
    ],
  },
  {
    company: "ADP",
    role: "Software Developer Intern",
    period: "Feb 2023 – Jul 2023",
    start: "2023-02",
    location: "Chennai, India",
    logo: "/images/opt/logo-adp.webp",
    tags: ["React", "Java", "Selenium", "Jira", "Agile"],
    summary: "Performance and quality work across enterprise HR modules.",
    bullets: [
      "Improved page load and render times by 25% across 10+ enterprise HR modules by refactoring React components to lazy load, reducing user-reported performance complaints.",
      "Triaged and resolved 50+ production defects through Jira, reproducing issues locally, delivering fixes and escalating complex cases to senior engineers.",
      "Built and maintained automated UI and regression tests in Selenium with Java, and took part in sprint planning, stand-ups and code reviews in a cross-functional Agile team.",
    ],
  },
  {
    company: "Zoho",
    role: "Software Developer Intern",
    period: "Apr 2022 – May 2022",
    start: "2022-04",
    location: "Chennai, India",
    logo: "/images/opt/logo-zoho.webp",
    tags: ["Java", "Spring Boot", "Git", "CI"],
    summary: "Backend features and defect fixes in Java and Spring Boot services.",
    bullets: [
      "Reduced application crash rates by 15% by resolving 50+ backend defects in Java and Spring Boot services.",
      "Improved deployment efficiency by 40% via Git-based version control and CI workflows, streamlining team releases.",
      "Developed backend features in Java and Spring Boot using object-oriented design, writing unit tests and taking part in code reviews.",
    ],
  },
];

export const projects = [
  {
    id: "pulseapi",
    name: "PulseAPI",
    kicker: "Multi-tenant SaaS API platform",
    status: "Source available",
    period: "Jun – Jul 2026",
    tagline: "How Stripe and Twilio work under the hood, rebuilt from scratch.",
    description:
      "Tenants register, receive API keys, make authenticated requests and get usage tracking and notifications. Four Spring Boot services run behind an ALB on ECS Fargate, every request is metered, and usage and notification events fan out through SNS to SQS so the workers scale on their own.",
    highlights: [
      "Schema-per-tenant PostgreSQL isolation with a ThreadLocal tenant context and routing datasource, so tenant data is physically separated.",
      "SNS fan-out to SQS for asynchronous tenant lifecycle processing across four containerised microservices, with zero-downtime rolling deployments and ALB path-based routing.",
      "64 AWS resources across 10+ services provisioned in Terraform and deployed through GitHub Actions, with SHA-256 hashed API keys, BCrypt, JWT, and Redis-backed per-tenant rate limiting.",
    ],
    stack: ["Java 21", "Spring Boot 3", "PostgreSQL", "Redis", "ECS Fargate", "SNS / SQS", "Terraform", "Docker"],
    links: [{ label: "View source", href: "https://github.com/mohan-sys/multi-tenant-saas" }],
    cover: {
      src: "/images/opt/project-pulseapi-1400.webp",
      srcSet: "/images/opt/project-pulseapi-800.webp 800w, /images/opt/project-pulseapi-1400.webp 1400w",
      alt: "Architecture diagram of the PulseAPI platform on a tablet",
      tint: "#ffe4ea",
    },
  },
  {
    id: "incident-platform",
    name: "Incident Platform",
    kicker: "Serverless incident management",
    status: "Live demo",
    period: "Oct – Dec 2025",
    tagline: "A serverless pager that escalates through on-call tiers until someone answers.",
    description:
      "Alerts come in through API Gateway, land in DynamoDB and queue for an escalation engine that pages each on-call tier by SMS and email until the incident is acknowledged. A React dashboard tracks MTTA and MTTR in real time.",
    highlights: [
      "Event-driven escalation engine routing alerts from SQS through Lambda to SNS, with on-call scheduling and email/SMS failover. Mean time to acknowledge dropped by 70%.",
      "REST APIs on API Gateway with DynamoDB persistence, secured with Cognito JWT authentication and IAM least-privilege policies.",
      "React analytics dashboard served from S3 and CloudFront, zero-downtime CI/CD on GitHub Actions, CloudWatch alarms and structured logging, plus a Helm chart for the containerised ingest service.",
    ],
    stack: ["TypeScript", "AWS Lambda", "API Gateway", "DynamoDB", "SQS / SNS", "Cognito", "AWS SAM", "React"],
    links: [
      { label: "Open live demo", href: "https://incident-platform-omega.vercel.app" },
      { label: "View source", href: "https://github.com/mohan-sys/incident-platform" },
    ],
    cover: {
      src: "/images/opt/project-incident-1400.webp",
      srcSet: "/images/opt/project-incident-800.webp 800w, /images/opt/project-incident-1400.webp 1400w",
      alt: "Incident management dashboard on a tablet",
      tint: "#e9e4f5",
    },
  },
  {
    id: "crossword",
    name: "Multiplayer Crossword",
    kicker: "Real-time web app · MSc capstone",
    status: "Distinction",
    period: "May – Sep 2024",
    tagline: "Play a crossword with friends, live, on any device.",
    description:
      "A full-stack real-time multiplayer crossword with a Node.js and Express backend and a TypeScript React frontend. Shared room and session state is synchronised over WebSockets so board updates broadcast live between connected players. Awarded a Distinction as the MSc capstone.",
    highlights: [
      "Real-time multiplayer synchronisation over WebSockets, managing shared room and session state across devices.",
      "Core game and session logic covered by unit tests alongside structured manual QA.",
      "User evaluation with 25 respondents: 92% would recommend the app and 72% were satisfied with the design.",
    ],
    stack: ["TypeScript", "React", "Node.js", "Express", "WebSockets"],
    links: [{ label: "View source", href: "https://github.com/mohan-sys/mohans_crossword" }],
    cover: {
      src: "/images/opt/project-crossword-1400.webp",
      srcSet: "/images/opt/project-crossword-800.webp 800w, /images/opt/project-crossword-1400.webp 1400w",
      alt: "Crossword game running on a tablet",
      tint: "#dcefff",
    },
  },
  {
    id: "jpmc-kafka",
    name: "Kafka Transaction Service",
    kicker: "JPMorgan Chase software engineering simulation",
    status: "Source available",
    period: "Jun – Jul 2025",
    tagline: "A Spring Boot microservice that consumes, validates and persists a stream of transactions.",
    description:
      "Built for the JPMorgan Chase software engineering job simulation. The service consumes high-volume transaction messages from a configurable Kafka topic, validates them, updates linked user balances and exposes JSON balance queries over REST.",
    highlights: [
      "Apache Kafka integrated into a Spring Boot microservice to consume and deserialise transaction messages, with an embedded Kafka framework for integration testing.",
      "Transaction validation and persistence with Spring Data JPA and Hibernate, covering entity modelling and balance updates across linked user records.",
      "External REST incentive API integrated via RestTemplate, with a Spring REST controller verified through Maven test suites.",
    ],
    stack: ["Java", "Spring Boot", "Apache Kafka", "Spring Data JPA", "Hibernate", "H2", "Maven"],
    links: [{ label: "View source", href: "https://github.com/mohan-sys/forage-midas-jpmc" }],
    cover: {
      src: "/images/opt/project-kafka-1400.webp",
      srcSet: "/images/opt/project-kafka-800.webp 800w, /images/opt/project-kafka-1400.webp 1400w",
      alt: "Kafka message flow diagram on a tablet",
      tint: "#e6f4ea",
    },
  },
  {
    id: "etl-pipeline",
    name: "Clickstream ETL Pipeline",
    kicker: "Airflow on Google Cloud",
    status: "Source available",
    period: "Sep 2025",
    tagline: "Extract, clean, validate and land partitioned data in cloud storage.",
    description:
      "An end-to-end ETL pipeline orchestrated in Google Cloud Composer. It ingests clickstream and transaction datasets in chunks, enriches transactions with live exchange rates, validates schema and values, writes date-partitioned output to GCS and logs every run's metadata to BigQuery.",
    highlights: [
      "Chunked extraction with pandas, currency enrichment from an external rates API, and standardised, de-duplicated output in UTC.",
      "Validation gate: required columns, null checks, positive amounts and an allow-list of currencies. The DAG stops before load if validation fails.",
      "Run metadata (row counts, URIs, validation status) written to a BigQuery run log for every DAG execution.",
    ],
    stack: ["Python", "pandas", "Apache Airflow", "Cloud Composer", "GCS", "BigQuery"],
    links: [{ label: "View source", href: "https://github.com/mohan-sys/storypoints-data-pipeline" }],
    cover: {
      src: "/images/opt/project-etl-1400.webp",
      srcSet: "/images/opt/project-etl-800.webp 800w, /images/opt/project-etl-1400.webp 1400w",
      alt: "ETL pipeline DAG diagram on a tablet",
      tint: "#fff1dc",
    },
  },
];

export const skillGroups = [
  {
    key: "languages",
    label: "Languages",
    items: ["Java 21", "Python", "TypeScript", "JavaScript", "SQL", "Kotlin", "C#", "Bash"],
  },
  {
    key: "backend",
    label: "Backend",
    items: ["Spring Boot 3", "Spring Security", "Spring Data JPA", "Hibernate", "REST APIs", "Microservices", "Apache Kafka", "Node.js", "Express"],
  },
  {
    key: "aws",
    label: "AWS",
    items: ["Lambda", "ECS Fargate", "API Gateway", "SQS", "SNS", "S3", "RDS", "DynamoDB", "Cognito", "CloudFront", "IAM"],
  },
  {
    key: "azure",
    label: "Azure & Fabric",
    items: ["Microsoft Fabric", "Synapse", "Data Factory", "Databricks", "Power BI", "DAX"],
  },
  {
    key: "infra",
    label: "Infrastructure",
    items: ["Terraform", "AWS SAM", "Docker", "Kubernetes", "Helm", "GitHub Actions", "CI/CD", "Linux"],
  },
  {
    key: "data",
    label: "Data",
    items: ["PostgreSQL", "MySQL", "Redis", "BigQuery", "PySpark", "Apache Airflow", "pandas", "Cloud Storage"],
  },
  {
    key: "frontend",
    label: "Frontend",
    items: ["React", "Vite", "Tailwind CSS", "Three.js"],
  },
  {
    key: "practice",
    label: "Practice",
    items: ["JUnit 5", "TDD", "Selenium", "Maven", "Gradle", "Agile / Scrum", "Code review", "AI-assisted development"],
  },
];

/**
 * Optional monochrome mark per skill (Simple Icons, white on transparent).
 * Concepts and services without an official mark render as text only.
 */
const si = (slug) => `/images/logos/si/${slug}.svg`;
export const skillIcons = {
  "Java 21": si("openjdk"),
  Python: si("python"),
  TypeScript: si("typescript"),
  JavaScript: si("javascript"),
  Kotlin: si("kotlin"),
  Bash: si("gnubash"),
  "Spring Boot 3": si("springboot"),
  "Spring Security": si("springsecurity"),
  "Spring Data JPA": si("spring"),
  Hibernate: si("hibernate"),
  "Apache Kafka": si("apachekafka"),
  "Node.js": si("nodedotjs"),
  Express: si("express"),
  Terraform: si("terraform"),
  Docker: si("docker"),
  Kubernetes: si("kubernetes"),
  Helm: si("helm"),
  "GitHub Actions": si("githubactions"),
  Linux: si("linux"),
  PostgreSQL: si("postgresql"),
  MySQL: si("mysql"),
  Redis: si("redis"),
  BigQuery: si("googlebigquery"),
  PySpark: si("apachespark"),
  "Apache Airflow": si("apacheairflow"),
  pandas: si("pandas"),
  "Cloud Storage": si("googlecloudstorage"),
  React: si("react"),
  Vite: si("vite"),
  "Tailwind CSS": si("tailwindcss"),
  "Three.js": si("threedotjs"),
  "JUnit 5": si("junit5"),
  Selenium: si("selenium"),
  Maven: si("apachemaven"),
  Gradle: si("gradle"),
};

export const education = [
  {
    school: "University of Strathclyde",
    degree: "MSc Advanced Computer Science",
    grade: "Distinction",
    period: "Jan 2024 – Mar 2025",
    location: "Glasgow, UK",
    logo: "/images/opt/logo-strathclyde.webp",
    modules: [
      "Distributed Information Systems",
      "Machine Learning for Data Analytics",
      "Deep Learning Theory and Practice",
      "Mobile Software and Applications",
      "Designing Usable Systems",
    ],
  },
  {
    school: "Anna University",
    subtitle: "St. Joseph's College of Engineering",
    degree: "BEng Computer Science and Engineering",
    grade: "First Class Honours",
    period: "Aug 2019 – Mar 2023",
    location: "Chennai, India",
    logo: "/images/opt/logo-anna.webp",
    modules: ["Data Structures & Algorithms", "Object-Oriented Programming", "Operating Systems", "Cloud Computing"],
  },
];

export const certifications = [
  {
    name: "AWS Certified Developer – Associate",
    code: "DVA-C02",
    issuer: "Amazon Web Services",
    status: "earned",
    logo: "/images/opt/logo-aws.webp",
  },
  { name: "HashiCorp Terraform Associate", code: "003", issuer: "HashiCorp", status: "in progress", logo: "/images/logos/terraform.png" },
  { name: "Microsoft Fabric Data Engineer", code: "DP-700", issuer: "Microsoft", status: "in progress", logo: "/images/logos/azure.png" },
  { name: "Microsoft Fabric Analytics Engineer", code: "DP-600", issuer: "Microsoft", status: "in progress", logo: "/images/logos/azure.png" },
];

export const achievements = [
  {
    title: "IEEE National Level Hackathon",
    result: "Runner-up of 300+ teams",
    period: "Sep 2022 · Bangalore, India",
    detail: "Led an Android app that estimates calorie intake from food images with computer vision.",
  },
];

export const contact = {
  eyebrow: "Contact",
  headline: "Let's build something that holds up in production.",
  description:
    "Open to conversations about data platforms, backend systems and the infrastructure underneath. The fastest route is email.",
};
