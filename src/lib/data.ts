export const company = {
  name: "Britech Solutions",
  legalName: "Britech Solutions Limited",
  tagline: "Driven by Innovation. Powered by Technology",
  positioning: "Integrated Expertise. Innovative Solutions. Sustainable Impact.",
  motto: "Technology. Engineering. Strategic Advisory.",
  slogan: "Innovating Solutions. Transforming Futures.",
  summary: "A multidisciplinary technology, engineering, and consulting firm headquartered in Arusha, Tanzania.",
  address: "3rd Floor, Ngorongoro Tourism Centre, Boma Road, Arusha, Tanzania",
  email: "info@britechsolutions.co.tz",
  phones: ["+255 763 981 298", "+255 795 005 903"],
  social: {
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
  },
};

export const telHref = (p: string) => `tel:${p.replace(/\s/g, "")}`;

/** Britech's three practices (web writeup, November 2026), in the order the writeup presents them. */
export type PracticeSlug = "digital" | "business" | "engineering";
export type Practice = {
  slug: PracticeSlug;
  number: string;
  title: string;
  icon: string;
  /** One-line promise under the title. */
  tagline: string;
  /** Card summary. */
  short: string;
  intro: string[];
  capabilities: string[];
  closing: string;
};

export const practices: Practice[] = [
  {
    slug: "digital",
    number: "01",
    title: "Digital Transformation",
    icon: "Cpu",
    tagline: "Enabling smarter, more secure, and connected organisations.",
    short:
      "We design, develop, and implement digital solutions that help organisations modernise business processes, improve service delivery, strengthen data governance, and accelerate innovation.",
    intro: [
      "We design, develop, and implement digital solutions that help organisations modernise business processes, improve service delivery, strengthen data governance, and accelerate innovation.",
      "Our digital transformation practice combines software engineering, enterprise architecture, emerging technologies, and cybersecurity principles to deliver scalable, reliable, and user-centred digital ecosystems.",
    ],
    capabilities: [
      "Enterprise Software Development and Systems Integration",
      "Digital Transformation Strategy and Technology Advisory",
      "Artificial Intelligence and Intelligent Automation",
      "Software-as-a-Service (SaaS) Product Development",
      "Data Analytics, Business Intelligence, and Decision-Support Systems",
      "Cybersecurity, Information Security, and Data Protection",
      "Cloud Infrastructure and Digital Platforms",
      "Mobile Applications and Workflow Automation",
      "Digital Monitoring, Evaluation, and Institutional Management Systems",
    ],
    closing:
      "Our approach extends beyond technology implementation to ensure that digital investments align with organisational priorities, user requirements, and long-term operational sustainability.",
  },
  {
    slug: "business",
    number: "02",
    title: "Consulting & Advisory",
    icon: "Briefcase",
    tagline: "Delivering strategic insight and evidence-based solutions.",
    short:
      "We provide multidisciplinary consulting and advisory services that support organisations in addressing operational, institutional, financial, and development challenges.",
    intro: [
      "We provide multidisciplinary consulting and advisory services that support organisations in addressing operational, institutional, financial, and development challenges.",
      "Our consulting practice integrates rigorous analysis, sector expertise, stakeholder engagement, and practical implementation planning to support informed decision-making and measurable results.",
    ],
    capabilities: [
      "Strategic Planning and Organisational Development",
      "Institutional Capacity Assessment and Strengthening",
      "Project and Programme Management",
      "Monitoring, Evaluation, Research, and Learning",
      "Feasibility Studies and Investment Planning",
      "Financial Analysis, Business Planning, and Resource Mobilisation",
      "Market Research, Trade Intelligence, and Competitiveness Analysis",
      "Policy Analysis and Institutional Advisory",
      "Business Process Improvement and Operational Excellence",
      "Training, Knowledge Transfer, and Capacity Development",
    ],
    closing:
      "We work collaboratively with clients to develop context-sensitive strategies and practical recommendations that can be translated into effective institutional and operational improvements.",
  },
  {
    slug: "engineering",
    number: "03",
    title: "Engineering",
    icon: "Building2",
    tagline: "Applying technical expertise to sustainable development.",
    short:
      "Technical consultancy, planning, design, and project advisory services that help clients develop resilient, efficient, and sustainable infrastructure and built-environment solutions.",
    intro: [
      "Our engineering practice provides technical consultancy, planning, design, and project advisory services that help clients develop resilient, efficient, and sustainable infrastructure and built-environment solutions.",
      "We integrate engineering principles, technical analysis, environmental considerations, and project management expertise to support informed investment decisions and effective project delivery.",
    ],
    capabilities: [
      "Engineering Design and Technical Consultancy",
      "Infrastructure Planning and Development Advisory",
      "Engineering Feasibility Studies and Technical Assessments",
      "Project Planning, Cost Estimation, and Technical Documentation",
      "Construction Project Management and Technical Supervision",
      "Environmental and Sustainability Advisory",
      "Water, Sanitation, and Infrastructure Planning",
      "Engineering Data Analysis and Geospatial Solutions",
      "Infrastructure Asset Assessment and Management",
    ],
    closing:
      "Our engineering services are guided by technical integrity, applicable professional standards, risk management, and the pursuit of long-term project value.",
  },
];

export type Service = {
  slug: string;
  practice: PracticeSlug;
  title: string;
  short: string;
  headline: string;
  intro: string[];
  features: { title: string; text: string }[];
  icon: string;
};

