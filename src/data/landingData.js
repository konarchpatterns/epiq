import hrSetupImg from '../assets/services/hr-setup.jpg';
import hrComplianceImg from '../assets/services/hr-compliance.jpg';
import trainingImg from '../assets/services/training.jpg';
import totalItImg from '../assets/services/total-it.jpg';
import healthSafetyImg from '../assets/services/health-safety.jpg';
import recruitmentImg from '../assets/services/recruitment.jpg';

export const CONTACT_INFO = {
  phone: '+91 91068 61069',
  phoneHref: 'tel:+919106861069',
  email: 'info@epiqbs.com',
  emailHref: 'mailto:info@epiqbs.com',
  address: 'Bicon Mall & Fortune Imperia, Rajkot',
  tagline: 'Work together... Grow together',
};

export const SERVICES = [
  {
    id: 'hr-setup',
    slug: 'hr-department-set-up',
    title: 'HR Department Set-up',
    eyebrow: 'PEOPLE & ORGANIZATION',
    shortDesc:
      'Build a structured HR function with policies, processes, and systems for your organisation.',
    heroSubtitle:
      'Establish clear HR policies, role frameworks, onboarding workflows, and performance systems designed for growing businesses across Rajkot and Gujarat.',
    image: hrSetupImg,
    imageAlt: 'Team planning HR processes and organizational workflows on a strategy board',
    iconKey: 'users',
    highlights: [
      'Employee handbooks & HR policy frameworks',
      'Onboarding, appraisal & KPI systems',
      'Role clarity, org charts & HR workflow design',
    ],
    overview: [
      'As your company scales from a founder-led team to 30, 100, or 500+ employees, informal people management creates bottlenecks, confusion around leave and payroll, and high attrition. EPIQ builds a complete, practical HR department tailored to your headcount, industry, and workplace culture.',
      'From drafting employee handbooks and appointment letters to implementing attendance, KRA/KPI appraisals, and exit workflows, we hand over a ready-to-run HR operating system—and train your internal coordinator or manage it alongside you.',
    ],
    metrics: [
      { value: '30 Days', label: 'Typical Full HR Setup' },
      { value: '100%', label: 'Policy & Documentation Coverage' },
      { value: '2x', label: 'Faster Employee Onboarding' },
    ],
    deliverables: [
      {
        title: 'Employee Handbook & Policies',
        desc: 'Leave, attendance, code of conduct, grievance redressal, and workplace policies tailored to your company.',
      },
      {
        title: 'Org Structure & Job Descriptions',
        desc: 'Clear reporting hierarchies, KRA/KPI definitions, and role matrices across every department.',
      },
      {
        title: 'Onboarding & Lifecycle Kits',
        desc: 'Offer letters, appointment contracts, NDA templates, induction checklists, and exit clearance forms.',
      },
      {
        title: 'Attendance & Payroll Structure',
        desc: 'Salary breakups (CTC), shift rules, overtime policies, and monthly payroll processing workflows.',
      },
      {
        title: 'Performance Appraisal System',
        desc: 'Structured quarterly and annual review templates tied to measurable business goals.',
      },
      {
        title: 'HR Team Handover & Training',
        desc: 'Hands-on training for your HR executive or management team so processes run smoothly from day one.',
      },
    ],
    process: [
      { step: '01', title: 'HR Audit & Discovery', desc: 'We review your current team size, roles, payroll habits, and pain points.' },
      { step: '02', title: 'Policy & Org Blueprint', desc: 'We draft tailored HR manuals, org charts, and statutory-aligned contracts.' },
      { step: '03', title: 'System Rollout', desc: 'We implement attendance, onboarding, and appraisal templates across teams.' },
      { step: '04', title: 'Handover & Review', desc: 'We train your staff and conduct 60-day check-ins to refine workflows.' },
    ],
    idealFor: [
      'Growing SMEs & family-run businesses formalizing HR for the first time',
      'Manufacturing plants in Rajkot, Shapar-Veraval, and Metoda',
      'Startups scaling past 20+ employees needing structured policies',
    ],
    faqs: [
      {
        q: 'How long does a complete HR Department Set-up take?',
        a: 'Most organizations go from zero documentation to a fully rolled-out HR system within 3 to 4 weeks, depending on headcount and shift complexity.',
      },
      {
        q: 'Do we need a full-time HR manager before starting?',
        a: 'No. We can set up the entire framework first, and either train your existing admin/accounts team or support you with ongoing HR advisory.',
      },
      {
        q: 'Are the policies compliant with Gujarat labour laws?',
        a: 'Yes—every policy, appointment letter, and leave rule is aligned with applicable Gujarat Shops & Establishments or Factory Act norms.',
      },
    ],
  },
  {
    id: 'hr-compliance',
    slug: 'hr-statutory-compliance',
    title: 'HR Statutory Compliance',
    eyebrow: 'REGULATORY & LABOUR LAW',
    shortDesc:
      'Stay compliant with labour laws, PF, ESI, and statutory filings so you can focus on running the business.',
    heroSubtitle:
      'Accurate monthly PF, ESIC, PT, LWF filings, statutory registers, and labour-law audit readiness—protecting your business from penalties and inspection risks.',
    image: hrComplianceImg,
    imageAlt: 'Compliance specialist reviewing and signing statutory regulatory documents',
    iconKey: 'shield-check',
    highlights: [
      'Monthly PF, ESIC, PT & Labour Welfare filings',
      'Factory Act, Shops & Establishments compliance',
      'Audit readiness, registers & statutory advisory',
    ],
    overview: [
      'Missed statutory due dates, mismatched ECR challans, or incomplete muster rolls can trigger heavy interest, penalties, and legal notices. EPIQ takes complete ownership of your monthly, half-yearly, and annual labour-law compliances.',
      'Our Rajkot compliance specialists handle EPFO, ESIC, Professional Tax, Labour Welfare Fund, CLRA contractor compliance, and Factory Act registers with transparent monthly reporting so you always stay inspection-ready.',
    ],
    metrics: [
      { value: 'Zero', label: 'Late-Filing Penalties' },
      { value: '100%', label: 'On-Time Monthly Challans' },
      { value: '24/7', label: 'Inspection & Audit Support' },
    ],
    deliverables: [
      {
        title: 'EPF & ESIC Management',
        desc: 'New UAN/ESIC registrations, monthly ECR generation, KYC updates, and claim/transfer assistance.',
      },
      {
        title: 'PT & Labour Welfare Fund',
        desc: 'Accurate state Professional Tax deductions, challan payments, and half-yearly LWF returns.',
      },
      {
        title: 'Statutory Registers & Muster Rolls',
        desc: 'Up-to-date wage, attendance, leave, overtime, and deduction registers in prescribed statutory formats.',
      },
      {
        title: 'Factory & Shops Act Filings',
        desc: 'License renewals, annual returns, display notices, and contractor (CLRA) compliance tracking.',
      },
      {
        title: 'Bonus, Gratuity & Minimum Wages',
        desc: 'Accurate calculations aligned with current Gujarat minimum wage notifications and statutory acts.',
      },
      {
        title: 'Inspection & Notice Handling',
        desc: 'End-to-end representation and documentation support during labour department or PF/ESIC inspections.',
      },
    ],
    process: [
      { step: '01', title: 'Compliance Health Check', desc: 'We audit past filings, registrations, and employee records to spot gaps.' },
      { step: '02', title: 'Data & Calendar Setup', desc: 'We align payroll inputs with a strict monthly statutory filing schedule.' },
      { step: '03', title: 'Monthly Filings & Registers', desc: 'Challans, returns, and registers are filed and archived before deadlines.' },
      { step: '04', title: 'Audit & Advisory', desc: 'Ongoing updates on wage revisions and labour-code changes.' },
    ],
    idealFor: [
      'Factories, engineering units, and warehouses with 10 to 500+ workers',
      'Multi-location offices and retail/service businesses in Gujarat',
      'Companies employing contract labour requiring CLRA compliance',
    ],
    faqs: [
      {
        q: 'Can you take over existing PF and ESIC accounts?',
        a: 'Yes. We seamlessly take over existing EPFO/ESIC portals, reconcile any pending discrepancies, and manage monthly filings going forward.',
      },
      {
        q: 'Do you handle contractor labour (CLRA) compliance as well?',
        a: 'Yes, we verify contractor licenses, monthly PF/ESIC challans, and principal employer registers to keep you fully protected.',
      },
      {
        q: 'How do we receive proof of monthly filings?',
        a: 'Every month you receive a consolidated compliance pack with paid challans, ECR copies, and updated statutory registers.',
      },
    ],
  },
  {
    id: 'training-development',
    slug: 'training-and-development',
    title: 'Training & Development',
    eyebrow: 'CAPABILITY & LEADERSHIP',
    shortDesc:
      'Skill-building programs and workshops that improve team performance and leadership.',
    heroSubtitle:
      'Practical, interactive corporate workshops designed to elevate communication, supervisory leadership, productivity, and workplace culture.',
    image: trainingImg,
    imageAlt: 'Corporate trainer leading an interactive workshop session with team members',
    iconKey: 'graduation-cap',
    highlights: [
      'Leadership & supervisory effectiveness workshops',
      'Soft skills, communication & workplace productivity',
      'Role-specific capability building programs',
    ],
    overview: [
      'Technology and processes only deliver results when your people have the mindset and skills to execute them. Generic lecture-style seminars rarely change daily behaviour on the shop floor or in the office.',
      'EPIQ designs activity-driven, bilingual (English/Gujarati/Hindi) training workshops tailored to your real workplace challenges—helping supervisors lead better, sales and support teams communicate clearly, and employees take stronger ownership.',
    ],
    metrics: [
      { value: '50+', label: 'Custom Training Modules' },
      { value: '95%', label: 'Participant Engagement Score' },
      { value: '30-Day', label: 'Post-Workshop Follow-up' },
    ],
    deliverables: [
      {
        title: 'Supervisory & Leadership Skills',
        desc: 'Delegation, conflict resolution, shift accountability, and coaching skills for first-time and mid-level managers.',
      },
      {
        title: 'Communication & Teamwork',
        desc: 'Cross-department collaboration, active listening, and professional workplace etiquette.',
      },
      {
        title: 'Time & Productivity Mastery',
        desc: 'Prioritization frameworks, goal tracking, and reducing operational rework.',
      },
      {
        title: 'Sales & Customer Excellence',
        desc: 'Consultative pitching, objection handling, and client retention habits for B2B and B2C teams.',
      },
      {
        title: 'POSH & Workplace Ethics',
        desc: 'Mandatory awareness sessions for employees and Internal Committee (IC) orientation.',
      },
      {
        title: 'Pre & Post Skill Assessments',
        desc: 'Measurable feedback reports showing skill progression and recommended next steps.',
      },
    ],
    process: [
      { step: '01', title: 'Training Needs Analysis', desc: 'We interview managers to identify real skill gaps and behavioural goals.' },
      { step: '02', title: 'Custom Curriculum', desc: 'We tailor case studies, role-plays, and language to your team profile.' },
      { step: '03', title: 'Interactive Delivery', desc: 'On-site or off-site workshops filled with practical exercises.' },
      { step: '04', title: 'Impact Review', desc: 'Feedback summaries and 30-day reinforcement check-ins with leadership.' },
    ],
    idealFor: [
      'Manufacturing supervisors and plant floor team leads',
      'Growing sales, customer support, and admin teams',
      'Organizations building a second line of leadership',
    ],
    faqs: [
      {
        q: 'Can workshops be conducted at our factory or office in Rajkot?',
        a: 'Yes! We conduct on-site sessions at your premises across Rajkot and Gujarat, or arrange external conference venues when preferred.',
      },
      {
        q: 'Are sessions available in Gujarati and Hindi as well as English?',
        a: 'Yes, our trainers fluently deliver in Gujarati, Hindi, and English depending on your audience.',
      },
      {
        q: 'What is the ideal batch size for a workshop?',
        a: 'For maximum hands-on participation, we recommend 15 to 30 participants per batch.',
      },
    ],
  },
  {
    id: 'total-it',
    slug: 'total-it-solution',
    title: 'Total IT Solution',
    eyebrow: 'INFRASTRUCTURE & SUPPORT',
    shortDesc:
      'End-to-end IT support, infrastructure, software, networking, and digital tools for modern workplaces.',
    heroSubtitle:
      'Reliable IT infrastructure, network security, hardware procurement, cloud tools, and proactive AMC support so your business never slows down.',
    image: totalItImg,
    imageAlt: 'Enterprise server racks and structured high-speed network cabling',
    iconKey: 'monitor',
    highlights: [
      'Managed IT support, AMC & network security',
      'Hardware procurement, server & cloud setup',
      'Business software, email & collaboration tools',
    ],
    overview: [
      'Downtime, slow Wi-Fi, unbacked-up accounting data, and scattered IT vendors cost businesses hours of lost productivity every week. EPIQ acts as your single-point IT partner—designing, securing, and maintaining your entire technology stack.',
      'Whether you are setting up a new office floor, upgrading servers and firewalls, migrating to Microsoft 365 / Google Workspace, or seeking a dependable Annual Maintenance Contract (AMC) in Rajkot, our engineers deliver fast, accountable support.',
    ],
    metrics: [
      { value: '99.9%', label: 'Target Network Uptime' },
      { value: '< 2 Hr', label: 'Local On-Site Response' },
      { value: '360°', label: 'Endpoint & Backup Security' },
    ],
    deliverables: [
      {
        title: 'IT Annual Maintenance (AMC)',
        desc: 'Proactive preventive maintenance, remote helpdesk, and rapid on-site troubleshooting for desktops & laptops.',
      },
      {
        title: 'Networking & Wi-Fi Architecture',
        desc: 'Structured LAN cabling, enterprise routers, switches, and seamless multi-floor office Wi-Fi coverage.',
      },
      {
        title: 'Cybersecurity & Automated Backups',
        desc: 'Next-gen firewalls, endpoint antivirus, ransomware protection, and scheduled cloud/NAS data backups.',
      },
      {
        title: 'Servers & Cloud Workspace',
        desc: 'On-premise server deployment, Tally/ERP hosting, Microsoft 365, and Google Workspace administration.',
      },
      {
        title: 'CCTV, Biometric & Access Control',
        desc: 'Integrated attendance biometrics, IP surveillance cameras, and door-access security systems.',
      },
      {
        title: 'Hardware & Licensing Procurement',
        desc: 'Genuine commercial laptops, workstations, printers, UPS systems, and licensed business software.',
      },
    ],
    process: [
      { step: '01', title: 'IT Infrastructure Audit', desc: 'We inspect existing hardware, cabling, security, and backup health.' },
      { step: '02', title: 'Architecture & Quote', desc: 'Clear upgrade or AMC roadmap with transparent, vendor-neutral pricing.' },
      { step: '03', title: 'Deployment & Migration', desc: 'Zero-disruption installation, email migration, and security hardening.' },
      { step: '04', title: 'Proactive Monitoring', desc: 'Ongoing support desk, patching, and quarterly health reports.' },
    ],
    idealFor: [
      'Offices, corporate headquarters, and showrooms in Rajkot',
      'Factories needing reliable ERP/Tally connectivity and CCTV',
      'Businesses upgrading from ad-hoc freelancers to a structured IT AMC',
    ],
    faqs: [
      {
        q: 'Do you provide both remote and on-site IT support?',
        a: 'Yes. Most software and configuration issues are resolved remotely within minutes, while hardware or network issues receive rapid on-site support in Rajkot.',
      },
      {
        q: 'Can you help protect our Tally and company data from ransomware?',
        a: 'Absolutely. We implement firewall rules, endpoint security, user-access controls, and automated encrypted off-site/NAS backups.',
      },
      {
        q: 'Do you supply genuine laptops and networking hardware?',
        a: 'Yes, we source commercial-grade hardware with official manufacturer warranties and handle complete setup.',
      },
    ],
  },
  {
    id: 'health-safety',
    slug: 'health-and-safety',
    title: 'Health & Safety',
    eyebrow: 'EHS & WORKPLACE PROTECTION',
    shortDesc:
      'Workplace safety frameworks, audits, and compliance support to protect your people and operations.',
    heroSubtitle:
      'Proactive EHS audits, hazard control, fire safety preparedness, and statutory safety documentation to safeguard your workforce and facilities.',
    image: healthSafetyImg,
    imageAlt: 'Safety engineer wearing hard hat, protective eyewear, and high-visibility vest inspecting equipment',
    iconKey: 'plus-circle',
    highlights: [
      'EHS audits, hazard identification & risk control',
      'Fire safety, emergency drills & safety training',
      'Compliance documentation & inspection readiness',
    ],
    overview: [
      'A single workplace accident or fire hazard can endanger lives, halt plant operations, and damage your company’s reputation. Strong Environmental, Health & Safety (EHS) practices protect your people while reducing absenteeism and insurance liabilities.',
      'EPIQ conducts thorough on-site safety audits across factories, warehouses, and offices—identifying electrical, mechanical, chemical, and ergonomic risks and helping your team implement practical, compliant safety systems.',
    ],
    metrics: [
      { value: '100%', label: 'Checklist-Driven EHS Audits' },
      { value: 'Zero', label: 'Avoidable Hazard Blindspots' },
      { value: 'Full', label: 'Emergency Drill Readiness' },
    ],
    deliverables: [
      {
        title: 'Workplace Safety & EHS Audits',
        desc: 'Comprehensive floor-by-floor inspections covering machine guarding, electrical safety, and PPE usage.',
      },
      {
        title: 'HIRA & Risk Assessment',
        desc: 'Hazard Identification and Risk Assessment matrices with prioritized corrective action plans.',
      },
      {
        title: 'Fire Safety & Mock Drills',
        desc: 'Extinguisher audits, evacuation route mapping, assembly-point planning, and live emergency mock drills.',
      },
      {
        title: 'Safety SOPs & Signage',
        desc: 'Visual multilingual safety posters, machine operating SOPs, and lock-out/tag-out (LOTO) procedures.',
      },
      {
        title: 'Worker Safety Training & First Aid',
        desc: 'Hands-on PPE awareness, safe material handling, and workplace first-aid readiness sessions.',
      },
      {
        title: 'Incident Reporting & Safety Committee',
        desc: 'Near-miss tracking logs, root-cause investigation templates, and Safety Committee setup.',
      },
    ],
    process: [
      { step: '01', title: 'On-Site Walkthrough', desc: 'Our safety specialist inspects machinery, exits, electrical panels, and storage.' },
      { step: '02', title: 'Gap & Risk Report', desc: 'Photo-backed audit report ranking high, medium, and low-priority fixes.' },
      { step: '03', title: 'SOPs, Training & Drills', desc: 'We implement signage, train staff, and conduct evacuation drills.' },
      { step: '04', title: 'Periodic Safety Reviews', desc: 'Quarterly follow-up audits to maintain safe daily habits.' },
    ],
    idealFor: [
      'Foundries, CNC/engineering units, and manufacturing plants',
      'Warehouses, logistics hubs, and cold-storage facilities',
      'Commercial offices and multi-storey workplaces',
    ],
    faqs: [
      {
        q: 'What does a typical workplace safety audit cover?',
        a: 'It covers machine guarding, electrical panels, fire extinguishers & hydrants, emergency exits, PPE compliance, chemical storage, and ergonomics.',
      },
      {
        q: 'Do you conduct fire mock drills for factory staff?',
        a: 'Yes, we plan and supervise realistic evacuation and extinguisher-handling drills with clear post-drill improvement notes.',
      },
      {
        q: 'Can you help us prepare for client or statutory safety inspections?',
        a: 'Yes. We organize all required safety logs, inspection records, and corrective-action proofs ahead of audits.',
      },
    ],
  },
  {
    id: 'recruitment',
    slug: 'recruitment-service',
    title: 'Recruitment Service',
    eyebrow: 'TALENT ACQUISITION',
    shortDesc:
      'Find the right talent for your roles with our focused hiring support across industries and skill levels.',
    heroSubtitle:
      'Fast, vetted hiring for technical, operational, accounts, sales, and leadership positions—matched to your culture and budget in Gujarat.',
    image: recruitmentImg,
    imageAlt: 'Hiring manager shaking hands with a newly selected candidate during a team interview',
    iconKey: 'user-search',
    highlights: [
      'End-to-end candidate sourcing & screening',
      'Technical, operational & leadership hiring',
      'Fast turnaround tailored for Gujarat enterprises',
    ],
    overview: [
      'Posting a job online often floods your inbox with hundreds of irrelevant resumes while your critical role stays vacant for months. EPIQ takes the noise out of hiring by sourcing, screening, and shortlisting candidates who genuinely fit your role and salary band.',
      'With deep local networks across Rajkot, Ahmedabad, Morbi, and Jamnagar, we help you close entry-level, skilled technical, accounts, HR, sales, and plant leadership positions quickly—with post-joining follow-up to ensure smooth retention.',
    ],
    metrics: [
      { value: '5–7 Days', label: 'First Qualified Shortlist' },
      { value: '3x', label: 'Higher Interview-to-Hire Ratio' },
      { value: '90-Day', label: 'Replacement Guarantee' },
    ],
    deliverables: [
      {
        title: 'Role Profiling & JD Crafting',
        desc: 'Benchmarking compensation, must-have skills, and cultural fit before launching the search.',
      },
      {
        title: 'Multi-Channel Sourcing',
        desc: 'Active headhunting, local talent networks, job portals, and curated industry databases.',
      },
      {
        title: 'Structured Pre-Screening',
        desc: 'Telephonic and technical/role-fit screening so you only interview genuinely qualified candidates.',
      },
      {
        title: 'Interview Coordination',
        desc: 'Scheduling, candidate briefing, and feedback loops to keep hiring momentum high.',
      },
      {
        title: 'Offer Negotiation & Joining',
        desc: 'Salary expectation alignment, notice-period tracking, and warm pre-joining engagement.',
      },
      {
        title: 'Bulk & Campus Hiring Drives',
        desc: 'Dedicated recruitment drives for expanding plants, sales teams, and seasonal operations.',
      },
    ],
    process: [
      { step: '01', title: 'Role & Budget Intake', desc: 'We align on exact skills, experience, location, and CTC range.' },
      { step: '02', title: 'Targeted Search & Screening', desc: 'We source and evaluate candidates against your scorecard.' },
      { step: '03', title: 'Curated Shortlist & Interviews', desc: 'You receive 3–5 vetted profiles per role with assessment notes.' },
      { step: '04', title: 'Offer & 90-Day Support', desc: 'We support offer acceptance, onboarding, and replacement protection.' },
    ],
    idealFor: [
      'Companies hiring engineers, production supervisors, and QA specialists',
      'Growing offices needing accountants, sales executives, and coordinators',
      'Enterprises filling confidential mid-to-senior management roles',
    ],
    faqs: [
      {
        q: 'How soon do we receive shortlisted profiles?',
        a: 'For most operational, accounts, sales, and engineering roles, we share the first curated shortlist within 5 to 7 working days.',
      },
      {
        q: 'Do you offer a replacement guarantee if a candidate leaves early?',
        a: 'Yes, we provide a standard replacement window if a placed candidate exits within the agreed guarantee period.',
      },
      {
        q: 'What industries do you recruit for?',
        a: 'We serve manufacturing, engineering, IT, healthcare, retail, construction, FMCG, and professional services across Gujarat.',
      },
    ],
  },
];

