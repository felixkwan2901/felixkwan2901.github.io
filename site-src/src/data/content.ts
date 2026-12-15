/**
 * EVERYTHING ABOUT FELIX - edit this file to update the website.
 *
 * Projects, jobs, study, awards, certificates and volunteer work. The pages
 * only lay this out; no page has its own facts. Keep it true: no invented
 * numbers, clients or quotes.
 */

export type Link = { label: string; href: string }

export type Project = {
  id: string
  title: string
  /** Small label above the title. */
  kind: string
  /** Phone filter. */
  cat: 'data' | 'consulting' | 'apps'
  /** One line on the card: the result. */
  result: string
  image: string
  alt: string
  /** object-position for the crop. */
  pos?: string
  meta: string
  body: string
  before?: string
  after?: string
  shots?: { src: string; alt: string; cap: string }[]
  points: string[]
  tech: string[]
  links?: Link[]
}

export const PROJECTS: Project[] = [
  {
    id: 'operations-dashboard',
    title: 'Cassidy Davies Operations Dashboard',
    kind: 'Dashboard',
    cat: 'data',
    result: 'Cut a two-day report to under an hour.',
    image: '/ops-dashboard-sample.webp',
    alt: 'Operations dashboard with job cards, overall margin and a job list, shown with sample data',
    pos: 'left top',
    meta: 'Cassidy Davies Electrical, internship, in daily use',
    before: 'Job reports exported and rebuilt by hand. Two days.',
    after: 'Job data loads by itself. Under an hour.',
    body: 'Built during my Business Systems Analyst internship. The office used to export and rebuild job reports by hand. The dashboard pulls the job data automatically and shows every active job’s cost, margin and claim status in one place.',
    points: [
      'Job directory with cost vs quote, gross profit per hour and margin trend for every active job.',
      'Flags jobs that are over budget or losing margin, so managers see problems early.',
      'Automated data pipeline cut a two-day reporting cycle to under an hour.',
      'Installs as a phone app for managers on the go.',
    ],
    tech: ['React', 'Node.js', 'Cloudflare Workers', 'Excel', 'PWA'],
  },
  {
    id: 'tableau',
    title: 'NZ Road Safety in Tableau',
    kind: 'Data story',
    cat: 'data',
    result: '25 years of NZ road-injury data in one live dashboard.',
    image: '/tableau-road-safety.webp',
    alt: 'Tableau map of serious road injury rates by New Zealand region',
    meta: 'Tableau Public, data visualisation and storytelling',
    body: 'Two self-directed Tableau projects that use data to tell a story. Each one starts from a single question, cleans and shapes the data, then walks the viewer to the answer.',
    shots: [
      {
        src: '/tableau-unspoken-shift.webp',
        alt: 'Line chart of how couples met, 1993 to 2017, with meeting online rising sharply after 2011',
        cap: 'The Unspoken Shift: how couples meet, 1993 to 2017',
      },
    ],
    points: [
      'NZ Road Safety Analytics: serious-injury counts adjusted for population, so regions and years compare fairly from 2000 to 2024.',
      'The Unspoken Shift: how our closest human connections moved into the digital world.',
      'Each dashboard answers one clear question instead of showing a wall of numbers.',
      'Both are published on Tableau Public and open live on this site.',
    ],
    tech: ['Tableau', 'Tableau Public', 'Data cleaning', 'Data storytelling'],
    links: [
      { label: 'Open NZ Road Safety', href: '/apps/roadsafety/' },
      { label: 'Open The Unspoken Shift', href: '/apps/digitalshift/' },
    ],
  },
  {
    id: 'fuel50',
    title: 'Fuel50: AI-Era SaaS Pricing',
    kind: 'Consulting',
    cat: 'consulting',
    result: 'Led the team that recommended a new pricing model to the client.',
    image: '/fuel50-cover.webp',
    alt: 'Report cover: Designing a Future-Ready Pricing Model for Fuel50, UC Virtual Internship 2026',
    meta: 'UC Virtual Internship 2026, consultant and team lead',
    body: 'I led a team consulting for Fuel50, a New Zealand HR-technology company, on how its software pricing should change as AI features become a core part of the product.',
    points: [
      'Researched how HR-tech and SaaS companies price AI features.',
      'Compared pricing models for AI use, from per-seat to usage-based and hybrid, and assessed the commercial risk.',
      'Presented a recommended pricing strategy to the Fuel50 team.',
    ],
    tech: ['SaaS pricing', 'Market research', 'Competitor analysis', 'Team leadership'],
  },
  {
    id: 'syft',
    title: 'Syft: China Market Entry',
    kind: 'Consulting',
    cat: 'consulting',
    result: 'Market-entry recommendations presented to the Syft team.',
    image: '/syft-cover.webp',
    alt: 'Syft Technologies project cover with a trace-gas analyser',
    meta: 'UC Global Impact Industry Project, consultant, Jul – Oct 2026',
    body: 'I worked as a consultant with Syft Technologies, a Christchurch company that makes real-time trace-gas analysers, to assess and plan its entry into the Chinese market.',
    points: [
      'Researched the Chinese market, competitors and customer segments for Syft’s instruments.',
      'Assessed the entry options, with the risks and requirements of each.',
      'Wrote the report and presented market-entry recommendations to the Syft team.',
    ],
    tech: ['Market research', 'Competitor analysis', 'Market-entry strategy', 'Client presentation'],
  },
  {
    id: 'global-leadership',
    title: 'UC Global Leadership',
    kind: 'Leadership',
    cat: 'consulting',
    result: 'Six months working with diverse teams and local organisations.',
    image: '/impact.webp',
    alt: 'Four students presenting Indonesia on a screen at the University of Canterbury',
    meta: 'University of Canterbury, Apr – Oct 2026',
    body: 'A six-month programme at the University of Canterbury. I worked with diverse teams and local organisations, and built skills in leading and communicating across cultures.',
    points: [
      'Supported Christchurch City Council events.',
      'Helped international students settle into New Zealand.',
      'Built intercultural communication and leadership skills.',
    ],
    tech: ['Leadership', 'Intercultural communication', 'Event support', 'Teamwork'],
  },
  {
    id: 'cde-field',
    title: 'CDE Field',
    kind: 'App prototype',
    cat: 'apps',
    result: 'Site progress reaches the office without calls or paperwork.',
    image: '/cde-field-cover.svg',
    alt: 'CDE Field, an on-site task progress app for electricians',
    meta: 'Cassidy Davies Electrical, prototype, installable web app',
    before: 'Phone calls and end-of-day paperwork.',
    after: 'Progress shows on the office job page straight away.',
    body: 'A companion to the operations dashboard. Electricians pick their name, see their jobs and record progress from their phone. The office sees it on the job page straight away.',
    points: [
      'Two views: “I’m on site” for the crew and “I’m managing” for supervisors.',
      'Progress writes to the same data store the dashboard reads.',
      'Installs on a phone with no app store needed.',
    ],
    tech: ['React', 'Vite', 'PWA', 'Cloudflare KV'],
  },
  {
    id: 'deloitte-appathon',
    title: 'Deloitte x ServiceNow Appathon',
    kind: '24-hour build',
    cat: 'apps',
    result: 'From problem to working prototype in 24 hours.',
    image: '/deloitte.webp',
    alt: 'Students and Deloitte staff at the end of the appathon',
    meta: 'UC Student Appathon, team of 3, 24 hours',
    body: 'A live brief from Te Rūnanga o Ngāi Tahu: an online-safety app for rangatahi (young people), grounded in culture. Our team of three went from the problem to a working prototype on the ServiceNow platform in 24 hours.',
    points: [
      'Chose the features that mattered most, so we could finish a working demo in time.',
      'Designed and built the prototype together on ServiceNow.',
      'Pitched the solution to Deloitte mentors and the judging panel.',
    ],
    tech: ['ServiceNow', 'Prototyping', 'Teamwork', 'Pitching'],
  },
  {
    id: 'diam-dan-percaya',
    title: 'diam.dan.percaya',
    kind: 'Automation, live',
    cat: 'apps',
    result: '365 posts archived, published automatically every day.',
    image: '/diam-dan-percaya-cover.webp',
    alt: 'A fan of quote cards from the diam.dan.percaya Instagram account',
    meta: 'Personal project, @diam.dan.percaya, live',
    body: 'An Instagram account that shares Bible verses and short reminders every day, and posts by itself. I write a week of content as plain text. Python designs every post and Reel, and GitHub Actions publishes them at the right time. The name means “be still and trust”.',
    points: [
      'A scheduled job checks every 15 minutes and posts whatever is due through the Instagram API.',
      'A log stops double posts, and anything more than six hours late is skipped.',
      'Web archive: 365 posts and 13 Reels on a 3D photo sphere you can drag and zoom.',
      'Roti Hidup (“Bread of Life”): tap the loaf to break it and get a verse for the day.',
      'Stand Firm: a tower-defence game. Place the Shield of Faith and the Sword of the Spirit to hold the road through twenty waves.',
    ],
    tech: ['Python', 'Pillow', 'GitHub Actions', 'Instagram Graph API', 'JavaScript', 'Canvas'],
    links: [
      { label: 'Open the archive', href: '/diam.dan.percaya/' },
      { label: 'Play Roti Hidup', href: '/diam.dan.percaya/roti.html' },
      { label: 'Play Stand Firm', href: '/diam.dan.percaya/stand-firm.html' },
      { label: 'Instagram', href: 'https://www.instagram.com/diam.dan.percaya/' },
    ],
  },
]