export const services: Service[] = [
  {
    slug: "engineering-consultancy",
    practice: "engineering",
    icon: "Building2",
    title: "Engineering",
    short:
      "Technical consultancy, planning, design, and project advisory for resilient, efficient, and sustainable infrastructure and built environments.",
    headline: "Applying technical expertise to sustainable development.",
    intro: [
      "Our engineering practice provides technical consultancy, planning, design, and project advisory services that help clients develop resilient, efficient, and sustainable infrastructure and built-environment solutions.",
      "We integrate engineering principles, technical analysis, environmental considerations, and project management expertise to support informed investment decisions and effective project delivery.",
      "Engineering assignments are undertaken in accordance with applicable Tanzanian statutory, regulatory and professional requirements, and through appropriately qualified and registered professionals where required.",
      "We coordinate across disciplines (architecture and structure, civil and wet services, civil and electrical, architecture and HVAC, architecture and ICT, electrical and solar/BESS, mechanical and structural) so that space, structure, utilities, energy, digital infrastructure and operational requirements are resolved as one system before implementation.",
    ],
    features: [
      { title: "Civil & Structural", text: "Site development, earthworks, roads, drainage, utility corridors, foundations, concrete and steel structures, roof systems, retaining structures and constructability." },
      { title: "Electrical & Energy", text: "Load assessment, distribution, substations, transformers, backup generation, lighting, earthing, solar PV, BESS, hybrid power and energy resilience." },
      { title: "Mechanical & Wet Services", text: "HVAC, ventilation, mechanical plant, water demand, storage, treatment, filtration, potable water, sewer reticulation and wastewater treatment." },
      { title: "ICT & Smart Infrastructure", text: "Fiber, structured cabling, data networks, Wi-Fi, communications infrastructure, ICT rooms, ELV coordination and smart infrastructure." },
      { title: "Digital Engineering", text: "CAD/BIM-enabled coordination, GIS, multidisciplinary interface management, engineering information control and coordinated technical documentation." },
      { title: "Project & Design Management", text: "Design coordination, program management, QA/QC, technical reviews, risk and issue management, change control and stakeholder interfaces." },
    ],
  },
  {
    slug: "consulting-advisory",
    practice: "business",
    icon: "Briefcase",
    title: "Consulting & Advisory",
    short:
      "Strategy, institutional strengthening, programme management, MEL, feasibility studies, financial and market analysis, policy advisory and capacity development.",
    headline: "Delivering strategic insight and evidence-based solutions.",
    intro: [
      "We provide multidisciplinary consulting and advisory services that support organisations in addressing operational, institutional, financial, and development challenges.",
      "Our consulting practice integrates rigorous analysis, sector expertise, stakeholder engagement, and practical implementation planning to support informed decision-making and measurable results.",
      "Britech works with enterprises, institutions and development programs to align strategy, operations, technology and implementation, translating recommendations into practical systems, processes and measurable improvement.",
      "Our consultants work in coordinated teams with Britech’s engineers, technology professionals, project specialists and data experts, so technical design, technology and operating requirements are considered together.",
    ],
    features: [
      { title: "Strategy & Transformation", text: "Corporate and digital strategy, operating models, transformation roadmaps, growth planning and organizational change." },
      { title: "Process & Operational Excellence", text: "Process mapping, business process re-engineering, workflow optimization, SOPs, requirements analysis and automation readiness." },
      { title: "Projects, Feasibility & Advisory", text: "Project and program management, PMO support, feasibility studies, market research, business cases, risk management and implementation assurance." },
    ],
  },
  {
    slug: "mobile-software-development",
    practice: "digital",
    icon: "Smartphone",
    title: "Mobile & Software Development",
    short:
      "High-quality web and mobile applications that keep your organization connected and efficient.",
    headline: "Digital solutions that are accessible anytime, anywhere.",
    intro: [
      "Today’s world demands digital solutions that are accessible anytime, anywhere. At Britech Solutions, we empower organizations to stay connected and efficient through high-quality web and mobile application development.",
      "With years of experience delivering full-cycle software development services, we specialize in building tailor-made applications that meet the unique needs of each client. Whether you’re launching a new digital service or transforming internal operations, our end-to-end approach ensures smooth, scalable, and secure user experiences.",
    ],
    features: [
      { title: "Native iOS & Android", text: "Apps optimized for specific platforms for the best performance and user experience." },
      { title: "Cross-platform Apps", text: "Run seamlessly across multiple devices using Flutter and React Native." },
      { title: "Web Applications", text: "Modern, responsive web platforms and portals built to scale." },
      { title: "Custom Software", text: "Tailor-made systems designed around your workflows and goals." },
      { title: "Full-cycle Delivery", text: "From discovery and UX design to deployment, maintenance and support." },
      { title: "Secure by Design", text: "Security and performance baked into every stage of development." },
    ],
  },
  {
    slug: "ai-powered-digital-transformation",
    practice: "digital",
    icon: "Sparkles",
    title: "AI-Powered Digital Transformation",
    short:
      "Integrate generative and agentic AI into your operations to optimize processes and accelerate growth.",
    headline: "Revolutionizing Operations. Creating New Value. Enhancing Experiences.",
    intro: [
      "At Britech Solutions, we empower organizations to transform their operations, unlock new revenue streams, and deliver exceptional customer experiences through cutting-edge digital solutions. Our end-to-end services span strategic consulting, platform development, industry-specific applications, infrastructure management, and value chain transformation.",
      "Our agentic AI capabilities go beyond innovation hype, integrating AI directly into enterprise operations to optimize processes, enhance decision-making, and accelerate growth. With Britech Solutions, you gain a trusted partner dedicated to helping you harness generative AI securely, responsibly, and strategically.",
    ],
    features: [
      { title: "AI Strategy & Consulting", text: "Identify where generative AI and emerging technologies deliver the greatest value." },
      { title: "Agentic AI Integration", text: "Embed AI agents directly into enterprise workflows and operations." },
      { title: "Model Selection & Architecture", text: "Choose the right models and design robust, scalable AI architectures." },
      { title: "Partnership Enablement", text: "Leverage our technology partner ecosystem to accelerate adoption." },
      { title: "Talent Development", text: "Upskill your teams to work confidently alongside AI." },
      { title: "Compliance & Risk", text: "Adopt AI responsibly with governance, compliance and risk management." },
    ],
  },
  {
    slug: "training-support-capacity-building",
    practice: "digital",
    icon: "GraduationCap",
    title: "Training, Support & Capacity Building",
    short:
      "We equip your teams with the skills, tools, and ongoing support needed to fully adopt and sustain digital systems.",
    headline: "Technology alone is not enough. People need the skills and confidence to use it.",
    intro: [
      "At Britech Solutions, we provide comprehensive training, technical support, and capacity-building services to ensure that our digital solutions are fully adopted, sustainable, and impactful.",
      "We work closely with clients to build internal capacity, reduce dependency on external support, and empower users at all levels to manage and maintain the systems we deliver, with bilingual delivery in English and Kiswahili where needed.",
    ],
    features: [
      { title: "User Training & Onboarding", text: "Tailored on-site or virtual sessions, from basic usage to advanced features." },
      { title: "Documentation & User Manuals", text: "Easy-to-follow guides, video tutorials, and SOPs for long-term knowledge retention." },
      { title: "Helpdesk & Technical Support", text: "Ongoing support via email, phone and ticketing to ensure uninterrupted performance." },
      { title: "Train-the-Trainer Programs", text: "Empower client-side trainers and IT teams to cascade knowledge internally." },
      { title: "Capacity Building Workshops", text: "Strengthen digital skills, data management practices, and change management." },
      { title: "Post-Deployment Support", text: "Maintenance contracts and SLA-driven support for continued optimization." },
    ],
  },
  {
    slug: "enterprise-software-erp-development",
    practice: "digital",
    icon: "Layers",
    title: "Enterprise Software & ERP Development",
    short:
      "Scalable ERP and enterprise solutions that streamline workflows and improve business efficiency.",
    headline: "ERP solutions that are intuitive, fully integrated, highly secure, and scalable.",
    intro: [
      "We specialize in building robust, scalable enterprise software tailored to complex operational needs. From custom business applications to full-scale ERP systems, our solutions streamline workflows, enhance decision-making, and improve organizational efficiency.",
      "We design ERP systems that integrate finance, inventory, procurement, HR, project management, and CRM into a single unified platform, centralizing operations, providing real-time data visibility, and supporting scalable growth.",
    ],
    features: [
      { title: "Unified ERP Platforms", text: "Finance, inventory, procurement, HR, projects and CRM in one system." },
      { title: "Process-driven Design", text: "Built on a deep understanding of business processes and operational challenges." },
      { title: "Seamless Integrations", text: "Connect payment gateways, APIs, GIS platforms and third-party systems." },
      { title: "Agile Delivery", text: "Rapid, adaptive development that responds to your changing needs." },
      { title: "Real-time Visibility", text: "Live dashboards and reporting across every department." },
      { title: "Local Support & Training", text: "On-the-ground support to drive user adoption." },
    ],
  },
  {
    slug: "business-intelligence-services",
    practice: "digital",
    icon: "BarChart3",
    title: "Business Intelligence Services",
    short:
      "Turn raw data into real-time insights with dashboards, analytics, and reporting tools for smarter decisions.",
    headline: "Transform raw data into meaningful, real-time insights.",
    intro: [
      "In a data-driven world, organizations that can quickly analyze and act on information gain a clear competitive advantage. We design and implement dynamic dashboards and BI solutions that transform raw data into meaningful, real-time insights.",
      "Our tools help organizations track KPIs, monitor program outcomes, and inform strategic decision-making across agriculture, health, education, conservation, and finance.",
    ],
    features: [
      { title: "Custom Dashboards", text: "Interactive dashboards in Power BI, Tableau and open-source tools." },
      { title: "Data Integration", text: "Unify ERP, CRM, GIS, mobile apps, Excel and SQL databases into one view." },
      { title: "KPIs & Performance", text: "Define and visualize KPIs for operations, donor reporting, or executive oversight." },
      { title: "Predictive Analytics", text: "Forecast outcomes and identify areas for strategic intervention." },
      { title: "Automated Reporting", text: "Auto-updating dashboards with exportable visuals for regular reviews." },
      { title: "GIS-Enabled Dashboards", text: "Combine spatial and statistical data for field monitoring and planning." },
    ],
  },
  {
    slug: "cybersecurity-it-audit",
    practice: "digital",
    icon: "ShieldCheck",
    title: "Cybersecurity & IT Audit Services",
    short:
      "End-to-end cybersecurity and IT audit services to stay secure, compliant, and resilient against evolving threats.",
    headline: "Safeguarding Digital Ecosystems. Building Trust. Ensuring Resilience.",
    intro: [
      "In today’s hyper-connected digital landscape, cybersecurity is no longer a peripheral IT concern. It is a critical business priority that demands strategic attention, technical expertise, and proactive action.",
      "We serve enterprises, government agencies, NGOs, and development partners across finance, health, agriculture, education, conservation, and governance. Our services meet local and international compliance standards, ensuring your systems are protected, audit-ready, and future-proof.",
    ],
    features: [
      { title: "Penetration Testing (VAPT)", text: "Controlled attack simulations that uncover weaknesses before they are exploited." },
      { title: "Information Security Audits", text: "Audits aligned to ISO 27001, NIST, COBIT and sector-specific requirements." },
      { title: "IT Risk & Compliance", text: "Risk mapping and mitigation aligned with TCRA, GDPR and HIPAA protocols." },
      { title: "Network & Endpoint Security", text: "Firewalls, IDS/IPS and advanced endpoint protection, continuously monitored." },
      { title: "Certified Experts", text: "Leadership certified in CISA, CISSP, PMP and ITIL." },
      { title: "Security Awareness", text: "Equip your people to recognize and respond to modern threats." },
    ],
  },
  {
    slug: "cloud-infrastructure",
    practice: "digital",
    icon: "Cloud",
    title: "Cloud & Infrastructure",
    short: "Cloud architecture and hosting, infrastructure and network planning, backup, resilience and deployment.",
    headline: "Reliable infrastructure for the systems your organization depends on.",
    intro: [
      "We design and run the cloud and on-premise infrastructure that business systems depend on, from architecture and hosting to networks, backup and deployment.",
      "As an accredited .tz domain registrar, Britech hosts domains and accounts on secure, high-performance infrastructure.",
    ],
    features: [
      { title: "Cloud Architecture & Hosting", text: "Cloud and hosted environments designed for the performance, security and cost your systems need." },
      { title: "Infrastructure Planning", text: "On-premise, cloud and hybrid infrastructure planned for scale, performance and resilience." },
      { title: "Backup & Resilience", text: "Backup, recovery and continuity arrangements that keep systems and data available." },
      { title: "Network Architecture", text: "Network design that connects sites, users and systems securely." },
      { title: "DevOps & Deployment", text: "Repeatable deployment and release practices that get software into production reliably." },
    ],
  },
  {
    slug: "digital-strategy-it-consulting",
    practice: "digital",
    icon: "Compass",
    title: "Digital Strategy & IT Consulting",
    short:
      "Align IT investments with business objectives to ensure maximum return and long-term value.",
    headline: "Align IT investments with business objectives for maximum return.",
    intro: [
      "We help organizations harness the power of technology to drive innovation, improve efficiency, and achieve strategic goals.",
      "Our Digital Strategy & IT Consulting services guide companies, institutions, and development partners through their digital transformation journeys, whether starting from scratch or scaling existing systems.",
    ],
    features: [
      { title: "Transformation Roadmaps", text: "Assess digital maturity and build actionable plans to modernize." },
      { title: "Infrastructure Planning", text: "Design on-prem or cloud infrastructure for scale, performance and resilience." },
      { title: "Enterprise Architecture", text: "Structure ecosystems for integration, data flow and scalability." },
      { title: "ERP Advisory & Selection", text: "Process mapping and system evaluation to pick the right ERP." },
      { title: "IT Governance & Policy", text: "Policies, SOPs and data protection frameworks for compliance." },
      { title: "Feasibility & Scoping", text: "Proposal development, ROI analysis and pilots for donor-funded or internal projects." },
    ],
  },
];

