/**
 * ============================================================================
 * NSS TECHO – MSU BARODA: CENTRAL EDITABLE CONTENT & LOGO CONFIGURATION
 * ============================================================================
 * Update this single file to replace:
 *   1. Official NSS Techo & MSU Baroda logo file paths
 *   2. Organization intro, vision, mission, and editable statistics
 *   3. Team members (Faculty Coordinator, Programme Officer, Student Coordinators, Volunteers)
 *   4. Activities, Events, Gallery items, and Contact placeholders
 * ============================================================================
 */

export const SITE_IMAGES = {
  heroCampus: '/assets/aistudio/MSUPHOTO_37740805.png',
  heroVolunteering: '/src/assets/images/hero_nss_volunteering_1797589518774.jpg',
  treePlantation: '/src/assets/images/activity_tree_plantation_1797589516920.jpg',
  cleanlinessDrive: '/src/assets/images/activity_cleanliness_drive_1797589517931.jpg',
  educationOutreach: '/src/assets/images/activity_education_outreach_1797589519463.jpg',
  bloodHealthCamp: '/src/assets/images/activity_blood_health_camp_1797589519949.jpg',
  ruralNssCamp: '/src/assets/images/event_rural_nss_camp_1797589516918.jpg',
} as const;

export interface LogoConfig {
  /**
   * Place your exact logo files inside `/public/logos/` and set the path here,
   * e.g. '/logos/nss-techo-logo.png' or '/logos/msu-baroda-logo.png'.
   * Leave as null to display the clearly marked placeholder slot.
   */
  nssTechoLogoUrl: string | null;
  msuBarodaLogoUrl: string | null;
  nssTechoAlt: string;
  msuBarodaAlt: string;
}

export const LOGO_CONFIG: LogoConfig = {
  nssTechoLogoUrl: '/assets/aistudio/NSS_Techo_Logo_7a714e89.png',
  msuBarodaLogoUrl: '/assets/aistudio/MSU_Logo.jpg_844ad42c.jpeg',
  nssTechoAlt: 'NSS Techo Official Logo',
  msuBarodaAlt: 'The Maharaja Sayajirao University of Baroda Official Logo',
};

export const SITE_INFO = {
  unitName: 'NSS Techo',
  universityName: 'The Maharaja Sayajirao University of Baroda',
  universityShort: 'MSU Baroda',
  location: 'Vadodara, Gujarat, India',
  motto: 'Not Me, But You',
  heroSubheading: 'Empowering Youth Through Community Service',
  heroDescription:
    'The National Service Scheme (NSS) unit of Faculty of Technology and Engineering at The Maharaja Sayajirao University of Baroda, uniting students for purposeful civic engagement, sustainable action, and inclusive community development.',
  copyrightText:
    '© 2026 NSS Techo – The Maharaja Sayajirao University of Baroda, Vadodara. All rights reserved.',
};

export interface ImpactStat {
  id: string;
  value: number;
  suffix: string;
  label: string;
  note: string;
}

/**
 * Editable placeholder statistics for layout preview.
 * Replace these numbers with verified annual unit figures from NSS Techo records.
 */
export const IMPACT_STATS: ImpactStat[] = [
  {
    id: 'volunteers',
    value: 150,
    suffix: '+',
    label: 'Student Volunteers (Placeholder)',
    note: 'Editable annual unit enrollment count',
  },
  {
    id: 'drives',
    value: 25,
    suffix: '+',
    label: 'Community Drives (Placeholder)',
    note: 'Editable campus & outreach activities count',
  },
  {
    id: 'hours',
    value: 1200,
    suffix: '+',
    label: 'Service Hours (Placeholder)',
    note: 'Editable volunteer hours logged',
  },
  {
    id: 'communities',
    value: 10,
    suffix: '+',
    label: 'Outreach Locations (Placeholder)',
    note: 'Editable Vadodara & rural camp sites',
  },
];

