const navLinks = [
  {
    name: "Experience",
    link: "#experience",
  },
  {
    name: "Projects",
    link: "#work",
  },
  {
    name: "Education",
    link: "#education",
  },
  
  {
    name: "Skills",
    link: "#skills",
  },
];

const words = [
  { text: "Ideas", imgPath: "/images/ideas.svg" },
  { text: "Concepts", imgPath: "/images/concepts.svg" },
  { text: "Designs", imgPath: "/images/designs.svg" },
  { text: "Code", imgPath: "/images/code.svg" },
  { text: "Ideas", imgPath: "/images/ideas.svg" },
  { text: "Concepts", imgPath: "/images/concepts.svg" },
  { text: "Designs", imgPath: "/images/designs.svg" },
  { text: "Code", imgPath: "/images/code.svg" },
];

const counterItems = [
  { value: 3, suffix: "+", label: "Years of Experience" },
  { value: 5, suffix: "+", label: "Projects Completed" },
  { value: 20, suffix: "+", label: "Technologies Used" },
  { value: 2, suffix: "", label: "Cloud Certifications" },
];

const logoIconsList = [
  {
    imgPath: "/images/logos/company-logo-1.png",
  },
  {
    imgPath: "/images/logos/company-logo-2.png",
  },
  {
    imgPath: "/images/logos/company-logo-3.png",
  },
  {
    imgPath: "/images/logos/company-logo-4.png",
  },
  {
    imgPath: "/images/logos/company-logo-5.png",
  },
  {
    imgPath: "/images/logos/company-logo-6.png",
  },
  {
    imgPath: "/images/logos/company-logo-7.png",
  },
  {
    imgPath: "/images/logos/company-logo-8.png",
  },
  {
    imgPath: "/images/logos/company-logo-9.png",
  },
  {
    imgPath: "/images/logos/company-logo-10.png",
  },
  {
    imgPath: "/images/logos/company-logo-11.png",
  },
];

const abilities = [
  {
    imgPath: "/images/seo.png",
    title: "Quality Focus",
    desc: "Delivering high-quality results while maintaining attention to every detail.",
  },
  {
    imgPath: "/images/chat.png",
    title: "Reliable Communication",
    desc: "Keeping you updated at every step to ensure transparency and clarity.",
  },
  {
    imgPath: "/images/time.png",
    title: "On-Time Delivery",
    desc: "Making sure projects are completed on schedule, with quality & attention to detail.",
  },
];

const techStackImgs = [
  {
    name: "Python",
    imgPath: "/images/logos/python.svg",
  },
  {
    name: "Spring Boot",
    imgPath: "/images/logos/spring-boot.png",
  },
  {
    name: "React.js",
    imgPath: "/images/logos/react.png",
  },
  {
    name: "Node.js",
    imgPath: "/images/logos/node.png",
  },
  {
    name: "SQL",
    imgPath: "/images/logos/sql.png",
  },
];

const techStackImgs2 = [
  {
    name: "Data Pipelines",
    imgPath: "/images/logos/data-pipelines.png",
  },
  {
    name: "Docker",
    imgPath: "/images/logos/docker.png",
  },
  {
    name: "GCP",
    imgPath: "/images/logos/google-cloud.png",
  },
  {
    name: "Kafka",
    imgPath: "/images/logos/three.png",
  },
  {
    name: "JUnit5",
    imgPath: "/images/logos/git.svg",
  },
];

const techStackIcons = [
  {
    name: "React Developer",
    modelPath: "/models/react_logo-transformed.glb",
    scale: 1,
    rotation: [0, 0, 0],
  },
  {
    name: "Python Developer",
    modelPath: "/models/python-transformed.glb",
    scale: 0.8,
    rotation: [0, 0, 0],
  },
  {
    name: "Backend Developer",
    modelPath: "/models/node-transformed.glb",
    scale: 5,
    rotation: [0, -Math.PI / 2, 0],
  },
  {
    name: "Interactive Developer",
    modelPath: "/models/three.js-transformed.glb",
    scale: 0.05,
    rotation: [0, 0, 0],
  },
  {
    name: "Project Manager",
    modelPath: "/models/git-svg-transformed.glb",
    scale: 0.05,
    rotation: [0, -Math.PI / 4, 0],
  },
  
];