export const stats = [
  { value: "8+", label: "Years of growth & innovation" },
  { value: "50+", label: "Clients served" },
  { value: "10+", label: "Engineering projects delivered" },
  { value: "3", label: "Integrated professional practices" },
];

/** "Why partner with Britech?" (web writeup). */
export const highlights = [
  { title: "Multidisciplinary Expertise", text: "Our integrated business model brings together technology, engineering, and advisory capabilities, enabling clients to address interconnected challenges through coordinated solutions.", icon: "Layers" },
  { title: "Innovation with Purpose", text: "We focus on applying appropriate technologies, analytical methods, and engineering solutions to achieve practical improvements rather than pursuing innovation for its own sake.", icon: "Rocket" },
  { title: "Client-Centred Delivery", text: "We develop solutions around our clients’ objectives, operating environments, resource considerations, and long-term priorities.", icon: "Users" },
  { title: "Security, Quality, and Reliability", text: "We integrate security awareness, technical quality, responsible data management, and operational resilience into our approach to solution development and service delivery.", icon: "ShieldCheck" },
  { title: "Local Understanding, Regional Ambition", text: "With our operational base in Tanzania, we combine an understanding of local and regional contexts with professional methodologies and an ambition to serve institutions and enterprises across Africa.", icon: "Globe" },
  { title: "Long-Term Value", text: "We consider sustainability, maintainability, institutional ownership, and measurable outcomes essential components of successful project delivery.", icon: "Sprout" },
];

