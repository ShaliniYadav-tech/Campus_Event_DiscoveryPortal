export const INITIAL_USERS = [
  // Students
  {
    id: 'std-1',
    name: 'Aarav Sharma',
    email: 'aarav.sharma@campus.edu',
    role: 'student',
    department: 'Computer Science & Engineering',
    studentId: 'CS2023049',
    year: '3rd Year',
    interests: ['Technical', 'Hackathon', 'AI/ML', 'Robotics'],
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
    verificationStatus: 'verified'
  },
  {
    id: 'std-2',
    name: 'Ananya Patel',
    email: 'ananya.p@campus.edu',
    role: 'student',
    department: 'Electronics & Communication',
    studentId: 'EC2023012',
    year: '2nd Year',
    interests: ['Workshop', 'Seminar', 'Cultural'],
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    verificationStatus: 'verified'
  },
  {
    id: 'std-3',
    name: 'Rohan Verma',
    email: 'rohan.v@campus.edu',
    role: 'student',
    department: 'Mechanical Engineering',
    studentId: 'ME2022088',
    year: '4th Year',
    interests: ['Sports', 'Robotics', 'Competition'],
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    verificationStatus: 'verified'
  },
  {
    id: 'std-4',
    name: 'Priya Sundaram',
    email: 'priya.s@campus.edu',
    role: 'student',
    department: 'Information Technology',
    studentId: 'IT2024015',
    year: '1st Year',
    interests: ['Coding', 'Hackathon', 'Cultural'],
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    verificationStatus: 'verified'
  },

  // Organizers
  {
    id: 'org-1',
    name: 'Tech Club & IEEE Student Chapter',
    email: 'techclub@campus.edu',
    role: 'organizer',
    department: 'Computer Science & Engineering',
    organizationName: 'IEEE & Tech Council',
    avatar: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=150&auto=format&fit=crop&q=80',
    verificationStatus: 'verified'
  },
  {
    id: 'org-2',
    name: 'E-Cell & Entrepreneurship Society',
    email: 'ecell@campus.edu',
    role: 'organizer',
    department: 'Management & Innovation',
    organizationName: 'Campus E-Cell',
    avatar: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=150&auto=format&fit=crop&q=80',
    verificationStatus: 'verified'
  },
  {
    id: 'org-3',
    name: 'Cultural & Performing Arts Council',
    email: 'cultural@campus.edu',
    role: 'organizer',
    department: 'Student Welfare Office',
    organizationName: 'SPIC MACAY & Cultural Wing',
    avatar: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=150&auto=format&fit=crop&q=80',
    verificationStatus: 'verified'
  },
  {
    id: 'org-4',
    name: 'Campus Robotics & AI Lab',
    email: 'robotics@campus.edu',
    role: 'organizer',
    department: 'Mechatronics Dept',
    organizationName: 'Robotics Society',
    avatar: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=150&auto=format&fit=crop&q=80',
    verificationStatus: 'verified'
  },
  {
    id: 'org-5',
    name: 'Sports Authority & Athletics Club',
    email: 'sports@campus.edu',
    role: 'organizer',
    department: 'Physical Education Dept',
    organizationName: 'Campus Sports Council',
    avatar: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=150&auto=format&fit=crop&q=80',
    verificationStatus: 'pending' // Demo pending verification
  },

  // Admin
  {
    id: 'adm-1',
    name: 'Dr. Rajesh Sharma (Dean Student Affairs)',
    email: 'admin@campus.edu',
    role: 'admin',
    department: 'Office of Student Welfare & Administration',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
    verificationStatus: 'verified'
  }
];