export interface ActivityItem {
  id: string;
  title: string;
  category: string;
  shortDescription: string;
  fullDescription: string;
  focusAreas: string[];
  image: string;
  imageAlt: string;
  scheduleNote: string;
}

export const ACTIVITIES_DATA: ActivityItem[] = [
  {
    id: 'tree-plantation',
    title: 'Tree Plantation',
    category: 'Environmental Action',
    shortDescription:
      'Organizing seasonal sapling plantation and campus greening drives across MSU Baroda and adopted neighborhoods.',
    fullDescription:
      'Volunteers collaborate on native sapling selection, pit preparation, watering schedules, and survival monitoring to expand green cover across Vadodara.',
    focusAreas: [
      'Native tree species plantation',
      'Campus green-belt maintenance',
      'Post-plantation watering & care',
    ],
    image: SITE_IMAGES.treePlantation,
    imageAlt: 'University volunteers planting saplings during a campus greening drive',
    scheduleNote: 'Editable schedule: Monsoon & Campus Greening Drives',
  },
  {
    id: 'cleanliness-drives',
    title: 'Cleanliness Drives',
    category: 'Civic Hygiene',
    shortDescription:
      'Team-led campus and community sanitation campaigns promoting waste segregation and plastic-free spaces.',
    fullDescription:
      'Through collective Swachhata initiatives, volunteers conduct clean-up walks, dry-and-wet waste sorting demonstrations, and public hygiene outreach.',
    focusAreas: [
      'Dry & wet waste segregation',
      'Single-use plastic reduction',
      'Campus & public park clean-ups',
    ],
    image: SITE_IMAGES.cleanlinessDrive,
    imageAlt: 'College volunteers conducting a neighborhood cleanliness and waste sorting drive',
    scheduleNote: 'Editable schedule: Monthly Campus & Neighborhood Drives',
  },
  {
    id: 'blood-donation-awareness',
    title: 'Blood Donation Awareness',
    category: 'Public Health',
    shortDescription:
      'Student-led awareness campaigns and registration coordination supporting voluntary blood donation drives.',
    fullDescription:
      'NSS Techo volunteers coordinate donor awareness desks, myth-busting informational sessions, and smooth campus camp logistics alongside authorized blood banks.',
    focusAreas: [
      'Voluntary donor education',
      'Registration & hospitality desks',
      'Annual university camp support',
    ],
    image: SITE_IMAGES.bloodHealthCamp,
    imageAlt: 'Student volunteers managing a campus blood donation awareness registration desk',
    scheduleNote: 'Editable schedule: Semesterly Campus Donation Camps',
  },
  {
    id: 'community-service',
    title: 'Community Service',
    category: 'Rural & Urban Outreach',
    shortDescription:
      'Direct engagement with local communities and adopted villages through collaborative welfare initiatives.',
    fullDescription:
      'Guided by the NSS spirit of "Not Me, But You", volunteers work alongside local residents on civic needs assessments, resource distribution, and village camp projects.',
    focusAreas: [
      'Adopted village outreach camps',
      'Community survey & needs mapping',
      'Essential support & clothing drives',
    ],
    image: SITE_IMAGES.ruralNssCamp,
    imageAlt: 'Student volunteers collaborating around a village mapping chart during an outreach camp',
    scheduleNote: 'Editable schedule: Annual NSS Special Camp & Weekend Outreach',
  },
  {
    id: 'educational-awareness',
    title: 'Educational Awareness',
    category: 'Youth Literacy',
    shortDescription:
      'Peer mentoring, foundational literacy support, and digital awareness sessions for school children.',
    fullDescription:
      'Volunteers spend dedicated hours helping school students with foundational reading, mathematics, science curiosity, and safe digital habits.',
    focusAreas: [
      'After-school mentoring circles',
      'Book & stationery collection drives',
      'Basic digital literacy workshops',
    ],
    image: SITE_IMAGES.educationOutreach,
    imageAlt: 'Student volunteers reading and tutoring young children in an open courtyard session',
    scheduleNote: 'Editable schedule: Weekly Community Learning Sessions',
  },
  {
    id: 'health-awareness',
    title: 'Health Awareness',
    category: 'Wellness & Prevention',
    shortDescription:
      'Preventive healthcare, nutrition, and hygiene awareness workshops designed for students and local families.',
    fullDescription:
      'Working with healthcare resource persons, volunteers facilitate awareness talks on seasonal disease prevention, first-aid basics, and everyday nutrition.',
    focusAreas: [
      'First-aid & hygiene workshops',
      'Seasonal health & nutrition awareness',
      'Mental well-being dialogues',
    ],
    image: SITE_IMAGES.bloodHealthCamp,
    imageAlt: 'Volunteers hosting an informative health awareness desk on university grounds',
    scheduleNote: 'Editable schedule: Periodic Health & Wellness Seminars',
  },
  {
    id: 'environmental-protection',
    title: 'Environmental Protection',
    category: 'Sustainability',
    shortDescription:
      'Water conservation, e-waste collection awareness, and sustainable campus practices led by engineering youth.',
    fullDescription:
      'Leveraging student initiative, this vertical promotes responsible e-waste disposal, rainwater harvesting awareness, and energy-conscious campus habits.',
    focusAreas: [
      'E-waste collection & awareness',
      'Water & energy conservation',
      'Eco-friendly campus campaigns',
    ],
    image: SITE_IMAGES.treePlantation,
    imageAlt: 'Volunteers nurturing young plants as part of environmental conservation efforts',
    scheduleNote: 'Editable schedule: Earth Day & World Environment Week',
  },
  {
    id: 'social-awareness-campaigns',
    title: 'Social Awareness Campaigns',
    category: 'Civic Responsibility',
    shortDescription:
      'Street plays, rallies, and campus dialogues addressing road safety, voter awareness, and civic harmony.',
    fullDescription:
      'Volunteers use creative communication—including posters, nukkad natak, and interactive campus booths—to encourage responsible citizenship.',
    focusAreas: [
      'Road safety & traffic awareness',
      'Civic duty & voter outreach',
      'Gender equality & social harmony',
    ],
    image: SITE_IMAGES.heroVolunteering,
    imageAlt: 'Student volunteers walking together across campus carrying awareness materials',
    scheduleNote: 'Editable schedule: National Observances & Campus Campaigns',
  },
];