export const values = [
  { title: "Integrity", text: "We uphold transparency, accountability, ethical conduct, and professional responsibility in our relationships and business practices." },
  { title: "Innovation", text: "We embrace continuous improvement, emerging technologies, and creative problem-solving to address evolving challenges." },
  { title: "Excellence", text: "We pursue high standards of technical quality, service delivery, and professional performance." },
  { title: "Collaboration", text: "We value teamwork, multidisciplinary thinking, knowledge sharing, and long-term partnerships." },
  { title: "Client Commitment", text: "We place client needs, operational realities, and measurable outcomes at the centre of our work." },
  { title: "Sustainability", text: "We promote solutions that create lasting economic, institutional, technological, and environmental value." },
];

/** Who we are, vision, mission, purpose and commitment (web writeup). */
export const about = {
  whoWeAre: [
    "Britech Solutions Ltd is a multidisciplinary technology, engineering, and consulting firm headquartered in Arusha, Tanzania. We provide integrated solutions that enable organisations to navigate complex challenges, improve operational performance, strengthen institutional capabilities, and achieve sustainable growth.",
    "Operating at the intersection of technology, engineering, and strategic advisory, we combine technical expertise, industry knowledge, and innovative thinking to deliver practical, results-oriented solutions tailored to the evolving needs of our clients.",
    "Our capabilities span enterprise digital transformation, software engineering, artificial intelligence, cybersecurity, data-driven decision support, engineering consultancy, institutional strengthening, and strategic business advisory.",
    "We work with businesses, public institutions, development organisations, and strategic partners to translate complex challenges into actionable solutions, helping them modernise operations, optimise resources, strengthen resilience, and unlock new opportunities for growth.",
    "At Britech, we believe that meaningful transformation requires more than technology or technical expertise alone. It requires a clear understanding of organisational priorities, an integrated approach to problem-solving, and a sustained commitment to delivering measurable outcomes.",
  ],
  vision:
    "To become Africa’s most trusted partner in digital transformation, engineering, and strategic advisory, driving innovation, institutional resilience, and sustainable growth by 2030.",
  mission:
    "To deliver innovative, secure, and sustainable technology, engineering, and advisory solutions that transform operations, empower organisations, strengthen institutions, and create measurable value for our clients and communities.",
  purposeTitle: "Transforming complex challenges into sustainable solutions.",
  purpose: [
    "Our purpose is to bridge the gap between emerging technologies, technical expertise, and real-world organizational needs. We seek to enable institutions and enterprises to operate more efficiently, respond effectively to change, make informed decisions, and develop the capabilities required for long-term success.",
    "Through integrated expertise and a commitment to responsible innovation, we aim to contribute to stronger institutions, more competitive businesses, and sustainable development across Africa.",
  ],
  approachTitle: "Integrated Expertise. Practical Solutions. Measurable Impact.",
  approachIntro:
    "We recognise that complex organisational and development challenges rarely exist in isolation. Technology, infrastructure, institutional capacity, financial resources, and operational systems are often interconnected. Our multidisciplinary approach allows us to bring together the appropriate expertise to address these challenges comprehensively.",
  commitmentTitle: "Building Solutions That Create Lasting Value",
  commitment:
    "At Britech Solutions Ltd, our commitment is to deliver professional services and solutions that respond to real organisational needs, meet appropriate technical and quality standards, and support sustainable performance improvement. We approach every engagement with an emphasis on understanding the challenge, applying the right expertise, maintaining professional accountability, and building solutions that remain relevant beyond initial implementation. Through innovation, collaboration, and disciplined execution, we aim to establish enduring partnerships and contribute to stronger, more resilient organisations across Africa.",
  ctaTitle: "Let’s Build What Comes Next",
  ctaLead: "Your challenges deserve integrated expertise and forward-thinking solutions.",
  ctaText:
    "Whether you are modernising enterprise systems, strengthening institutional performance, planning infrastructure investments, or exploring new opportunities for innovation, Britech Solutions Ltd brings together the capabilities to support your transformation journey.",
};

export const partners = [
  { name: "Microsoft", file: "microsoft" },
  { name: "Google", file: "google" },
  { name: "AWS", file: "aws" },
  { name: "Fortinet", file: "fortinet" },
  { name: "Sophos", file: "sophos" },
  { name: "Hewlett Packard Enterprise", file: "hpe" },
  { name: "VMware", file: "vmware" },
  { name: "SAP", file: "sap" },
  { name: "Sage", file: "sage" },
  { name: "Yealink", file: "yealink" },
  { name: "Lenovo", file: "lenovo" },
  { name: "Yas (formerly Tigo)", file: "yas" },
];


/* ------------------------------------------------------------------ */
/* Content adapted from the Figma template (reviewed — methodology    */
/* only; no client names, figures or unverified claims).              */
/* ------------------------------------------------------------------ */

/** How each service is delivered. ERP has no entry yet, so its page omits the section. */
export const serviceProcess: Record<string, { approach: string[]; deliverables: string[] }> = {
  "digital-strategy-it-consulting": {
    approach: [
      "Institutional assessment and stakeholder consultation",
      "Current-state analysis and benchmarking",
      "Future-state design and priority setting",
      "Roadmap development and implementation planning",
    ],
    deliverables: ["Digital transformation strategy", "Technology roadmap", "Implementation plan", "IT governance framework"],
  },
  "mobile-software-development": {
    approach: [
      "Requirements gathering and process mapping",
      "User-centered design and prototyping",
      "Agile development with regular stakeholder reviews",
      "Testing, deployment, and handover",
    ],
    deliverables: [
      "Custom web and mobile applications",
      "API development and integration",
      "System architecture documentation",
      "User training materials",
    ],
  },
  "cybersecurity-it-audit": {
    approach: [
      "Security assessment and vulnerability scanning",
      "Risk identification and prioritization",
      "Remediation planning and implementation support",
      "Continuous monitoring and improvement",
    ],
    deliverables: ["Security assessment report", "Risk mitigation plan", "Security policy framework", "Incident response procedures"],
  },
  "business-intelligence-services": {
    approach: [
      "Data source mapping and quality assessment",
      "Analytics architecture design",
      "Dashboard development and visualization",
      "User training and adoption support",
    ],
    deliverables: ["Interactive BI dashboards", "Predictive analytics models", "Automated reporting", "Data governance framework"],
  },
  "ai-powered-digital-transformation": {
    approach: [
      "Process analysis and automation opportunity identification",
      "Model selection and solution design",
      "Integration with existing systems",
      "Performance monitoring and refinement",
    ],
    deliverables: ["Automation workflows", "AI models and integrations", "Integration APIs", "Model performance reports"],
  },
  "training-support-capacity-building": {
    approach: [
      "Training needs assessment",
      "Curriculum development and materials preparation",
      "Workshop delivery and hands-on practice",
      "Post-training evaluation and follow-up",
    ],
    deliverables: ["Training curriculum", "Workshop materials", "User manuals and guides", "Training evaluation report"],
  },
};

