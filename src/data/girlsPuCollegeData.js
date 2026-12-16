/**
 * Centralized Content & Editable Placeholders for Girls PU College (/girls-pu-college)
 *
 * IMPORTANT:
 * - Verified institutional contact details are imported from `schoolData.js`.
 * - Unverified college-specific details (streams, subject combinations, eligibility,
 *   college photographs, and FAQ specifics) are marked with `[Editable Placeholder]`
 *   so authorized staff can update them in one place without touching UI components.
 */

export const girlsPuHeroData = {
  eyebrow: 'Rainbow Innovative Academy · Pre-University Wing',
  title: 'Girls PU College',
  supportingHeading: 'Empowering Young Women Through Education, Confidence and Excellence.',
  description:
    'A learning environment designed to encourage academic growth, independent thinking, confidence, leadership, and personal development.',
  primaryCta: 'Explore Our Programs',
  secondaryCta: 'Enquire Now',
  // Set `heroImage` to a verified Girls PU College photograph path when available (e.g. '/images/pu/hero-college.webp')
  heroImage: null,
  heroImagePlaceholder: 'Replaceable Image Placeholder — Girls PU College Students & Campus'
};

export const girlsPuAboutData = {
  badge: 'About Girls PU College',
  title: 'A Place Where Young Women Grow and Excel',
  description:
    'Our Girls PU College is envisioned as a focused, supportive academic space where young women transition from school to higher education with clarity, self-assurance, and strong foundational values.',
  // Set `image` to a verified Girls PU College photograph path when available
  image: null,
  imagePlaceholder: 'Replaceable Image Placeholder — Indian Female PU Students in Academic Setting',
  highlights: [
    'Focused academic development and conceptual clarity',
    'Independent learning habits and analytical thinking',
    'Confidence building and articulate communication skills',
    'Leadership development and personal growth',
    'A respectful, supportive learning environment'
  ]
};

export const girlsPuProgramsData = {
  badge: 'Academic Programs',
  title: 'Choose Your Academic Path',
  subtitle:
    'Official Pre-University stream details, subject combinations, and eligibility criteria will be published here upon confirmation. Editable placeholders are provided below.',
  // Set `isVerified` to true and update fields once official PU streams are confirmed
  streams: [
    {
      id: 'stream-1',
      streamName: 'Stream 01 — [Editable Stream Name]',
      subjectCombination: '[Subject Combination — To Be Updated]',
      description:
        '[Program Description: Add a concise overview of the academic focus, core subjects, and higher-education pathways for this stream.]',
      eligibility: '[Eligibility: e.g., SSLC / Class 10 pass criteria — To Be Updated]',
      additionalDetails: '[Additional Details: Practicals, mentoring, or schedule — To Be Updated]'
    },
    {
      id: 'stream-2',
      streamName: 'Stream 02 — [Editable Stream Name]',
      subjectCombination: '[Subject Combination — To Be Updated]',
      description:
        '[Program Description: Add a concise overview of the academic focus, core subjects, and higher-education pathways for this stream.]',
      eligibility: '[Eligibility: e.g., SSLC / Class 10 pass criteria — To Be Updated]',
      additionalDetails: '[Additional Details: Practicals, mentoring, or schedule — To Be Updated]'
    },
    {
      id: 'stream-3',
      streamName: 'Stream 03 — [Editable Stream Name]',
      subjectCombination: '[Subject Combination — To Be Updated]',
      description:
        '[Program Description: Add a concise overview of the academic focus, core subjects, and higher-education pathways for this stream.]',
      eligibility: '[Eligibility: e.g., SSLC / Class 10 pass criteria — To Be Updated]',
      additionalDetails: '[Additional Details: Practicals, mentoring, or schedule — To Be Updated]'
    }
  ]
};

export const girlsPuWhyChooseData = {
  badge: 'Why Choose Us',
  title: 'More Than Education. A Foundation for Life.',
  subtitle:
    'An educational philosophy centered on academic readiness, individual attention, and holistic personal growth.',
  pillars: [
    {
      id: 'student-focused',
      title: 'Student-Focused Learning',
      description:
        'Structured teaching approaches designed to support conceptual understanding and steady academic progress.',
      icon: 'BookOpen'
    },
    {
      id: 'supportive-env',
      title: 'Supportive Academic Environment',
      description:
        'A safe, encouraging campus atmosphere where young women feel confident asking questions and participating.',
      icon: 'ShieldCheck'
    },
    {
      id: 'personal-attention',
      title: 'Personal Attention',
      description:
        'Dedicated faculty mentorship to monitor individual strengths, learning pace, and academic goals.',
      icon: 'UserCheck'
    },
    {
      id: 'communication',
      title: 'Confidence & Communication',
      description:
        'Regular opportunities for presentations, discussions, and articulate written and spoken expression.',
      icon: 'MessageSquare'
    },
    {
      id: 'extracurricular',
      title: 'Extracurricular Opportunities',
      description:
        'Balanced participation in cultural, literary, and athletic activities alongside academic studies.',
      icon: 'Sparkles'
    },
    {
      id: 'career-guidance',
      title: 'Career & Higher-Education Guidance',
      description:
        'Thoughtful orientation to help students plan degree pathways, competitive exams, and future careers.',
      icon: 'Compass'
    }
  ]
};