export const INITIAL_EVENTS = [
  {
    id: 'evt-101',
    title: 'HackCampus 2026: 24-Hour Inter-College Hackathon',
    description: 'Build innovative real-world solutions for Smart Campus, Healthcare, FinTech, and AI Sustainability. Cash prizes worth ₹1,50,000, mentorship sessions, sponsor goodies, and fast-track internship opps!',
    category: 'Hackathon',
    organizerId: 'org-1',
    organizerName: 'Tech Club & IEEE Student Chapter',
    date: '2026-08-28',
    startTime: '09:00 AM',
    endTime: '09:00 AM (Next Day)',
    venue: 'Main Auditorium & Innovation Lab',
    eligibility: 'All B.Tech, M.Tech, and MCA students',
    capacity: 200,
    registeredCount: 164,
    registrationDeadline: '2026-08-25',
    banner: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&auto=format&fit=crop&q=80',
    status: 'Published',
    featured: true,
    popular: true,
    agenda: [
      { time: '09:00 AM', activity: 'Registration & Welcome Keynote' },
      { time: '10:30 AM', activity: 'Hackathon Kickoff & Problem Statements Released' },
      { time: '01:00 PM', activity: 'Lunch & Mentor Round 1' },
      { time: '08:00 PM', activity: 'Mid-Way Evaluation & Midnight Pizza Party' },
      { time: '07:00 AM (Day 2)', activity: 'Code Freeze & Pitch Preparation' },
      { time: '09:00 AM (Day 2)', activity: 'Grand Jury Demo & Prize Ceremony' }
    ],
    rules: [
      'Teams of 2 to 4 members allowed.',
      'All code must be written during the 24-hour hackathon period.',
      'Plagiarism or pre-built complete apps will lead to instant disqualification.',
      'College ID card mandatory for physical entry.'
    ],
    contactInfo: 'techclub@campus.edu | +91 98765 43210'
  },
  {
    id: 'evt-102',
    title: 'Generative AI & LLM Engineering Masterclass',
    description: 'Hands-on workshop exploring LangChain, LlamaIndex, RAG architectures, and fine-tuning open source models. Bring your laptops with Python installed.',
    category: 'Workshop',
    organizerId: 'org-1',
    organizerName: 'Tech Club & IEEE Student Chapter',
    date: '2026-08-20',
    startTime: '02:00 PM',
    endTime: '05:30 PM',
    venue: 'CS Seminar Hall 3, Block B',
    eligibility: 'Open to all students with basic Python knowledge',
    capacity: 100,
    registeredCount: 88,
    registrationDeadline: '2026-08-19',
    banner: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?w=800&auto=format&fit=crop&q=80',
    status: 'Published',
    featured: true,
    popular: true,
    agenda: [
      { time: '02:00 PM', activity: 'Introduction to Transformers & LLM Fundamentals' },
      { time: '03:00 PM', activity: 'Building RAG Pipelines with Vector DBs' },
      { time: '04:30 PM', activity: 'Deploying AI Assistants & Q&A Session' }
    ],
    rules: [
      'Laptops required with Python 3.10+ installed.',
      'Pre-requisite GitHub code repository link sent via email upon registration.'
    ],
    contactInfo: 'ai-workshop@campus.edu'
  },
  {
    id: 'evt-103',
    title: 'Navrang 2026: Annual Inter-Department Cultural Fest',
    description: 'A vibrant evening celebrating music, classical & hip-hop dance performances, theatrical plays, fashion show, and battle of the bands. Join us for campus’s biggest night!',
    category: 'Cultural',
    organizerId: 'org-3',
    organizerName: 'Cultural & Performing Arts Council',
    date: '2026-09-05',
    startTime: '05:00 PM',
    endTime: '10:00 PM',
    venue: 'Open Air Amphitheatre',
    eligibility: 'All students, faculty, and alumni',
    capacity: 1500,
    registeredCount: 1120,
    registrationDeadline: '2026-09-04',
    banner: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&auto=format&fit=crop&q=80',
    status: 'Published',
    featured: true,
    popular: true,
    agenda: [
      { time: '05:00 PM', activity: 'Inaugural Lamp Lighting & Classical Vocal' },
      { time: '06:00 PM', activity: 'Group Dance Competition Finals' },
      { time: '07:30 PM', activity: 'Ethno-Fusion Fashion Show' },
      { time: '08:45 PM', activity: 'Pro-Nite: Live Rock Band Performance' }
    ],
    rules: [
      'Valid student ID required at entry gates.',
      'No external visitors permitted without prior administrative pass.'
    ],
    contactInfo: 'cultural-fest@campus.edu'
  },
  {
    id: 'evt-104',
    title: 'Venture Builder Summit: Pitch Your Startup Idea',
    description: 'Present your business idea in front of top venture capitalists and seed angel investors. Seed grant pool of ₹5,00,000 for top 3 winning campus startups!',
    category: 'Seminar',
    organizerId: 'org-2',
    organizerName: 'E-Cell & Entrepreneurship Society',
    date: '2026-09-12',
    startTime: '10:00 AM',
    endTime: '04:00 PM',
    venue: 'Management Studies Auditorium',
    eligibility: 'All registered campus student startups and innovators',
    capacity: 150,
    registeredCount: 94,
    registrationDeadline: '2026-09-10',
    banner: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800&auto=format&fit=crop&q=80',
    status: 'Published',
    featured: false,
    popular: true,
    agenda: [
      { time: '10:00 AM', activity: 'Keynote speech: From Campus Project to Series A' },
      { time: '11:15 AM', activity: 'Pitching Round 1 (5 mins pitch + 3 mins Q&A)' },
      { time: '01:30 PM', activity: 'Networking Lunch with Investors' },
      { time: '03:00 PM', activity: 'Final Pitch Off & Seed Funding Announcement' }
    ],
    rules: [
      'Pitch deck max 10 slides in PDF format.',
      'Working prototype or MVP earns extra jury points.'
    ],
    contactInfo: 'ecell@campus.edu'
  },
  {
    id: 'evt-105',
    title: 'Autonomous Drone Racing & Bot Wars Expo',
    description: 'Watch high-speed FPV drone racing and combat robot battles designed by robotics enthusiasts. Technical exhibitions and hands-on piloting simulator!',
    category: 'Robotics',
    organizerId: 'org-4',
    organizerName: 'Campus Robotics & AI Lab',
    date: '2026-09-18',
    startTime: '11:00 AM',
    endTime: '05:00 PM',
    venue: 'Indoor Sports Complex & Outdoor Arena',
    eligibility: 'Open to all departments',
    capacity: 500,
    registeredCount: 340,
    registrationDeadline: '2026-09-16',
    banner: 'https://images.unsplash.com/photo-1527977966376-1c8408f9f108?w=800&auto=format&fit=crop&q=80',
    status: 'Published',
    featured: true,
    popular: false,
    agenda: [
      { time: '11:00 AM', activity: 'Exhibition Stall Walkthrough' },
      { time: '01:00 PM', activity: 'Lightweight Robot Combat Championship' },
      { time: '03:30 PM', activity: 'FPV Drone Obstacle Circuit Racing' }
    ],
    rules: [
      'Safety goggles mandatory inside bot arena boundary.',
      'All radio transmitters must comply with 2.4GHz ISM band rules.'
    ],
    contactInfo: 'robotics@campus.edu'
  },
  {
    id: 'evt-106',
    title: 'Campus CodeStorm: Competitive Programming Clash',
    description: 'Test your algorithms, data structures, and problem-solving speed in an intense 3-hour speed coding match on HackerRank.',
    category: 'Competition',
    organizerId: 'org-1',
    organizerName: 'Tech Club & IEEE Student Chapter',
    date: '2026-09-02',
    startTime: '04:00 PM',
    endTime: '07:00 PM',
    venue: 'Central Computer Center - Lab 1 & 2',
    eligibility: 'All students enrolled in UG/PG programs',
    capacity: 120,
    registeredCount: 115,
    registrationDeadline: '2026-09-01',
    banner: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&auto=format&fit=crop&q=80',
    status: 'Published',
    featured: false,
    popular: true,
    agenda: [
      { time: '04:00 PM', activity: 'Platform Check & System Allocation' },
      { time: '04:15 PM', activity: 'CodeStorm Contest Begins (6 Problems)' },
      { time: '07:15 PM', activity: 'Leaderboard Unveiling & Prize Ceremony' }
    ],
    rules: [
      'Allowed languages: C++, Java, Python, Rust, Go.',
      'Plagiarism monitoring enabled via automated MOSS checks.'
    ],
    contactInfo: 'codestorm@campus.edu'
  },
  {
    id: 'evt-107',
    title: 'Annual Inter-College Sports Meet 2026',
    description: 'Track and field events, football championship, basketball 3v3, badminton, table tennis, and chess matches. Showcase your sportsmanship and win departmental trophies.',
    category: 'Sports',
    organizerId: 'org-5',
    organizerName: 'Sports Authority & Athletics Club',
    date: '2026-09-22',
    startTime: '08:00 AM',
    endTime: '06:00 PM',
    venue: 'University Athletic Stadium & Sports Complex',
    eligibility: 'Verified university students with athletic clearance',
    capacity: 800,
    registeredCount: 430,
    registrationDeadline: '2026-09-19',
    banner: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&auto=format&fit=crop&q=80',
    status: 'Published',
    featured: false,
    popular: true,
    agenda: [
      { time: '08:00 AM', activity: 'Athletes March Past & Oath Taking' },
      { time: '09:00 AM', activity: '100m Sprint & Track Event Heats' },
      { time: '02:00 PM', activity: 'Football & Basketball Finals' },
      { time: '05:00 PM', activity: 'Trophy Distribution' }
    ],
    rules: [
      'Proper sports kit and non-marking shoes compulsory.',
      'Physical fitness self-declaration required.'
    ],
    contactInfo: 'sports@campus.edu'
  },
  {
    id: 'evt-108',
    title: 'FrameIt: National Campus Photography & Short Film Expo',
    description: 'Theme: "Life in Motion". Submit your raw camera photography or 3-minute short films. Workshops by renowned visual storytellers and camera gear demo.',
    category: 'Club Activity',
    organizerId: 'org-3',
    organizerName: 'Cultural & Performing Arts Council',
    date: '2026-09-26',
    startTime: '10:00 AM',
    endTime: '04:00 PM',
    venue: 'Central Library Art Gallery & Media Lab',
    eligibility: 'All amateur student photographers & filmmakers',
    capacity: 150,
    registeredCount: 76,
    registrationDeadline: '2026-09-24',
    banner: 'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=800&auto=format&fit=crop&q=80',
    status: 'Published',
    featured: false,
    popular: false,
    agenda: [
      { time: '10:00 AM', activity: 'Exhibition Gallery Opening' },
      { time: '11:30 AM', activity: 'Color Grading & Cinematography Masterclass' },
      { time: '03:00 PM', activity: 'Short Film Screenings & Jury Q&A' }
    ],
    rules: [
      'Submissions must contain original EXIF metadata.',
      'Short films must be under 3 minutes with English subtitles.'
    ],
    contactInfo: 'frameit@campus.edu'
  },
  {
    id: 'evt-109',
    title: 'CyberSecurity & Ethical Hacking Bootcamp',
    description: 'Learn capture-the-flag (CTF) fundamentals, network packet analysis, vulnerability management, and web app security from industry security analysts.',
    category: 'Technical',
    organizerId: 'org-1',
    organizerName: 'Tech Club & IEEE Student Chapter',
    date: '2026-08-30',
    startTime: '10:00 AM',
    endTime: '03:00 PM',
    venue: 'IT Block - Cyber Security Lab',
    eligibility: 'CS / IT / ECE Students',
    capacity: 80,
    registeredCount: 78,
    registrationDeadline: '2026-08-29',
    banner: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&auto=format&fit=crop&q=80',
    status: 'Published',
    featured: false,
    popular: true,
    agenda: [
      { time: '10:00 AM', activity: 'Network Penetration Testing Overview' },
      { time: '12:00 PM', activity: 'Web Vulnerabilities (OWASP Top 10)' },
      { time: '01:30 PM', activity: 'Mini Live CTF Challenge' }
    ],
    rules: [
      'Ethical guidelines agreement signature required at check-in.',
      'Kali Linux VM or Docker environment recommended.'
    ],
    contactInfo: 'cybersec@campus.edu'
  },
  {
    id: 'evt-110',
    title: 'Global Career & Overseas Higher Education Fair',
    description: 'Interact with representatives from 30+ top global universities, GRE/GMAT coaches, and scholarship advisors for MS/MBA higher studies planning.',
    category: 'Seminar',
    organizerId: 'org-2',
    organizerName: 'E-Cell & Entrepreneurship Society',
    date: '2026-10-02',
    startTime: '09:30 AM',
    endTime: '04:30 PM',
    venue: 'Convention Center Grand Hall',
    eligibility: 'Pre-final and Final year students of all streams',
    capacity: 600,
    registeredCount: 310,
    registrationDeadline: '2026-10-01',
    banner: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&auto=format&fit=crop&q=80',
    status: 'Published',
    featured: false,
    popular: false,
    agenda: [
      { time: '09:30 AM', activity: 'University Booths Open for 1-on-1 Counseling' },
      { time: '11:00 AM', activity: 'SOP & LOR Writing Workshop' },
      { time: '02:00 PM', activity: 'Full-ride Scholarship Guidance Panel' }
    ],
    rules: [
      'Bring printed copies of your resume & academic marksheets.'
    ],
    contactInfo: 'career-fair@campus.edu'
  }
];

