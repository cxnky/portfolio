export const links = {
  email: { label: "Email", href: "mailto:connor@connorwright.uk", text: "connor@connorwright.uk" },
  github: { label: "GitHub", href: "https://github.com/cxnky" },
  linkedin: { label: "LinkedIn", href: "https://linkedin.com/in/connorswright" },
};

/** Newest first. Dates are "YYYY-MM", or "Present". */
export const experience = [
  {
    company: "Madgex",
    role: "Software Developer",
    startDate: "2022-04",
    endDate: "Present",
    logo: { src: "/madgex.png", width: 360, height: 203 },
    points: [
      "Work in the backend team on a job board SaaS product with 200+ clients.",
      "Led new site builds, SSO implementations and custom client work from start to finish.",
      "Helped train new developers and supported them when needed.",
    ],
    technologies: ["C#", ".NET", "SQL Server", "Elasticsearch", "Kibana", "AWS"],
  },
  {
    company: "Remarkable Commerce",
    role: "Software Developer",
    startDate: "2021-09",
    endDate: "2022-04",
    logo: { src: "/remarkablecommerce.png", width: 1578, height: 512 },
    points: [
      "Worked on the backend content management system for Yours Clothing, Bad Rhino and Long Tall Sally.",
      "Delivered a high-throughput dashboard showing real-time sales during Black Friday.",
      "Led sprint planning and retrospectives.",
    ],
    technologies: ["C#", ".NET", "SQL Server", "ASP.NET MVC", "Bootstrap", "jQuery"],
  },
  {
    company: "Symphony RetailAI",
    role: "Junior Software Developer",
    startDate: "2019-10",
    endDate: "2021-09",
    logo: { src: "/symphonyretailai.jpg", width: 905, height: 255 },
    points: [
      "Worked mainly on a CRM used by retailers internationally.",
      "Developed a desktop application that retailers use to manage store floor plans and drive sales.",
      "Turned a DBA's Python prototype into a production C# microservice that recommends customer offers.",
      "Set up a new Azure DevOps deployment pipeline using ARM templates.",
    ],
    technologies: [
      "C#",
      ".NET",
      "SQL Server",
      "PostgreSQL",
      "Azure",
      "ASP.NET MVC",
      "WPF",
      "KnockoutJS",
      "Dapper",
      "Selenium",
      "CI/CD",
      "ARM Templates",
    ],
  },
  {
    company: "ULH NHS Trust",
    role: "ICT Applications Developer",
    startDate: "2019-07",
    endDate: "2019-10",
    logo: { src: "/ulh-nhs.png", width: 335, height: 150 },
    points: [
      "Created a stock control system used internally across the trust.",
      "Added asset tracking and department assignment.",
    ],
    technologies: ["C#", ".NET", "SQL Server", "DevExpress"],
  },
];

export const asphalt = {
  url: "https://asphaltbot.com",
  // `count` figures count up on scroll; `value` figures are shown as they are
  figures: [
    { count: { value: 86, suffix: "M+" }, label: "users" },
    { count: { value: 419, prefix: "£", suffix: "K+" }, label: "in sponsorship from Sentry since 2017" },
    { value: "99.99%+", label: "uptime" },
    { value: "7", label: "support staff across timezones" },
  ],
  sections: [
    {
      title: "Architecture",
      body: "A C# core API, with Go services for lightweight tasks and Rust for system-level work such as VM monitoring. Together they handle millions of requests a day.",
    },
    {
      title: "Operations",
      body: "Deployments are automated, logs are centralised in Graylog and secrets live in HashiCorp Vault. I built the real-time resource monitoring in Rust.",
    },
    {
      title: "Running it",
      body: "I lead the support team and look after the sponsor and vendor relationships. Automating routine work lets a small team support tens of millions of users.",
    },
  ],
  technologies: [
    "C#",
    ".NET",
    "Rust",
    "Go",
    "Discord.Net",
    "SQL Server",
    "Entity Framework",
    "Redis",
    "Azure Service Bus",
    "Graylog",
    "HashiCorp Vault",
    "CircleCI",
  ],
};

export const watchtower = {
  title: "Watchtower",
  description:
    "Watches Asphalt and its microservices and tries to heal them automatically when something breaks. It only texts and phones me if that doesn't work.",
  image: { src: "/projects/watchtower.png", width: 128, height: 226 },
  technologies: ["C#", ".NET", "Twilio"],
  url: "https://watchtower.asphaltbot.com",
};

export const inProgress = [
  {
    title: "Lockza",
    description:
      "Encrypts files using your USB drive as the key. Unplug the drive and the files are encrypted again automatically.",
    technologies: ["C#", ".NET", "WPF", "C++"],
  },
  {
    title: "CensorMe",
    description: "Upload an audio clip and list the words you want censored. Still at an early stage.",
    technologies: ["C#", "Amazon Transcribe", "Amazon S3", "AWS Lambda"],
  },
];

/** Deliberately undated. */
export const epicOres = {
  title: "EpicOres",
  summary:
    "A Minecraft mod that added new biomes, custom ores and game mechanics. I released it years before my first developer job.",
  story:
    "Players posted review videos on YouTube, and I used them as live QA: I spotted bugs in the footage, reproduced them and pushed fixes. It also built a community of players invested in where the mod went next.",
  figure: { value: 450, prefix: "~", suffix: "K" },
  label: "unique downloads in six months",
};