export const girlsPuCampusEnvironmentData = {
  badge: 'Campus & Learning Environment',
  title: 'An Environment That Inspires Learning',
  subtitle:
    'Dedicated spaces planned for focused study, academic inquiry, and student growth. Replaceable image slots are ready for verified college photography.',
  spaces: [
    {
      id: 'classrooms',
      title: 'Classrooms',
      caption: 'Planned instructional classrooms for interactive Pre-University learning.',
      image: null,
      placeholderLabel: 'Replaceable Image — Girls PU Classrooms'
    },
    {
      id: 'learning-spaces',
      title: 'Learning Spaces',
      caption: 'Quiet collaborative study areas for group discussions and peer learning.',
      image: null,
      placeholderLabel: 'Replaceable Image — Student Learning Spaces'
    },
    {
      id: 'library',
      title: 'Library',
      caption: 'Reference volumes, textbooks, and reading resources for independent study.',
      image: null,
      placeholderLabel: 'Replaceable Image — College Library'
    },
    {
      id: 'laboratories',
      title: 'Laboratories',
      caption: 'Practical academic spaces supporting hands-on experimentation and inquiry.',
      image: null,
      placeholderLabel: 'Replaceable Image — PU Laboratories'
    },
    {
      id: 'campus-env',
      title: 'Campus Environment',
      caption: 'Serene, secure campus surroundings designed for calm daily focus.',
      image: null,
      placeholderLabel: 'Replaceable Image — Campus Grounds'
    },
    {
      id: 'student-activities',
      title: 'Student Activities',
      caption: 'Spaces for seminars, student clubs, and collaborative campus initiatives.',
      image: null,
      placeholderLabel: 'Replaceable Image — Student Activities'
    }
  ]
};

export const girlsPuStudentDevelopmentData = {
  badge: 'Student Development',
  title: 'Building Confident, Independent Women',
  description:
    'Pre-University years are a defining bridge between school and adulthood. Beyond board examinations, our focus is on nurturing the habits of mind and character that serve young women throughout university and life.',
  areas: [
    {
      title: 'Communication',
      detail: 'Clear, persuasive speaking and academic writing built through seminars and guided discussions.'
    },
    {
      title: 'Critical Thinking',
      detail: 'Questioning assumptions, analyzing evidence, and solving problems independently.'
    },
    {
      title: 'Leadership',
      detail: 'Taking initiative in student groups, peer mentoring, and campus responsibilities.'
    },
    {
      title: 'Creativity',
      detail: 'Encouraging original thought across academic projects, arts, and expression.'
    },
    {
      title: 'Teamwork',
      detail: 'Collaborating respectfully with peers in group research, sports, and projects.'
    },
    {
      title: 'Personal Development',
      detail: 'Time management, self-discipline, emotional resilience, and ethical responsibility.'
    }
  ]
};

export const girlsPuStudentLifeData = {
  badge: 'Student Life & Activities',
  title: 'Learning Beyond the Classroom',
  subtitle:
    'A balanced campus rhythm integrating academics with cultural, intellectual, and physical pursuits. Photography placeholders below await verified college event images.',
  activities: [
    {
      id: 'cultural',
      title: 'Cultural Activities',
      description: 'Music, dance, literary expression, and celebrating diverse traditions.',
      image: null,
      placeholderLabel: 'Replaceable Image — Cultural Activities'
    },
    {
      id: 'academic-events',
      title: 'Academic Events',
      description: 'Seminars, subject exhibitions, quizzes, and guest orientations.',
      image: null,
      placeholderLabel: 'Replaceable Image — Academic Events'
    },
    {
      id: 'sports',
      title: 'Sports',
      description: 'Outdoor athletics, team games, and physical fitness routines.',
      image: null,
      placeholderLabel: 'Replaceable Image — Sports & Fitness'
    },
    {
      id: 'competitions',
      title: 'Competitions',
      description: 'Debates, elocution, essay writing, and inter-class challenges.',
      image: null,
      placeholderLabel: 'Replaceable Image — Competitions'
    },
    {
      id: 'celebrations',
      title: 'Celebrations',
      description: 'National days, commemorative assemblies, and campus milestones.',
      image: null,
      placeholderLabel: 'Replaceable Image — Campus Celebrations'
    },
    {
      id: 'workshops',
      title: 'Workshops',
      description: 'Skill-building sessions on study habits, career planning, and wellness.',
      image: null,
      placeholderLabel: 'Replaceable Image — Student Workshops'
    }
  ]
};

export const girlsPuFaqsData = [
  {
    q: 'What courses are available?',
    a: '[Editable Placeholder] Official Pre-University streams and subject combinations are currently being finalized. Please submit an enquiry above or contact the admissions desk for the latest course list.'
  },
  {
    q: 'What is the admission process?',
    a: '[Editable Placeholder] Prospective students and parents may begin by submitting an online enquiry or visiting the campus admissions office. Detailed application timelines and document checklists will be shared directly by our counselors.'
  },
  {
    q: 'What are the eligibility requirements?',
    a: '[Editable Placeholder] Eligibility criteria (such as SSLC / Class 10 board pass requirements and stream-specific guidelines) will be updated once official PU admissions notifications are published.'
  },
  {
    q: 'How can parents contact the college?',
    a: 'Parents can reach our admissions desk at +91 70907 96666, email rainbowinnovativeacademy@gmail.com, or visit Erappa Garden, Budigere Cross, Konadasapura, Bengaluru – 560049 (Monday to Saturday, 8:30 AM – 4:30 PM).'
  },
  {
    q: 'How can students enquire about admissions?',
    a: 'Students can complete the enquiry form on this page to prepare a direct WhatsApp or email enquiry to the admissions desk, or call +91 70907 96666 during office hours.'
  }
];