const expCards = [
  {
    techStacks: ["Customer Service", "Regulated Finance", "Data Handling"],
    logoPath: "/images/logo4.jpeg",
    title: "Customer Service Advisor",
    company: "TP (client: Lloyds Banking Group)",
    date: "February 2026 – Present",
    responsibilities: [
      "Communicate complex financial information clearly to non-technical customers in a regulated banking environment, working to strict data-handling standards.",
      "Consistently meet quality and resolution KPIs while resolving complex customer issues calmly under pressure.",
      "Interim role alongside continued software engineering project work and active job search.",
    ],
  },
  {
    techStacks: ["Python", "GCP", "BigQuery", "Apache Airflow"],
    logoPath: "/images/logo1.png",
    title: "Data Engineering Intern",
    company: "StoryPointsAI",
    date: "September 2025 – October 2025",
    responsibilities: [
      "Built and maintained Python and GCP ETL pipelines processing around 300K daily records, improving ingestion reliability and reducing data-availability issues in production.",
      "Reduced BigQuery query latency by roughly 35% on high-volume transaction data by restructuring partition strategies and removing redundant JOIN operations.",
      "Strengthened data quality across the ingestion pipeline by adding automated schema, null/duplicate, and referential-integrity checks before load.",
    ],
  },
  {
    techStacks: ["React", "Java", "Selenium", "Jira", "Node.js"],
    logoPath: "/images/logo2.png",
    title: "Software Developer Intern",
    company: "ADP",
    date: "February 2023 – July 2023",
    responsibilities: [
      "Cut load times by 30% across 10+ enterprise HR modules by refactoring React state management and batching backend API calls, reducing user-reported performance complaints.",
      "Built and maintained automated UI and regression tests in Selenium with Java, improving test coverage and catching defects earlier in the release cycle.",
      "Slashed client issue-resolution time by 25% by triaging and resolving 50+ production defects through Jira.",
    ],
  },
  {
    techStacks: ["Java", "Spring Boot", "Git", "CI/CD"],
    logoPath: "/images/logo3.png",
    title: "Software Developer Intern",
    company: "Zoho",
    date: "April 2022 – May 2022",
    responsibilities: [
      "Reduced application crash rates by 15% by resolving 50+ backend defects in Java/Spring Boot production services.",
      "Improved deployment efficiency by 40% via Git-based version control and CI workflows, streamlining release processes across the team.",
    ],
  },
];

export const eduCards = [
  {
    university: "University of Strathclyde",
    degree: "MSc. Advanced Computer Science",
    date: "January 2024 – January 2025 (graduated March 2025)",
    grade: "Distinction",
    logoPath: "/images/logos/uni-strathclyde.jpeg",
    coursework: [
      "Machine Learning for Data Analytics",
      "Deep Learning Theory and Practice",
      "Distributed Information Systems",
      "Mobile Software and Applications",
      "Designing Usable Systems",
    ],
  },
  {
    university: "Anna University, St. Joseph's College of Engineering",
    degree: "BEng Computer Science and Engineering",
    date: "August 2019 – March 2023",
    grade: "First Class Honours",
    logoPath: "/images/logos/anna-university.jpg",
    coursework: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "Operating Systems",
      "Cloud Computing",
    ],
  },
];

const expLogos = [
  {
    name: "logo1",
    imgPath: "/images/logo1.png",
  },
  {
    name: "logo2",
    imgPath: "/images/logo2.png",
  },
  {
    name: "logo3",
    imgPath: "/images/logo3.png",
  },
];