/** Our approach (web writeup), used on the home and About pages. */
export const engagementProcess = [
  { title: "Understand", text: "We begin by understanding our clients’ operating environments, strategic objectives, institutional capabilities, and underlying challenges." },
  { title: "Design", text: "We translate identified needs into structured, technically sound, and context-appropriate solutions supported by sound analysis and practical implementation strategies." },
  { title: "Deliver", text: "We apply disciplined project management, quality assurance, stakeholder engagement, and professional expertise to support effective implementation." },
  { title: "Enable", text: "We prioritise knowledge transfer, user adoption, institutional ownership, and long-term operational sustainability." },
  { title: "Improve", text: "We encourage continuous learning, performance monitoring, and iterative improvement to strengthen outcomes and maximise long-term value." },
];


/** Britech's positioning (company profile), used on the About page. */
export const positioning = [
  "Physical infrastructure, digital infrastructure and business infrastructure. Modern projects rarely fit within one discipline. Britech’s operating model brings engineers, technology professionals, project specialists, data experts and business consultants into coordinated teams, so that technical design, technology and operating requirements are considered together.",
  "Our leadership includes professionals with credentials in project management, cybersecurity, service management and information systems assurance, including PMP, CISA, CISSP and ITIL. Britech’s established digital portfolio spans enterprise systems, mobile applications, data platforms and sector-specific solutions.",
];

export type Industry = {
  slug: string;
  icon: string;
  title: string;
  short: string;
  intro: string;
  challenges: string[];
  /** Only capabilities backed by Britech's services/products. */
  help: string[];
  related: string[]; // service slugs
};

export const industries: Industry[] = [
  {
    slug: "government-public-sector",
    icon: "Landmark",
    title: "Government & Public Institutions",
    short: "Digital public services, institutional systems, infrastructure planning, and capacity development.",
    intro:
      "We work with public institutions to modernize service delivery, strengthen institutional capacity, and improve transparency, in full compliance with Tanzanian laws and ICT regulations.",
    challenges: [
      "Legacy systems and fragmented data",
      "Limited technical capacity and budget constraints",
      "Complex stakeholder coordination",
      "Pressure for better service delivery and transparency",
    ],
    help: [
      "Digital portals, workflows, and records systems",
      "Performance monitoring and reporting dashboards",
      "IT audits, cybersecurity, and governance frameworks",
      "Digital transformation roadmaps and IT policy development",
    ],
    related: ["digital-strategy-it-consulting", "cybersecurity-it-audit", "business-intelligence-services"],
  },
  {
    slug: "agriculture-natural-resources",
    icon: "Sprout",
    title: "Agriculture & Agribusiness",
    short: "Agricultural information systems, operational digitisation, monitoring, traceability, and data intelligence.",
    intro:
      "We build digital tools for agricultural organizations and natural-resource institutions to improve productivity, traceability, and data-driven decision-making.",
    challenges: [
      "Limited access to timely market and field information",
      "Inefficient supply chains and weak traceability",
      "Climate impacts and resource degradation",
      "Need for data-driven decision making",
    ],
    help: [
      "Mobile apps for field officers and farmer engagement",
      "Supply-chain traceability systems",
      "GIS-enabled monitoring of natural resources",
      "Dashboards for programme and production data",
    ],
    related: ["mobile-software-development", "business-intelligence-services", "enterprise-software-erp-development"],
  },
  {
    slug: "healthcare",
    icon: "Stethoscope",
    title: "Healthcare & Life Sciences",
    short: "Health information management, laboratory systems, digital workflows, and operational improvement.",
    intro:
      "We develop digital health solutions that improve patient record-keeping, strengthen health data, and support evidence-based planning.",
    challenges: [
      "Fragmented patient records and data silos",
      "Limited access to care in remote areas",
      "Need for timely, reliable health data",
    ],
    help: [
      "Electronic medical records (EMR)",
      "Mobile health applications",
      "Health data dashboards and reporting",
      "Security and data protection for sensitive records",
    ],
    related: ["mobile-software-development", "business-intelligence-services", "cybersecurity-it-audit"],
  },
  {
    slug: "ngos-development-partners",
    icon: "HeartHandshake",
    title: "International Development & NGOs",
    short: "Programme monitoring, evaluation, institutional strengthening, research, and digital transformation.",
    intro:
      "We support NGOs and donor-funded programmes with technology that improves programme effectiveness, simplifies reporting, and turns field data into evidence.",
    challenges: [
      "Complex reporting requirements across multiple donors",
      "Difficulty tracking results and measuring impact",
      "Fragmented data across implementing partners",
      "Need for real-time visibility into programme performance",
    ],
    help: [
      "Mobile data collection tools",
      "Monitoring & evaluation dashboards and KPI tracking",
      "Data integration and automated donor reporting",
      "Feasibility studies and digital project scoping",
    ],
    related: ["business-intelligence-services", "mobile-software-development", "digital-strategy-it-consulting"],
  },
  {
    slug: "financial-services",
    icon: "Banknote",
    title: "Financial Services & Enterprise",
    short: "Business systems, workflow automation, payment technologies, digital platforms, and operational advisory.",
    intro:
      "We help financial institutions build secure, scalable digital services and stay compliant in the face of evolving threats.",
    challenges: [
      "High cost of serving remote and rural customers",
      "Legacy systems that slow down innovation",
      "Strict regulatory and security requirements",
      "Competition from mobile money and digital-first players",
    ],
    help: [
      "Secure web and mobile applications",
      "Payment gateway and third-party API integration",
      "Penetration testing, IT audits, and compliance",
      "BI dashboards for portfolio and performance tracking",
    ],
    related: ["cybersecurity-it-audit", "mobile-software-development", "business-intelligence-services"],
  },
  {
    slug: "trade-industry-commerce",
    icon: "Store",
    title: "Trade, Industry & Commerce",
    short: "Market intelligence, business platforms, trade facilitation, and competitiveness advisory.",
    intro:
      "We support trade bodies, industry associations and enterprises with market intelligence, business platforms, trade facilitation and competitiveness advisory.",
    challenges: [],
    help: [
      "Market research and trade intelligence",
      "Business platforms and digital services",
      "Trade facilitation",
      "Competitiveness analysis and advisory",
    ],
    related: ["consulting-advisory", "business-intelligence-services", "enterprise-software-erp-development"],
  },
  {
    slug: "infrastructure-built-environment",
    icon: "Building2",
    title: "Infrastructure & Built Environment",
    short: "Engineering consultancy, infrastructure assessment, technical planning, and sustainability advisory.",
    intro:
      "We help clients plan, design and deliver resilient, efficient and sustainable infrastructure and built-environment projects through engineering consultancy, infrastructure assessment, technical planning and sustainability advisory.",
    challenges: [],
    help: [
      "Engineering design and technical consultancy",
      "Infrastructure assessment and asset management",
      "Technical planning and feasibility studies",
      "Environmental and sustainability advisory",
    ],
    related: ["engineering-consultancy", "consulting-advisory", "business-intelligence-services"],
  },
  {
    slug: "education",
    icon: "GraduationCap",
    title: "Education & Capacity Development",
    short: "Digital learning, institutional management, knowledge systems, and professional capacity strengthening.",
    intro:
      "We support educational institutions with technology that improves administration, expands access to learning, and builds digital skills.",
    challenges: [
      "Limited access to quality learning resources",
      "Inefficient administration and data management",
      "Need for distance and blended learning",
    ],
    help: [
      "E-learning platforms",
      "Institution management and ERP systems",
      "Digital skills and capacity-building programmes",
      "Reporting dashboards for administrators",
    ],
    related: ["mobile-software-development", "enterprise-software-erp-development", "training-support-capacity-building"],
  },
  {
    slug: "environment-conservation",
    icon: "TreePine",
    title: "Environment & Conservation",
    short: "GIS monitoring and conservation data.",
    intro:
      "We build GIS-enabled tools that help governments, conservation agencies, and research institutions map assets, monitor resources, and act on reliable data.",
    challenges: [
      "Limited real-time environmental data",
      "Difficulty proving the origin of natural products",
      "Coordinating field teams across large areas",
    ],
    help: [
      "GIS-enabled monitoring of natural resources",
      "GIS-enabled dashboards for field activities",
      "Mobile data collection for field teams",
      "Conservation programme reporting",
    ],
    related: ["business-intelligence-services", "mobile-software-development", "ai-powered-digital-transformation"],
  },
];