export type EventStatus = 'Upcoming' | 'Ongoing' | 'Past';

export interface EventItem {
  id: string;
  title: string;
  status: EventStatus;
  date: string;
  time: string;
  location: string;
  category: string;
  shortDescription: string;
  fullDescription: string;
  highlights: string[];
  coordinatorNote: string;
  image: string;
  imageAlt: string;
}

/**
 * Editable Event Placeholders.
 * Replace titles, dates, venues, and descriptions with actual NSS Techo event details.
 */
export const EVENTS_DATA: EventItem[] = [
  {
    id: 'campus-orientation-drive',
    title: '[Editable] Annual NSS Techo Volunteer Orientation',
    status: 'Upcoming',
    date: 'Date TBD (Update in siteData.ts)',
    time: 'Time TBD',
    location: 'Faculty of Technology & Engineering, MSU Baroda (Placeholder)',
    category: 'Orientation & Induction',
    shortDescription:
      'Placeholder event entry for welcoming incoming student volunteers, introducing NSS objectives, and outlining semester activities.',
    fullDescription:
      'This editable event slot is designed for the upcoming NSS Techo orientation program at MSU Baroda. Update this description with official agenda timings, auditorium room numbers, and faculty speaker details.',
    highlights: [
      'Introduction to NSS motto and 120-hour annual framework (Editable)',
      'Overview of campus and community service verticals',
      'Interactive Q&A with student coordinators',
    ],
    coordinatorNote: 'Update contact & registration instructions in siteData.ts.',
    image: SITE_IMAGES.heroVolunteering,
    imageAlt: 'Student volunteers gathering across the MSU campus courtyard',
  },
  {
    id: 'campus-green-plantation-week',
    title: '[Editable] Campus Greening & Sapling Care Drive',
    status: 'Upcoming',
    date: 'Date TBD (Update in siteData.ts)',
    time: 'Morning Session TBD',
    location: 'MSU Baroda Campus Grounds, Vadodara (Placeholder)',
    category: 'Environmental Drive',
    shortDescription:
      'Placeholder entry for coordinated sapling planting and campus ecological stewardship led by NSS Techo volunteers.',
    fullDescription:
      'Customize this event page with verified sapling counts, campus zones assigned to volunteer teams, and equipment checklist instructions for participating students.',
    highlights: [
      'Zone-wise sapling plantation across campus grounds (Editable)',
      'Watering & protective guard setup',
      'Volunteer team attendance & reflection',
    ],
    coordinatorNote: 'Replace with official Programme Officer circular details.',
    image: SITE_IMAGES.treePlantation,
    imageAlt: 'Volunteers planting young green saplings in campus soil',
  },
  {
    id: 'weekly-literacy-outreach',
    title: '[Editable] Community Literacy & Mentoring Initiative',
    status: 'Ongoing',
    date: 'Weekly Schedule TBD',
    time: 'Afternoon Session TBD',
    location: 'Adopted Community Learning Center, Vadodara (Placeholder)',
    category: 'Educational Outreach',
    shortDescription:
      'Placeholder entry for ongoing weekend and after-class mentoring sessions conducted by student volunteers.',
    fullDescription:
      'Use this editable slot to publish active weekly schedules, volunteer batch rosters, and subject focus areas for ongoing educational outreach.',
    highlights: [
      'Foundational reading, math, and science support (Editable)',
      'Interactive storytelling and creative activities',
      'Rotating volunteer team coordination',
    ],
    coordinatorNote: 'Update active batch schedule and location guidelines.',
    image: SITE_IMAGES.educationOutreach,
    imageAlt: 'Student volunteers mentoring school children in an outdoor learning circle',
  },
  {
    id: 'blood-donation-health-camp',
    title: '[Editable] Voluntary Blood Donation & Health Desk',
    status: 'Past',
    date: 'Past Date Placeholder',
    time: 'Full Day Program',
    location: 'University Pavilion / Campus Hall, Vadodara (Placeholder)',
    category: 'Health & Welfare',
    shortDescription:
      'Placeholder archive entry for a campus blood donation awareness and health screening camp.',
    fullDescription:
      'Update this past event record with verified camp dates, collaborating medical partners, and official summary notes once finalized.',
    highlights: [
      'Pre-camp campus awareness and donor registration desk (Editable)',
      'Volunteer hospitality and post-donation refreshment support',
      'Health information distribution',
    ],
    coordinatorNote: 'Archive record — replace with verified post-event report.',
    image: SITE_IMAGES.bloodHealthCamp,
    imageAlt: 'Volunteers assisting visitors at a university blood donation awareness table',
  },
  {
    id: 'annual-special-rural-camp',
    title: '[Editable] 7-Day NSS Special Rural Outreach Camp',
    status: 'Past',
    date: 'Past Camp Dates Placeholder',
    time: '7-Day Residential Camp',
    location: 'Adopted Village, Vadodara District (Placeholder)',
    category: 'Special Camp',
    shortDescription:
      'Placeholder archive entry for the flagship NSS residential rural development and community engagement camp.',
    fullDescription:
      'Replace this template with official village name, camp theme, daily community activities, and verified outcomes from your NSS Techo special camp.',
    highlights: [
      'Village cleanliness, sanitation, and socio-economic surveys (Editable)',
      'School workshops and community health awareness sessions',
      'Evening cultural and civic awareness gatherings',
    ],
    coordinatorNote: 'Archive record — add actual camp photographs and report summary.',
    image: SITE_IMAGES.ruralNssCamp,
    imageAlt: 'Volunteers reviewing a village development chart under a banyan tree',
  },
];