export const INITIAL_REGISTRATIONS = [
  {
    id: 'reg-101',
    eventId: 'evt-101',
    eventTitle: 'HackCampus 2026: 24-Hour Inter-College Hackathon',
    eventDate: '2026-08-28',
    eventVenue: 'Main Auditorium & Innovation Lab',
    studentId: 'std-1',
    studentName: 'Aarav Sharma',
    studentEmail: 'aarav.sharma@campus.edu',
    studentDept: 'Computer Science & Engineering',
    registrationDate: '2026-08-10',
    status: 'Confirmed',
    attendanceStatus: 'Attended',
    checkInTime: '2026-08-28 08:45 AM',
    qrCodeToken: 'QR-HACK-2026-CS2023049'
  },
  {
    id: 'reg-102',
    eventId: 'evt-102',
    eventTitle: 'Generative AI & LLM Engineering Masterclass',
    eventDate: '2026-08-20',
    eventVenue: 'CS Seminar Hall 3, Block B',
    studentId: 'std-1',
    studentName: 'Aarav Sharma',
    studentEmail: 'aarav.sharma@campus.edu',
    studentDept: 'Computer Science & Engineering',
    registrationDate: '2026-08-11',
    status: 'Confirmed',
    attendanceStatus: 'Registered',
    checkInTime: null,
    qrCodeToken: 'QR-AI-2026-CS2023049'
  },
  {
    id: 'reg-103',
    eventId: 'evt-103',
    eventTitle: 'Navrang 2026: Annual Inter-Department Cultural Fest',
    eventDate: '2026-09-05',
    eventVenue: 'Open Air Amphitheatre',
    studentId: 'std-2',
    studentName: 'Ananya Patel',
    studentEmail: 'ananya.p@campus.edu',
    studentDept: 'Electronics & Communication',
    registrationDate: '2026-08-09',
    status: 'Confirmed',
    attendanceStatus: 'Registered',
    checkInTime: null,
    qrCodeToken: 'QR-NAV-2026-EC2023012'
  },
  {
    id: 'reg-104',
    eventId: 'evt-106',
    eventTitle: 'Campus CodeStorm: Competitive Programming Clash',
    eventDate: '2026-09-02',
    eventVenue: 'Central Computer Center - Lab 1 & 2',
    studentId: 'std-4',
    studentName: 'Priya Sundaram',
    studentEmail: 'priya.s@campus.edu',
    studentDept: 'Information Technology',
    registrationDate: '2026-08-11',
    status: 'Confirmed',
    attendanceStatus: 'Attended',
    checkInTime: '2026-09-02 03:50 PM',
    qrCodeToken: 'QR-CODE-2026-IT2024015'
  }
];