/** Options for the contact form “How can we help you?” field. */
export const INQUIRY_SERVICES = [
  "Digital Transformation",
  "Consulting & Advisory",
  "Engineering",
  "Mobile & Software Development",
  "AI-Powered Digital Transformation",
  "Enterprise Software & ERP",
  "Business Intelligence",
  "Cybersecurity & IT Audit",
  "Digital Strategy & IT Consulting",
  "Cloud & Infrastructure",
  "Training & Support",
  "Bulk SMS (Njiwa)",
  "Product demo",
  "Domain & Hosting",
  "Other",
] as const;

type InquiryService = (typeof INQUIRY_SERVICES)[number];

const SERVICE_FOR_SOLUTION: Record<string, InquiryService> = {
  "engineering-consultancy": "Engineering",
  "consulting-advisory": "Consulting & Advisory",
  "cloud-infrastructure": "Cloud & Infrastructure",
  "mobile-software-development": "Mobile & Software Development",
  "ai-powered-digital-transformation": "AI-Powered Digital Transformation",
  "training-support-capacity-building": "Training & Support",
  "enterprise-software-erp-development": "Enterprise Software & ERP",
  "business-intelligence-services": "Business Intelligence",
  "cybersecurity-it-audit": "Cybersecurity & IT Audit",
  "digital-strategy-it-consulting": "Digital Strategy & IT Consulting",
};

/** Link to the contact form with the “How can we help?” option (and optionally a message) pre-filled. */
export function contactHref({ service, message }: { service?: InquiryService; message?: string } = {}) {
  const q = new URLSearchParams();
  if (service) q.set("service", service);
  if (message) q.set("message", message);
  const s = q.toString();
  return s ? `/contact?${s}#form` : "/contact#form";
}

export const contactForSolution = (slug: string) => contactHref({ service: SERVICE_FOR_SOLUTION[slug] });

export const contactForProduct = (p: { slug: string; name: string }) =>
  p.slug === "njiwa"
    ? contactHref({ service: "Bulk SMS (Njiwa)", message: "I’d like to learn more about Njiwa bulk SMS." })
    : contactHref({ service: "Product demo", message: `I’d like a demo of ${p.name}.` });

export const isInquiryService = (v: string | undefined): v is InquiryService =>
  (INQUIRY_SERVICES as readonly string[]).includes(v ?? "");

export const servicesIn = (practice: PracticeSlug) => services.filter((s) => s.practice === practice);