export interface TeamMember {
  id: string;
  name: string;
  designation: string;
  departmentPlaceholder: string;
  roleGroup: 'Faculty Coordinator' | 'Programme Officer' | 'Student Coordinators' | 'Volunteer Team';
  bio: string;
  photoUrl: string | null;
  initials: string;
}

/**
 * Editable Team Placeholders.
 * No names or photos are fabricated; replace with official NSS Techo members.
 */
export const TEAM_DATA: TeamMember[] = [
  {
    id: 'faculty-coord-1',
    name: '[Faculty Coordinator Name]',
    designation: 'Faculty Coordinator, NSS Techo',
    departmentPlaceholder: 'Department Placeholder · Faculty of Technology & Engineering',
    roleGroup: 'Faculty Coordinator',
    bio: 'Provides institutional guidance, academic coordination, and mentorship for NSS Techo initiatives at MSU Baroda.',
    photoUrl: null,
    initials: 'FC',
  },
  {
    id: 'prog-officer-1',
    name: '[Programme Officer Name]',
    designation: 'NSS Programme Officer',
    departmentPlaceholder: 'Department Placeholder · MSU Baroda',
    roleGroup: 'Programme Officer',
    bio: 'Oversees unit planning, volunteer enrollment, special camp execution, and university-level NSS reporting.',
    photoUrl: null,
    initials: 'PO',
  },
  {
    id: 'student-coord-1',
    name: '[Student Coordinator 01]',
    designation: 'Head Student Coordinator (Placeholder)',
    departmentPlaceholder: 'Engineering Branch & Year Placeholder',
    roleGroup: 'Student Coordinators',
    bio: 'Coordinates core volunteer teams, inter-department drives, and semester event calendars.',
    photoUrl: null,
    initials: 'S1',
  },
  {
    id: 'student-coord-2',
    name: '[Student Coordinator 02]',
    designation: 'Events & Outreach Coordinator (Placeholder)',
    departmentPlaceholder: 'Engineering Branch & Year Placeholder',
    roleGroup: 'Student Coordinators',
    bio: 'Leads logistics for campus awareness drives, community camps, and external collaborations.',
    photoUrl: null,
    initials: 'S2',
  },
  {
    id: 'student-coord-3',
    name: '[Student Coordinator 03]',
    designation: 'Documentation & Media Lead (Placeholder)',
    departmentPlaceholder: 'Engineering Branch & Year Placeholder',
    roleGroup: 'Student Coordinators',
    bio: 'Manages activity records, volunteer hour logs, photography archives, and official communications.',
    photoUrl: null,
    initials: 'S3',
  },
  {
    id: 'volunteer-1',
    name: '[Volunteer Representative 01]',
    designation: 'Senior NSS Volunteer (Placeholder)',
    departmentPlaceholder: 'Department & Semester Placeholder',
    roleGroup: 'Volunteer Team',
    bio: 'Supports environmental drives, sapling care, and campus sustainability activities.',
    photoUrl: null,
    initials: 'V1',
  },
  {
    id: 'volunteer-2',
    name: '[Volunteer Representative 02]',
    designation: 'Senior NSS Volunteer (Placeholder)',
    departmentPlaceholder: 'Department & Semester Placeholder',
    roleGroup: 'Volunteer Team',
    bio: 'Assists with educational mentoring sessions and student outreach coordination.',
    photoUrl: null,
    initials: 'V2',
  },
  {
    id: 'volunteer-3',
    name: '[Volunteer Representative 03]',
    designation: 'Active NSS Volunteer (Placeholder)',
    departmentPlaceholder: 'Department & Semester Placeholder',
    roleGroup: 'Volunteer Team',
    bio: 'Participates in health awareness desks, cleanliness drives, and community surveys.',
    photoUrl: null,
    initials: 'V3',
  },
  {
    id: 'volunteer-4',
    name: '[Volunteer Representative 04]',
    designation: 'Active NSS Volunteer (Placeholder)',
    departmentPlaceholder: 'Department & Semester Placeholder',
    roleGroup: 'Volunteer Team',
    bio: 'Contributes to social awareness campaigns, teamwork logistics, and rural camp activities.',
    photoUrl: null,
    initials: 'V4',
  },
];