export type Job = { role: string; company: string; place: string; dates: string; note: string; points: string[] }

export const JOBS: Job[] = [
  {
    role: 'Business Systems Analyst Intern',
    company: 'Cassidy Davies Electrical',
    place: 'Christchurch',
    dates: 'Jul 2026 – Present',
    note: 'Current',
    points: [
      'Cut a two-day manual export to 30–60 minutes with a Node.js data pipeline.',
      'Built the live operations dashboard for job costs, margins and claims.',
      'Moved the system and its data to company-owned accounts and wrote the guides.',
    ],
  },
  {
    role: 'Pharmacy Assistant',
    company: 'Chemist Warehouse',
    place: 'Northwood, Christchurch',
    dates: 'Nov 2025 – Present',
    note: 'Current',
    points: [
      'Receive stock, check inventory and enter POS data.',
      'Check that prices and labels match the system.',
      'Help customers with product and price questions.',
    ],
  },
  {
    role: 'Tuakana, Evaluation and Student Insight',
    company: 'University of Canterbury',
    place: 'Christchurch',
    dates: 'Apr – Oct 2026',
    note: '2026',
    points: [
      'Mentored international students through study, social and cultural change.',
      'Organised student events with university staff and support teams.',
    ],
  },
  {
    role: 'Assistant Manager',
    company: 'CV. Multi Sarana',
    place: 'Bandung, Indonesia',
    dates: 'Jan 2022 – Jul 2025',
    note: 'Family business',
    points: [
      'Managed online marketplace listings, prices and stock records.',
      'Worked with suppliers in China, Korea and Germany.',
    ],
  },
  {
    role: 'Insurance Staff, promoted to Business Partner',
    company: 'Allianz Life Indonesia',
    place: 'Bandung, Indonesia',
    dates: 'Feb 2020 – Jan 2022',
    note: 'Promoted',
    points: [
      'Managed client data and policies, then led two staff.',
      'Won a performance award trip to Shenzhen, China.',
    ],
  },
  {
    role: 'Marketing Officer',
    company: 'Chitose International',
    place: 'Cimahi, Indonesia',
    dates: 'May 2017 – Feb 2020',
    note: 'Marketing',
    points: [
      'Ran government sales events across several provinces and met targets.',
      'Helped government clients use e‑catalogue buying systems.',
    ],
  },
]