export const INITIAL_NOTIFICATIONS = [
  {
    id: 'notif-1',
    userId: 'std-1',
    title: 'Registration Confirmed! 🎉',
    message: 'You have successfully registered for Generative AI & LLM Engineering Masterclass. Your QR check-in pass is ready.',
    type: 'Registration',
    read: false,
    createdAt: '2026-08-11T10:30:00.000Z'
  },
  {
    id: 'notif-2',
    userId: 'std-1',
    title: 'Upcoming Event Reminder ⏰',
    message: 'Generative AI & LLM Engineering Masterclass starts tomorrow at 02:00 PM at CS Seminar Hall 3.',
    type: 'Reminder',
    read: false,
    createdAt: '2026-08-11T12:00:00.000Z'
  },
  {
    id: 'notif-3',
    userId: 'std-1',
    title: 'Venue Change Update 📍',
    message: 'HackCampus 2026 briefing room moved to Main Auditorium Ground Floor.',
    type: 'Schedule update',
    read: true,
    createdAt: '2026-08-10T16:20:00.000Z'
  },
  {
    id: 'notif-4',
    userId: 'org-1',
    title: 'New Event Approved by Admin ✅',
    message: 'Your submitted event "Generative AI & LLM Engineering Masterclass" has been reviewed and published by Dr. Rajesh Sharma.',
    type: 'Announcement',
    read: false,
    createdAt: '2026-08-10T09:15:00.000Z'
  }
];