export type GalleryCategory = 'Camps' | 'Activities' | 'Events' | 'Celebrations';

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  caption: string;
  dateLabel: string;
  image: string;
  alt: string;
}

export const GALLERY_DATA: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Campus Volunteering Walk (Placeholder)',
    category: 'Events',
    caption: 'Replace with original photograph from NSS Techo campus events at MSU Baroda.',
    dateLabel: 'Placeholder Date · Campus Courtyard',
    image: SITE_IMAGES.heroVolunteering,
    alt: 'Student volunteers carrying saplings and service kits on campus',
  },
  {
    id: 'gal-2',
    title: 'Sapling Plantation Drive (Placeholder)',
    category: 'Activities',
    caption: 'Replace with original plantation drive photo showing NSS Techo volunteers in action.',
    dateLabel: 'Placeholder Date · Greening Initiative',
    image: SITE_IMAGES.treePlantation,
    alt: 'Students planting and watering green saplings outdoors',
  },
  {
    id: 'gal-3',
    title: 'Neighborhood Cleanliness Campaign (Placeholder)',
    category: 'Activities',
    caption: 'Replace with verified Swachhata and waste-segregation activity photographs.',
    dateLabel: 'Placeholder Date · Civic Drive',
    image: SITE_IMAGES.cleanlinessDrive,
    alt: 'Student volunteers cleaning and sorting dry and wet waste',
  },
  {
    id: 'gal-4',
    title: 'Community Learning Session (Placeholder)',
    category: 'Activities',
    caption: 'Replace with authentic educational outreach photos from adopted schools.',
    dateLabel: 'Placeholder Date · Literacy Outreach',
    image: SITE_IMAGES.educationOutreach,
    alt: 'Volunteers reading storybooks and tutoring young children',
  },
  {
    id: 'gal-5',
    title: 'Health & Blood Donation Desk (Placeholder)',
    category: 'Celebrations',
    caption: 'Replace with photographs from NSS Day celebrations or annual blood donation drives.',
    dateLabel: 'Placeholder Date · Health Awareness',
    image: SITE_IMAGES.bloodHealthCamp,
    alt: 'Volunteers staffing a campus blood donation awareness desk',
  },
  {
    id: 'gal-6',
    title: 'Special Rural Outreach Camp (Placeholder)',
    category: 'Camps',
    caption: 'Replace with photographs from the 7-day residential NSS rural camp in Vadodara district.',
    dateLabel: 'Placeholder Date · Special Camp',
    image: SITE_IMAGES.ruralNssCamp,
    alt: 'Volunteers reviewing a village map during an outreach camp',
  },
];

export const CONTACT_INFO = {
  officePlaceholder:
    'NSS Techo Unit Office (Placeholder), Faculty of Technology and Engineering, The Maharaja Sayajirao University of Baroda, Kalabhavan Campus, Vadodara, Gujarat – [PIN Code Placeholder]',
  emailPlaceholder: 'nsstecho.msubaroda@[placeholder-domain].ac.in',
  phonePlaceholder: '+91 [Office / Coordinator Contact Placeholder]',
  officeHoursPlaceholder: 'Monday – Friday · [Timings Placeholder, e.g. 2:00 PM – 5:00 PM]',
  socialLinks: [
    {
      label: 'Instagram',
      handle: '@nsstecho',
      href: 'https://www.instagram.com/nsstecho/',
    },
  ],
};