export type Study = { degree: string; school: string; dates: string; tag: string; note: string }

export const STUDY: Study[] = [
  {
    degree: 'Master of Business Information Systems, major in Business Analytics',
    school: 'University of Canterbury, Christchurch',
    dates: 'Jul 2025 – Nov 2026',
    tag: 'Distinction, GPA 7.25 / 9',
    note: 'Graduating April 2027. Client work with Syft Technologies and Fuel50, and the UC Global Leadership Programme.',
  },
  {
    degree: 'Master’s Degree in Management',
    school: 'BINUS University, Jakarta',
    dates: 'Aug 2018 – Mar 2020',
    tag: 'GPA 3.7 / 4',
    note: 'First author of “E-HRM: Pain or Gain for HRM Effectiveness”, a peer-reviewed study in Jurnal TAM (2019).',
  },
  {
    degree: 'Bachelor of Management',
    school: 'Universitas Katolik Parahyangan, Bandung',
    dates: '2012 – 2016',
    tag: 'Completed',
    note: 'My first business degree, before I started in marketing.',
  },
]

export type Award = { place: string; medal: 1 | 2; title: string; host: string; when: string; text: string; tags: string[] }

export const AWARDS: Award[] = [
  {
    place: '1st place',
    medal: 1,
    title: 'UC Trading Competition',
    host: 'UC Business & Investment Society with CMC Markets',
    when: '2025',
    text: 'Grew a simulated $100,000 portfolio to $680,000 with research, risk management and diversification.',
    tags: ['Risk management', 'Technical analysis', 'Research'],
  },
  {
    place: '1st place',
    medal: 1,
    title: 'Tiger Brokers NZ Sim-Trading',
    host: 'Tiger Brokers New Zealand with NZCSA',
    when: 'Sep – Oct 2025',
    text: 'Finished first in a nationwide competition for tertiary students, trading on real market data.',
    tags: ['Nationwide', 'Trading strategy'],
  },
  {
    place: '2nd place',
    medal: 2,
    title: 'Tiger University Investment Challenge',
    host: 'Tiger Brokers New Zealand',
    when: '2026',
    text: 'Second place and a NZ$1,000 prize.',
    tags: ['NZ$1,000 prize', 'Investment'],
  },
]