const testimonials = [
  {
    name: "Esther Howard",
    mentions: "@estherhoward",
    review:
      "I can’t say enough good things about Adrian. He was able to take our complex project requirements and turn them into a seamless, functional website. His problem-solving abilities are outstanding.",
    imgPath: "/images/client1.png",
  },
  {
    name: "Wade Warren",
    mentions: "@wadewarren",
    review:
      "Working with Adrian was a fantastic experience. He transformed our outdated website into a modern, user-friendly platform. His attention to detail and commitment to quality are unmatched. Highly recommend him for any web dev projects.",
    imgPath: "/images/client3.png",
  },
  {
    name: "Guy Hawkins",
    mentions: "@guyhawkins",
    review:
      "Collaborating with Adrian was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Adrian's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Adrian is the ideal partner.",
    imgPath: "/images/client2.png",
  },
  {
    name: "Marvin McKinney",
    mentions: "@marvinmckinney",
    review:
      "Adrian was a pleasure to work with. He turned our outdated website into a fresh, intuitive platform that’s both modern and easy to navigate. Fantastic work overall.",
    imgPath: "/images/client5.png",
  },
  {
    name: "Floyd Miles",
    mentions: "@floydmiles",
    review:
      "Adrian’s expertise in web development is truly impressive. He delivered a robust and scalable solution for our e-commerce site, and our online sales have significantly increased since the launch. He’s a true professional!",
    imgPath: "/images/client4.png",
  },
  {
    name: "Albert Flores",
    mentions: "@albertflores",
    review:
      "Adrian was a pleasure to work with. He understood our requirements perfectly and delivered a website that exceeded our expectations. His skills in both frontend and backend dev are top-notch.",
    imgPath: "/images/client6.png",
  },
];

const socialImgs = [
  
  
  {
    name: "linkedin",
    url: "https://www.linkedin.com/in/mohanrajloganathan/",
    imgPath: "/images/linkedin.png",
  },
  {
    name: "github",
    url: "https://www.github.com/mohan-sys",
    imgPath: "/images/github-invert.png",
  },
];

const SKILL_TABS = [
  {
    key: "languages",
    title: "Languages",
    items: ["Java", "Python", "JavaScript", "TypeScript", "SQL", "Bash"],
  },
  {
    key: "backend",
    title: "Backend & Databases",
    items: [
      "Spring Boot",
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT Auth",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "DynamoDB",
    ],
  },
  {
    key: "cloud",
    title: "Cloud & DevOps",
    items: [
      "AWS",
      "Azure",
      "GCP",
      "Terraform",
      "Docker",
      "Kubernetes",
      "Helm",
      "GitHub Actions",
      "CI/CD",
      "Linux",
    ],
  },
  {
    key: "testing",
    title: "Testing & Observability",
    items: [
      "Selenium",
      "Prometheus",
      "Grafana",
      "CloudWatch",
      "JUnit 5",
      "Agile / Scrum",
    ],
  },
];

const SKILL_ICONS = {
  // Languages
  Java: "/images/logos/java.png",
  Python: "/images/logos/python.svg",
  JavaScript: "/images/logos/javascript.png",
  TypeScript: "/images/logos/typescript.png",
  SQL: "/images/logos/sql.png",
  Bash: "/images/logos/bash.png",

  // Backend & Databases
  "Spring Boot": "/images/logos/spring-boot.png",
  "Node.js": "/images/logos/node.png",
  "Express.js": "/images/logos/express.png",
  "REST APIs": "/images/logos/api.png",
  "JWT Auth": "/images/logos/jwt.png",
  PostgreSQL: "/images/logos/postgresql.png",
  MongoDB: "/images/logos/mongodb.png",
  Redis: "/images/logos/redis.png",
  DynamoDB: "/images/logos/dynamodb.png",

  // Cloud & DevOps
  AWS: "/images/logos/aws.png",
  Azure: "/images/logos/azure.png",
  GCP: "/images/logos/google-cloud.png",
  Terraform: "/images/logos/terraform.png",
  Docker: "/images/logos/docker.png",
  Kubernetes: "/images/logos/kubernetes.png",
  Helm: "/images/logos/helm.png",
  "GitHub Actions": "/images/logos/github-actions.png",
  "CI/CD": "/images/logos/ci-cd.png",
  Linux: "/images/logos/linux.png",

  // Testing & Observability
  Selenium: "/images/logos/selenium.png",
  Prometheus: "/images/logos/prometheus.png",
  Grafana: "/images/logos/grafana.png",
  CloudWatch: "/images/logos/cloudwatch.png",
  "JUnit 5": "/images/logos/junit.png",
  "Agile / Scrum": "/images/logos/agile.png",
};



export {
  words,
  abilities,
  logoIconsList,
  counterItems,
  expCards,
  expLogos,
  testimonials,
  socialImgs,
  techStackIcons,
  techStackImgs,
  techStackImgs2,
  navLinks,
   SKILL_TABS,
   SKILL_ICONS,
};