/** Privacy Policy (Britech Solutions Ltd), verbatim from the approved text. */
export type PolicyBlock = { p: string } | { h: string } | { ul: string[] } | { address: string[] };
export const privacyPolicy = {
  "updated": "2026-11-26",
  "sections": [
    {
      "title": "Introduction",
      "blocks": [
        {
          "p": "Britech Solutions Ltd (“Britech,” “the Company,” “we,” “our,” or “us”) is a multidisciplinary technology, engineering, and consulting firm headquartered in Arusha, Tanzania."
        },
        {
          "p": "We recognise that the responsible collection, use, storage, and protection of personal information are fundamental to building trust, maintaining professional integrity, and delivering secure and reliable services."
        },
        {
          "p": "We are committed to processing personal data lawfully, fairly, transparently, and securely in accordance with the Personal Data Protection Act, 2022 (Cap. 44) of Tanzania, its applicable regulations, and other relevant legal obligations."
        },
        {
          "p": "This Privacy Policy explains how we collect, process, use, disclose, retain, and safeguard personal information when individuals interact with our corporate website, communicate with us, engage our professional services, apply for employment, or otherwise establish a business relationship with Britech."
        },
        {
          "p": "This Policy applies to personal data processed in connection with our corporate activities. Individual software platforms, client-managed systems, or specialised services may be governed by additional privacy notices, contractual data protection provisions, or product-specific policies."
        }
      ]
    },
    {
      "title": "Our Role in Personal Data Processing",
      "blocks": [
        {
          "p": "Depending on the nature of our relationship with individuals, clients, and business partners, Britech may act as either a Data Controller or a Data Processor."
        },
        {
          "p": "As a Data Controller, Britech determines the purposes and means of processing personal data collected through its corporate website, business communications, recruitment activities, professional engagements, and internal administrative operations."
        },
        {
          "p": "As a Data Processor, Britech may process personal data on behalf of client organisations when providing software development, managed technology services, cloud solutions, system integration, data management, and related digital services."
        },
        {
          "p": "Where we act as a Data Processor, personal data is handled in accordance with applicable legal requirements, contractual obligations, and the documented instructions of the relevant Data Controller."
        }
      ]
    },
    {
      "title": "Personal Information We Collect",
      "blocks": [
        {
          "p": "We may collect and process personal information relevant to our legitimate business activities and service delivery requirements."
        },
        {
          "p": "Depending on the nature of the interaction, this may include:"
        },
        {
          "h": "Personal and Contact Information"
        },
        {
          "p": "Names, email addresses, telephone numbers, job titles, organisation names, business addresses, and other contact information voluntarily provided through enquiries, registration forms, correspondence, or business engagements."
        },
        {
          "h": "Professional and Employment Information"
        },
        {
          "p": "Curricula vitae, educational qualifications, employment history, professional credentials, references, and other information submitted in connection with recruitment, employment, consultancy, or professional engagements."
        },
        {
          "h": "Business and Contractual Information"
        },
        {
          "p": "Information relating to client enquiries, service agreements, proposals, contractual engagements, supplier relationships, billing, and project-related correspondence."
        },
        {
          "h": "Technical and Website Usage Information"
        },
        {
          "p": "Internet Protocol (IP) addresses, browser characteristics, device information, website interaction data, access logs, cookies, and similar technical information collected where applicable through our website and supporting infrastructure."
        },
        {
          "h": "Project and Service-Related Information"
        },
        {
          "p": "Information supplied by clients or authorised representatives in connection with consulting assignments, engineering projects, software implementation, research activities, technical support, or managed digital services."
        },
        {
          "h": "Additional Information"
        },
        {
          "p": "Other information voluntarily provided to us or reasonably required for specified business purposes, subject to applicable legal requirements."
        },
        {
          "p": "Where sensitive personal data is involved, we apply the additional legal requirements and safeguards relevant to its processing."
        }
      ]
    },
    {
      "title": "How We Collect Personal Data",
      "blocks": [
        {
          "p": "We may obtain personal information through:"
        },
        {
          "ul": [
            "Direct interactions, including emails, telephone calls, meetings, and business correspondence.",
            "Website contact forms, service enquiries, and other online submissions.",
            "Recruitment applications and employment-related processes.",
            "Client onboarding, consultancy assignments, and contractual engagements.",
            "Authorised use of our software platforms and digital services.",
            "Events, professional engagements, and business development activities.",
            "Third parties, business partners, or publicly accessible professional sources where collection is lawful and relevant to legitimate business purposes."
          ]
        },
        {
          "p": "We aim to collect only information that is adequate, relevant, and necessary for the purposes for which it is required."
        }
      ]
    },
    {
      "title": "How We Use Personal Data",
      "blocks": [
        {
          "p": "Britech processes personal information for specified and lawful purposes, including:"
        },
        {
          "ul": [
            "Service Delivery: Responding to enquiries, preparing proposals, managing contractual relationships, implementing projects, and delivering technology, engineering, and consulting services.",
            "Client Relationship Management: Maintaining professional communication, providing customer support, coordinating service delivery, and managing ongoing engagements.",
            "Digital Platform Operations: Supporting the administration, functionality, security, maintenance, and technical performance of digital systems and platforms under our responsibility.",
            "Recruitment and Human Resources: Evaluating applications, administering employment relationships, and fulfilling relevant employment obligations.",
            "Business Administration: Managing financial records, contractual documentation, supplier relationships, internal reporting, and other legitimate administrative requirements.",
            "Security and Risk Management: Protecting our website, information systems, infrastructure, users, and business operations against unauthorised access, misuse, fraud, and cybersecurity threats.",
            "Service Improvement: Evaluating service performance, identifying operational improvements, and enhancing user experience through lawful and proportionate analysis.",
            "Marketing and Communication: Sharing relevant company updates, professional insights, service information, and promotional communications where permitted by law and, where required, with consent.",
            "Regulatory Compliance: Meeting applicable legal, statutory, contractual, and regulatory obligations."
          ]
        },
        {
          "p": "We do not use personal information for purposes incompatible with those communicated at collection unless another lawful basis permits or requires such processing."
        }
      ]
    },
    {
      "title": "Lawful Basis for Processing",
      "blocks": [
        {
          "p": "We process personal data only where there is a valid lawful basis under applicable data protection legislation."
        },
        {
          "p": "Depending on the circumstances, processing may be based on:"
        },
        {
          "ul": [
            "The individual's consent, where required.",
            "The necessity to perform a contract or take requested pre-contractual steps.",
            "Compliance with applicable legal or regulatory obligations.",
            "Legitimate business interests where permitted by law and appropriately balanced against individuals' rights.",
            "Other lawful grounds recognised under applicable legislation."
          ]
        },
        {
          "p": "Where processing relies on consent, individuals may withdraw that consent, subject to applicable legal limitations. Withdrawal does not invalidate processing that was lawful before the withdrawal."
        }
      ]
    },
    {
      "title": "Data Protection and Information Security",
      "blocks": [
        {
          "p": "Britech recognises information security as an essential component of responsible data management and professional service delivery."
        },
        {
          "p": "We seek to apply appropriate technical and organisational safeguards proportionate to the nature, sensitivity, and risks associated with the personal information being processed."
        },
        {
          "p": "These safeguards may include access controls, authentication mechanisms, encryption, secure communications, system monitoring, backup and recovery procedures, vulnerability management, staff confidentiality obligations, and security awareness practices, as appropriate to the relevant systems and services."
        },
        {
          "p": "Access to personal data is restricted according to operational requirements and authorised responsibilities."
        },
        {
          "p": "Although reasonable safeguards are applied, no method of electronic transmission or data storage can guarantee absolute security."
        },
        {
          "p": "Where a personal data security incident occurs, we will assess, contain, investigate, and address the incident and make required notifications in accordance with applicable law."
        }
      ]
    },
    {
      "title": "Data Sharing and Disclosure",
      "blocks": [
        {
          "p": "We do not sell personal information."
        },
        {
          "p": "Personal data may be disclosed to authorised third parties where reasonably necessary and legally permitted, including:"
        },
        {
          "ul": [
            "Technology providers, hosting companies, and other contracted service providers.",
            "Professional advisers, auditors, and consultants acting under appropriate confidentiality obligations.",
            "Business partners or subcontractors involved in authorised service delivery.",
            "Government agencies, regulators, courts, or law enforcement authorities where disclosure is legally required.",
            "Client organisations or authorised representatives where disclosure is consistent with the relevant contractual relationship and applicable law."
          ]
        },
        {
          "p": "Where third parties process personal data on our behalf, we seek to establish appropriate contractual, confidentiality, and security requirements consistent with their responsibilities."
        }
      ]
    },
    {
      "title": "International Data Transfers",
      "blocks": [
        {
          "p": "Britech may engage technology providers, infrastructure services, professional partners, or client organisations operating outside Tanzania."
        },
        {
          "p": "Where such arrangements involve the transfer or processing of personal data outside Tanzania, we will apply the requirements of the Personal Data Protection Act and applicable regulations, including necessary authorisations, permits, and safeguards where required."
        },
        {
          "p": "International transfers will be assessed with regard to the nature of the information, the purpose of processing, the recipient, and the applicable legal requirements."
        }
      ]
    },
    {
      "title": "Data Retention",
      "blocks": [
        {
          "p": "We retain personal information only for as long as reasonably necessary to fulfil the purposes for which it was collected or to comply with applicable legal, regulatory, contractual, accounting, or legitimate dispute-resolution requirements."
        },
        {
          "p": "Retention periods may vary depending on the nature of the information and the relevant business activity."
        },
        {
          "p": "When personal data is no longer required, we take appropriate steps to securely delete, anonymise, or otherwise dispose of it in accordance with applicable requirements."
        },
        {
          "p": "Where Britech processes personal data on behalf of a client, retention and deletion arrangements are also subject to the relevant contractual terms and lawful instructions."
        }
      ]
    },
    {
      "title": "Your Personal Data Rights",
      "blocks": [
        {
          "p": "Subject to applicable law, individuals may have the right to:"
        },
        {
          "ul": [
            "Receive information about the collection and processing of their personal data.",
            "Request access to personal data held about them.",
            "Request correction or updating of inaccurate or incomplete information.",
            "Request deletion, blocking, or restriction of personal data where legally applicable.",
            "Object to certain forms of personal data processing.",
            "Withdraw consent where consent is the applicable processing basis.",
            "Raise concerns or submit complaints regarding the handling of personal information.",
            "Exercise other rights available under applicable data protection legislation."
          ]
        },
        {
          "p": "Requests will be reviewed and addressed in accordance with applicable statutory procedures, timeframes, and limitations."
        },
        {
          "p": "We may request reasonable information to verify the identity and authority of an individual before processing a request."
        }
      ]
    },
    {
      "title": "Cookies and Website Technologies",
      "blocks": [
        {
          "p": "Our website may use cookies and similar technologies to support essential website functionality, security, user experience, and performance analysis."
        },
        {
          "p": "Where applicable, these technologies may collect information about browser settings, device characteristics, and website interactions."
        },
        {
          "p": "Visitors may manage or restrict cookies through their browser settings and any cookie preference controls made available on our website."
        },
        {
          "p": "Where consent is legally required for non-essential cookies or tracking technologies, such technologies will be subject to the applicable consent requirements."
        },
        {
          "p": "Disabling certain cookies may affect the functionality or performance of some website features."
        }
      ]
    },
    {
      "title": "Children's Privacy",
      "blocks": [
        {
          "p": "Our corporate website and professional services are primarily intended for business users, organisations, and individuals engaging with us in a professional capacity."
        },
        {
          "p": "We do not intentionally solicit personal information from children through our general corporate website."
        },
        {
          "p": "Where our services involve the lawful processing of children's personal data on behalf of client organisations, such processing is subject to appropriate legal, contractual, and security safeguards."
        },
        {
          "p": "If we become aware that children's personal information has been collected unlawfully, we will take appropriate corrective action."
        }
      ]
    },
    {
      "title": "Third-Party Websites and Services",
      "blocks": [
        {
          "p": "Our website may contain links to external websites, platforms, or services operated by third parties."
        },
        {
          "p": "These websites and services may maintain their own privacy policies and data processing practices."
        },
        {
          "p": "Britech is not responsible for the privacy practices of independent third-party websites that are outside our control."
        },
        {
          "p": "We encourage visitors to review the applicable privacy notices before providing personal information to external services."
        }
      ]
    },
    {
      "title": "Artificial Intelligence and Automated Processing",
      "blocks": [
        {
          "p": "As part of our digital transformation activities, Britech may develop, integrate, or support artificial intelligence, analytics, and automated processing technologies."
        },
        {
          "p": "Where such technologies involve personal data, processing will be subject to applicable data protection requirements, defined purposes, appropriate safeguards, and relevant contractual obligations."
        },
        {
          "p": "We seek to apply responsible data governance principles, including data minimisation, confidentiality, access restrictions, and appropriate human oversight where relevant."
        },
        {
          "p": "Personal data supplied to Britech for professional or client engagements will not be used to train unrelated third-party AI models without an appropriate lawful basis and necessary authorisation."
        },
        {
          "p": "Where automated processing materially affects individuals' rights or interests, applicable legal protections will be observed."
        }
      ]
    },
    {
      "title": "Data Protection Governance",
      "blocks": [
        {
          "p": "Britech is committed to maintaining appropriate internal responsibilities, procedures, and controls for managing personal information."
        },
        {
          "p": "Our data protection governance approach encompasses accountability, staff awareness, access management, lawful processing, incident response, and periodic review of relevant data handling practices."
        },
        {
          "p": "Where required by law, we designate responsible personnel to oversee data protection matters, coordinate compliance activities, and respond to requests or concerns relating to personal information."
        }
      ]
    },
    {
      "title": "Changes to This Privacy Policy",
      "blocks": [
        {
          "p": "We may periodically review and update this Privacy Policy to reflect changes in applicable legislation, regulatory guidance, business operations, technologies, or data processing activities."
        },
        {
          "p": "The latest version will be published on our official website with an updated revision date."
        },
        {
          "p": "Where material changes require additional notification or consent under applicable law, appropriate measures will be taken."
        }
      ]
    },
    {
      "title": "Contact and Data Protection Enquiries",
      "blocks": [
        {
          "p": "Individuals wishing to request information, exercise their data protection rights, or raise concerns about how their personal information is handled may contact:"
        },
        {
          "address": [
            "Britech Solutions Ltd",
            "Arusha, United Republic of Tanzania",
            "Data Protection Contact: info@britechsolutions.co.tz",
            "Website: https://britechsolutions.co.tz"
          ]
        },
        {
          "p": "Please include sufficient information to enable us to understand and respond to your request. Sensitive personal information should not be included unnecessarily in initial email correspondence."
        }
      ]
    },
    {
      "title": "Regulatory Complaints",
      "blocks": [
        {
          "p": "Individuals who believe that their personal data has been processed in violation of applicable data protection legislation may raise their concerns with Britech or lodge a complaint with the relevant supervisory authority."
        },
        {
          "p": "In Tanzania, the responsible supervisory authority is the Personal Data Protection Commission (PDPC)."
        },
        {
          "p": "Official Website: https://www.pdpc.go.tz"
        }
      ]
    }
  ],
  "closing": [
    "Britech Solutions Ltd",
    "Driven by Innovation, Powered by Technology",
    "Our Commitment: Protecting personal data, respecting privacy rights, and promoting responsible digital innovation."
  ]
};

/** Consent wording for forms (approved text). Bump `version` when the wording or the Privacy Policy changes. */
export const consents = {
  version: "2026-11-26",
  privacy: {
    label: "Privacy Policy Acknowledgement (Required)",
    text: "I confirm that I have read and understood the Britech Solutions Ltd Privacy Policy and acknowledge that my personal data will be collected, processed, and protected in accordance with applicable data protection laws for the purpose of responding to my enquiry or delivering requested services.",
  },
  marketing: {
    label: "Marketing & Communications Consent",
    text: "I voluntarily consent to receiving company news, product and service updates, event invitations, and promotional communications from Britech Solutions Ltd. I understand that I may withdraw my consent or unsubscribe at any time.",
  },
  media: {
    label: "Photography & Video Consent",
    text: "I voluntarily consent to Britech Solutions Ltd using photographs or videos in which I am identifiable for corporate communications, publicity, and promotional purposes, as specified in the applicable media consent notice. I understand that I may withdraw my consent at any time, subject to applicable legal limitations.",
  },
};