export const WHY_PILLARS = [
  {
    id: 'one-partner',
    title: 'One Trusted Partner',
    description: 'HR, IT, safety, and insurance under one roof.',
    iconKey: 'handshake',
  },
  {
    id: 'local-presence',
    title: 'Local Presence in Rajkot',
    description:
      'Two office locations to get responsive, face-to-face support when you need it.',
    iconKey: 'map-pin',
  },
  {
    id: 'compliance-first',
    title: 'Compliance First',
    description:
      'Statutory HR compliance and safety practices that keep your business protected.',
    iconKey: 'shield',
  },
  {
    id: 'growth-oriented',
    title: 'Growth Oriented',
    description: 'Scalable solutions for startups and growing companies.',
    iconKey: 'trending-up',
  },
];

export const TESTIMONIALS = [
  {
    id: 'ketan',
    name: 'Ketan Shah',
    role: 'Operations Head',
    quote:
      'EPIQ has been a reliable partner for our HR compliance and recruitment needs. Their team is professional, responsive, and truly understands business requirements.',
    rating: 5,
    avatarKey: 'ketan',
  },
  {
    id: 'riya',
    name: 'Riya Mehta',
    role: 'HR Manager',
    quote:
      'The IT support and compliance guidance from EPIQ have really helped us streamline our operations. Highly recommended for growing businesses.',
    rating: 5,
    avatarKey: 'riya',
  },
  {
    id: 'amit',
    name: 'Amit Desai',
    role: 'Business Owner',
    quote:
      'A great team to work with! From training programs to statutory compliance, EPIQ delivers practical and effective solutions with a personal touch.',
    rating: 5,
    avatarKey: 'amit',
  },
  {
    id: 'neha',
    name: 'Neha Patel',
    role: 'Director, Manufacturing',
    quote:
      'Setting up our entire HR department and workplace safety audits with EPIQ saved us months of effort. Their Rajkot team is always just a call away.',
    rating: 5,
    avatarKey: 'riya',
  },
  {
    id: 'vikram',
    name: 'Vikram Joshi',
    role: 'Plant Head',
    quote:
      'Having HR statutory filings, safety compliance, and IT maintenance under one roof simplified vendor management for our expanding facility.',
    rating: 5,
    avatarKey: 'ketan',
  },
  {
    id: 'sanjay',
    name: 'Sanjay Mehta',
    role: 'Managing Partner',
    quote:
      'Their recruitment and employee training workshops transformed how our mid-level managers lead teams across daily operations.',
    rating: 5,
    avatarKey: 'amit',
  },
];