export type Certificate = { name: string; by: string; when: string; mark?: string; href?: string }

export const CERTIFICATES: Certificate[] = [
  { name: 'AI Business Professional', by: 'Microsoft Certified', when: 'Sep 2026', mark: '/tools/_microsoft-mark.svg', href: 'https://learn.microsoft.com/en-gb/users/felixpratamajayakwan-1763/credentials/2fc04a36ff2e98e7' },
  { name: 'McKinsey Forward Program', by: 'McKinsey & Company', when: 'Jun 2026' },
  { name: 'Investment Foundations', by: 'CFA Institute', when: 'Feb 2026', href: 'https://credentials.cfainstitute.org/8e1d405c-8854-46fe-ab7e-a9fa85a0623a' },
  { name: 'Finance Accelerator', by: 'AmplifyME', when: 'Oct 2025', href: 'https://my.amplifyme.com/certificate/6e1d297e-3c0b-4a1e-ac88-bcd9b6d4500c' },
  { name: 'Data Platform Foundations Associate', by: 'Oracle', when: 'Aug 2025', mark: '/tools/_oracle.svg', href: 'https://catalog-education.oracle.com/ords/certview/sharebadge?id=A48425F22FD50BED4E32BA55E671C653432A985E348DA639FE42F495CB8FEADA' },
  { name: 'Fire Warden', by: '', when: 'Dec 2026' },
  { name: 'First Aid Level 1', by: 'Hato Hone St John', when: '' },
]

export type Volunteer = { role: string; org: string; when: string; text: string; image: string; alt: string; pos?: string; href?: string }

export const VOLUNTEER: Volunteer[] = [
  {
    role: 'Team Leader, pre-event promotion',
    org: 'Passport to Ōtautahi, Asian Family Services',
    when: '2026',
    text: 'Led promotion for a multicultural wellbeing festival for almost 600 people.',
    image: '/img/passport-otautahi.webp',
    alt: 'Volunteers in pink shirts at the Passport to Ōtautahi festival',
    href: 'https://www.linkedin.com/feed/update/urn:li:activity:7505438509651058688/',
  },
  {
    role: 'Multimedia Team Leader',
    org: 'IFGF Christchurch',
    when: 'Jan 2026 – Present',
    text: 'Lead the AV team, schedule and train volunteers, and make visuals for live services.',
    image: '/img/multimedia.webp',
    alt: 'Felix working at a computer during an event',
  },
  {
    role: 'Branch Out volunteer',
    org: 'Student Volunteer Army',
    when: 'Jul 2025 – Present',
    text: 'Gardening and maintenance at Mairehau School.',
    image: '/img/sva.webp',
    alt: 'Student Volunteer Army volunteers in high-visibility vests',
    pos: '50% 35%',
  },
  {
    role: 'Event crew',
    org: 'Super Round Rugby',
    when: '23 Apr 2026',
    text: 'Helped with crowd safety, access and pack-down at the Crusaders vs Waratahs event.',
    image: '/img/rugby.webp',
    alt: 'Event crew in high-visibility vests in Christchurch',
    pos: '50% 60%',
  },
]