export const INITIAL_ANNOUNCEMENTS = [
  {
    id: 'anc-1',
    eventId: 'evt-101',
    eventTitle: 'HackCampus 2026: 24-Hour Inter-College Hackathon',
    organizerName: 'Tech Club & IEEE Student Chapter',
    title: 'Important: Bring your physical college ID cards & extension cords',
    message: 'All registered participants are requested to report by 08:30 AM sharply. Extension boards for hardware rigs will be provided, but keeping one handy is recommended.',
    sentAt: '2026-08-11T14:00:00.000Z',
    targetAudience: 'All Registered HackCampus Participants'
  }
];

export const INITIAL_CAMPUS_ANALYTICS = {
  totalStudents: 3420,
  totalOrganizers: 24,
  totalEvents: 48,
  totalRegistrations: 4890,
  averageAttendanceRate: 78.4,
  pendingOrganizerApprovals: 2,
  pendingEventModerations: 3,
  departmentBreakdown: [
    { department: 'Computer Science', registrations: 1840, events: 16 },
    { department: 'Electronics & Comm', registrations: 980, events: 10 },
    { department: 'Information Tech', registrations: 850, events: 8 },
    { department: 'Mechanical Engg', registrations: 540, events: 6 },
    { department: 'Management & Biotech', registrations: 680, events: 8 }
  ],
  categoryBreakdown: [
    { category: 'Technical', count: 18 },
    { category: 'Workshop', count: 12 },
    { category: 'Cultural', count: 7 },
    { category: 'Hackathon', count: 4 },
    { category: 'Sports', count: 4 },
    { category: 'Seminar', count: 3 }
  ],
  monthlyRegistrationTrend: [
    { month: 'Jan', registrations: 540, attendance: 410 },
    { month: 'Feb', registrations: 720, attendance: 580 },
    { month: 'Mar', registrations: 910, attendance: 750 },
    { month: 'Apr', registrations: 640, attendance: 510 },
    { month: 'May', registrations: 320, attendance: 290 },
    { month: 'Jun', registrations: 210, attendance: 180 },
    { month: 'Jul', registrations: 680, attendance: 540 },
    { month: 'Aug', registrations: 1120, attendance: 890 }
  ]
};
