export const SCHOOL_INFO = {
  name: 'GREEN GARDEN GLOBAL SCHOOL',
  shortName: 'Green Garden Global School',
  unitTag: '(A Unit of Kids Garden School)',
  curriculum: 'Play Group to Xth (C.B.S.E. Curriculum)',
  addressShort: 'Hanuman Chowk, Jakariyapur, Patna-800 007',
  addressFull: 'Hanuman Chowk, Near Patliputra Marble, Jakariyapur, Patna, Bihar – 800007',
  phonePrimary: '+91 9334317038',
  telPrimary: 'tel:+919334317038',
  whatsappBase: 'https://wa.me/919334317038',
  whatsappDefaultUrl:
    'https://wa.me/919334317038?text=Hello%20Green%20Garden%20Global%20School%2C%20I%20would%20like%20to%20know%20more%20about%20admission%20and%20school%20information.',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Hanuman+Chowk,+Near+Patliputra+Marble,+Jakariyapur,+Patna,+Bihar+800007',
  mapsEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14394.840259205655!2d85.16409516334538!3d25.581311111210596!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f2a767c1201165%3A0xce6bdcec33e45870!2sGreen%20Garden%20Global%20School!5e0!3m2!1sen!2sin!4v1798182871252!5m2!1sen!2sin',
  timingsNote: 'Open all working days',
  localities: [
    'Jakariyapur',
    'Samptatchak',
    'Agamkuan',
    'Pahari',
    'Rohani Nagar',
    'Ashok Chak',
    'Nandlal Chhapra',
  ],
};

export const NAV_ITEMS = [
  { label: 'Home', path: '/', isHome: true },
  { label: 'About Us', path: '/about-green-garden-global-school' },
  { label: 'Academics', path: '/cbse-curriculum-patna' },
  { label: 'Admissions', path: '/school-admission-jakariyapur-patna' },
  {
    label: 'Classes',
    path: '/classes-play-group-patna',
    children: [
      { label: 'Play Group', path: '/classes-play-group-patna' },
      { label: 'Nursery', path: '/nursery-school-jakariyapur' },
      { label: 'LKG', path: '/lkg-school-jakariyapur' },
      { label: 'UKG', path: '/ukg-school-jakariyapur' },
      { label: 'Primary (I–V)', path: '/primary-school-jakariyapur-patna' },
      { label: 'Middle (VI–VIII)', path: '/middle-school-jakariyapur-patna' },
      { label: 'Secondary (IX–X)', path: '/secondary-school-jakariyapur-patna' },
    ],
  },
  { label: 'Facilities', path: '/school-facilities-jakariyapur' },
  {
    label: 'Activities',
    path: '/school-activities-patna',
    children: [
      { label: 'All Activities', path: '/school-activities-patna' },
      { label: 'Sports Activities', path: '/school-sports-activities-patna' },
      { label: 'Cultural Activities', path: '/school-cultural-activities-patna' },
      { label: 'Garden Dance Academy', path: '/garden-dance-academy-patna' },
    ],
  },
  {
    label: 'Kids Garden School',
    path: '/play-school-jakariyapur-patna',
    children: [
      { label: 'Kids Garden School', path: '/play-school-jakariyapur-patna' },
      { label: 'About Kids Garden', path: '/about-kids-garden-school' },
      { label: 'Kids Garden Classes', path: '/classes-kids-garden-school' },
    ],
  },
  { label: 'Gallery', path: '/school-gallery-jakariyapur' },
  { label: 'Events', path: '/school-events-patna' },
  { label: 'Blog', path: '/blog' },
  {
    label: 'Locations',
    path: '/school-near-pahari-patna',
    children: [
      { label: 'Near Pahari', path: '/school-near-pahari-patna' },
      { label: 'Near Rohani Nagar', path: '/school-near-rohani-nagar-patna' },
      { label: 'Near Ashok Chak', path: '/school-near-ashok-chak-patna' },
      { label: 'Near Nandlal Chhapra', path: '/school-near-nandlal-chhapra-patna' },
      { label: 'Near Samptatchak', path: '/school-near-samptatchak-patna' },
      { label: 'Near Agamkuan', path: '/school-near-agamkuan-patna' },
    ],
  },
  { label: 'Contact', path: '/contact-green-garden-global-school' },
];

export const HERO_SLIDES = [
  {
    id: 1,
    title: 'Growing Minds, Building Futures.',
    subtitle: 'Quality Learning from Play Group to Class X.',
    description:
      'Discover an engaging educational journey at Green Garden Global School.',
    image: '/images/hero-campus.webp',
    primaryCta: { label: 'Explore Our School', to: '/about-green-garden-global-school' },
    secondaryCta: { label: 'Admission Enquiry', action: 'enquiry' },
  },
  {
    id: 2,
    title: 'Every Child Deserves a Bright Beginning.',
    subtitle: 'Welcome to Kids Garden School – Play & Learn.',
    description:
      'Joyful, activity-driven early childhood education designed to build confidence and curiosity.',
    image: '/images/kids-garden.webp',
    primaryCta: { label: 'Explore Kids Garden', to: '/play-school-jakariyapur-patna' },
    secondaryCta: { label: 'Contact Us', to: '/contact-green-garden-global-school' },
  },
  {
    id: 3,
    title: 'Learning Today, Leading Tomorrow.',
    subtitle: 'A learning journey designed to support every stage of childhood.',
    description:
      'Following the structured CBSE curriculum from foundational years through Class X.',
    image: '/images/academics-classroom.webp',
    primaryCta: { label: 'Explore Academics', to: '/cbse-curriculum-patna' },
    secondaryCta: { label: 'Know More', to: '/about-green-garden-global-school' },
  },
  {
    id: 4,
    title: 'Learning Beyond the Classroom.',
    subtitle: 'Explore school activities, events, creativity, and student participation.',
    description:
      'Sports, cultural programs, and expressive arts at Garden Dance Academy help every student shine.',
    image: '/images/dance-academy.webp',
    primaryCta: { label: 'Explore Activities', to: '/school-activities-patna' },
    secondaryCta: { label: 'View Gallery', to: '/school-gallery-jakariyapur' },
  },
  {
    id: 5,
    title: "Your Child's Educational Journey Starts Here.",
    subtitle: 'Connect with Green Garden Global School.',
    description:
      'Visit our Jakariyapur campus in Patna or send an admission enquiry directly to our team.',
    image: '/images/hero-campus.webp',
    primaryCta: { label: 'Enquire for Admission', action: 'enquiry' },
    secondaryCta: { label: 'Visit Our School', to: '/contact-green-garden-global-school' },
  },
];

export const FEATURE_STRIP = [
  {
    title: 'Play Group to Class X',
    subtitle: 'Continuous learning journey',
    iconName: 'GraduationCap',
    colorBg: 'bg-emerald-50',
    colorText: 'text-[#0B7A43]',
  },
  {
    title: 'CBSE Curriculum',
    subtitle: 'Structured academic foundation',
    iconName: 'BookOpen',
    colorBg: 'bg-amber-50',
    colorText: 'text-[#C97F0F]',
  },
  {
    title: 'Kids Garden School',
    subtitle: 'Play & Learn early years unit',
    iconName: 'Smile',
    colorBg: 'bg-cyan-50',
    colorText: 'text-[#0E7C93]',
  },
  {
    title: 'Garden Dance Academy',
    subtitle: 'Rhythm, movement & expression',
    iconName: 'Music',
    colorBg: 'bg-pink-50',
    colorText: 'text-pink-600',
  },
  {
    title: 'Convenient Jakariyapur Location',
    subtitle: 'Hanuman Chowk, Patna',
    iconName: 'MapPin',
    colorBg: 'bg-emerald-50',
    colorText: 'text-[#0FA958]',
  },
];

export const CLASSES_DATA = [
  {
    slug: '/classes-play-group-patna',
    id: 'play-group',
    name: 'Play Group',
    shortName: 'Play Group',
    ageRange: 'Age 2+ Years',
    stage: 'Early Years · Kids Garden School',
    tagline: 'Gentle first steps into joyful social play, sensory discovery, and early communication.',
    image: '/images/kids-garden.webp',
    highlights: [
      'Warm, safe classroom routine that eases the transition from home to school',
      'Sensory play, rhymes, storytelling, and motor-skill building activities',
      'Caring teachers focused on individual attention and joyful interaction',
    ],
    description:
      'Our Play Group program under Kids Garden School introduces toddlers to a vibrant world of colors, music, movement, and friendly social habits in a nurturing environment.',
  },
  {
    slug: '/nursery-school-jakariyapur',
    id: 'nursery',
    name: 'Nursery',
    shortName: 'Nursery',
    ageRange: 'Age 3+ Years',
    stage: 'Early Years · Kids Garden School',
    tagline: 'Building early phonics awareness, number familiarity, and creative confidence.',
    image: '/images/kids-garden.webp',
    highlights: [
      'Activity-based pre-writing, pre-reading, and foundational numeracy games',
      'Art, craft, music, and group storytelling to spark imagination',
      'Encouraging good manners, sharing, and independent classroom habits',
    ],
    description:
      'In Nursery, children deepen their curiosity through structured play-way learning, interactive rhymes, and hands-on visual activities designed for young minds.',
  },
  {
    slug: '/lkg-school-jakariyapur',
    id: 'lkg',
    name: 'LKG',
    shortName: 'LKG',
    ageRange: 'Age 4+ Years',
    stage: 'Foundational Stage · CBSE',
    tagline: 'Connecting sounds, letters, and numbers with joyful classroom discovery.',
    image: '/images/kids-garden.webp',
    highlights: [
      'Phonics-led English reading readiness and Hindi letter recognition',
      'Practical counting, shapes, patterns, and environmental awareness',
      'Regular parent updates and interactive activity worksheets',
    ],
    description:
      'Lower Kindergarten (LKG) bridges playful exploration with structured literacy and numeracy readiness, preparing children smoothly for primary school expectations.',
  },
  {
    slug: '/ukg-school-jakariyapur',
    id: 'ukg',
    name: 'UKG',
    shortName: 'UKG',
    ageRange: 'Age 5+ Years',
    stage: 'Foundational Stage · CBSE',
    tagline: 'Developing confident early readers, thinkers, and primary-ready learners.',
    image: '/images/academics-classroom.webp',
    highlights: [
      'Sentence reading, neat handwriting practice, and confident speaking',
      'Early addition, subtraction, time, and observation-based science themes',
      'Stage participation, show-and-tell, and creative expression activities',
    ],
    description:
      'Upper Kindergarten (UKG) builds strong foundational language, math, and social confidence so every child enters Class I ready and enthusiastic.',
  },
  {
    slug: '/primary-school-jakariyapur-patna',
    id: 'primary',
    name: 'Primary (Class I–V)',
    shortName: 'Primary (I–V)',
    ageRange: 'Classes I to V',
    stage: 'CBSE Primary Wing',
    tagline: 'Strong academic fundamentals across languages, mathematics, science, and values.',
    image: '/images/academics-classroom.webp',
    highlights: [
      'Concept-driven CBSE learning in English, Hindi, Mathematics, and EVS/Science',
      'Smart classroom visual support, reading habits, and project work',
      'Balanced schedule including sports, cultural clubs, and dance sessions',
    ],
    description:
      'The Primary wing focuses on comprehension, analytical curiosity, neat presentation, and consistent habits across Classes I to V on one supportive campus.',
  },
  {
    slug: '/middle-school-jakariyapur-patna',
    id: 'middle',
    name: 'Middle (Class VI–VIII)',
    shortName: 'Middle (VI–VIII)',
    ageRange: 'Classes VI to VIII',
    stage: 'CBSE Middle Wing',
    tagline: 'Deepening subject clarity, scientific reasoning, and independent study skills.',
    image: '/images/academics-classroom.webp',
    highlights: [
      'Structured CBSE syllabus in Mathematics, Science, Social Science, Languages, and Computer',
      'Regular assessments, concept revision, and doubt-clearing support',
      'Leadership opportunities through debates, sports teams, and cultural events',
    ],
    description:
      'Middle School prepares students to think critically, organize their learning, and build subject depth across Classes VI to VIII.',
  },
  {
    slug: '/secondary-school-jakariyapur-patna',
    id: 'secondary',
    name: 'Secondary (Class IX–X)',
    shortName: 'Secondary (IX–X)',
    ageRange: 'Classes IX to X',
    stage: 'CBSE Secondary Wing',
    tagline: 'Focused board-level preparation, disciplined study routines, and academic guidance.',
    image: '/images/hero-campus.webp',
    highlights: [
      'Comprehensive CBSE Class IX & X academic planning and practice assessments',
      'Individual mentoring, exam readiness workshops, and structured revision',
      'Supportive faculty guiding students toward strong board outcomes and future paths',
    ],
    description:
      'Our Secondary wing equips students in Classes IX and X with deep conceptual mastery, regular testing, and steady mentorship for confident academic performance.',
  },
];

export const WHY_CHOOSE_CARDS = [
  {
    title: 'One-Campus Continuity',
    description:
      'A seamless educational path from Play Group right up to Class X without needing to switch schools mid-journey.',
    iconName: 'Building2',
  },
  {
    title: 'Structured CBSE Curriculum',
    description:
      'Carefully paced syllabus across foundational, primary, middle, and secondary stages with clear academic focus.',
    iconName: 'BookMarked',
  },
  {
    title: 'Strong Foundational Learning',
    description:
      'Dedicated focus on reading fluency, number sense, comprehension, and everyday curiosity in the early grades.',
    iconName: 'Sparkles',
  },
  {
    title: 'Growth Beyond Classrooms',
    description:
      'Sports, cultural celebrations, classroom showcases, and Garden Dance Academy keep students active and expressive.',
    iconName: 'Trophy',
  },
  {
    title: 'Close Parent Communication',
    description:
      'Direct accessibility via phone, WhatsApp, and campus visits so parents always stay informed and supported.',
    iconName: 'MessageCircle',
  },
  {
    title: 'Play & Learn Preschool',
    description:
      'Kids Garden School provides a warm, playful first school experience tailored specifically for toddlers and preschoolers.',
    iconName: 'HeartHandshake',
  },
];

export const FACILITIES_DATA = [
  {
    id: 'smart-classrooms',
    title: 'Smart Classrooms',
    shortDesc: 'Visual and interactive classroom tools that make complex concepts easier to grasp.',
    details:
      'Bright, spacious classrooms equipped with audio-visual teaching aids that reinforce textbook learning with clear visuals, diagrams, and interactive explanations.',
    image: '/images/academics-classroom.webp',
    highlights: ['Interactive digital visuals', 'Well-ventilated seating', 'Concept-focused teaching'],
  },
  {
    id: 'campus-safety',
    title: 'Campus Safety',
    shortDesc: 'Attentive supervision, secure entry gates, and a caring student environment.',
    details:
      'A gated campus at Hanuman Chowk with attentive staff presence during arrival, school hours, and dispersal so parents have peace of mind.',
    image: '/images/hero-campus.webp',
    highlights: ['Supervised entry & dispersal', 'Teacher-monitored corridors', 'Clean & hygienic campus'],
  },
  {
    id: 'transport',
    title: 'Transport',
    shortDesc: 'Convenient school van and bus connectivity across nearby Patna localities.',
    details:
      'Organized school transport routes serving Jakariyapur, Pahari, Rohani Nagar, Ashok Chak, Nandlal Chhapra, and neighbouring areas with reliable pickup and drop.',
    image: '/images/hero-campus.webp',
    highlights: ['Nearby Patna route coverage', 'Punctual morning & afternoon trips', 'Supervised student boarding'],
  },
  {
    id: 'library',
    title: 'Library',
    shortDesc: 'Age-appropriate storybooks, reference material, and quiet reading corners.',
    details:
      'A curated collection of picture books, CBSE reference guides, encyclopedias, and moral stories designed to nurture lifelong reading habits.',
    image: '/images/academics-classroom.webp',
    highlights: ['Storybooks for early readers', 'Subject reference texts', 'Guided reading periods'],
  },
];

export const ACTIVITIES_DATA = [
  {
    id: 'sports',
    title: 'Sports Activities',
    path: '/school-sports-activities-patna',
    image: '/images/hero-campus.webp',
    summary: 'Physical fitness, team games, outdoor drills, and sportsmanship for all grades.',
  },
  {
    id: 'cultural',
    title: 'Cultural Activities',
    path: '/school-cultural-activities-patna',
    image: '/images/dance-academy.webp',
    summary: 'Festivals, stage performances, music, elocution, and creative celebration days.',
  },
  {
    id: 'dance',
    title: 'Garden Dance Academy',
    path: '/garden-dance-academy-patna',
    image: '/images/dance-academy.webp',
    summary: 'Dedicated classical, folk, contemporary, and rhythm training for young performers.',
  },
  {
    id: 'classroom',
    title: 'Classroom Activities',
    path: '/school-activities-patna',
    image: '/images/kids-garden.webp',
    summary: 'Art & craft, science models, storytelling circles, and hands-on learning projects.',
  },
];

export const GALLERY_CATEGORIES = [
  'All',
  'School Events',
  'Celebrations',
  'Activities',
  'Classroom Moments',
  'Kids Garden',
  'Cultural Programs',
];

export const GALLERY_ITEMS = [
  {
    id: 1,
    title: 'School Morning Assembly & Arrival',
    category: 'School Events',
    caption: 'Students arriving happily at our Jakariyapur campus with teachers welcoming them.',
    image: '/images/hero-campus.webp',
  },
  {
    id: 2,
    title: 'Kids Garden Play & Learn Session',
    category: 'Kids Garden',
    caption: 'Early learners engaging in colorful tactile and block-building activities.',
    image: '/images/kids-garden.webp',
  },
  {
    id: 3,
    title: 'Interactive Smart Classroom',
    category: 'Classroom Moments',
    caption: 'Primary and middle wing students participating actively during lessons.',
    image: '/images/academics-classroom.webp',
  },
  {
    id: 4,
    title: 'Garden Dance Academy Practice',
    category: 'Cultural Programs',
    caption: 'Students learning rhythm, posture, and expressive group choreography.',
    image: '/images/dance-academy.webp',
  },
  {
    id: 5,
    title: 'Annual Cultural Showcase',
    category: 'Celebrations',
    caption: 'Celebrating student talent through music, dance, and stage confidence.',
    image: '/images/dance-academy.webp',
  },
  {
    id: 6,
    title: 'Hands-on Activity Hour',
    category: 'Activities',
    caption: 'Creative group projects encouraging curiosity and teamwork.',
    image: '/images/kids-garden.webp',
  },
  {
    id: 7,
    title: 'Guided Reading & Concept Learning',
    category: 'Classroom Moments',
    caption: 'Teachers supporting each student with clear step-by-step explanations.',
    image: '/images/academics-classroom.webp',
  },
  {
    id: 8,
    title: 'Campus Outdoor Time',
    category: 'Activities',
    caption: 'Structured outdoor movement and physical coordination exercises.',
    image: '/images/hero-campus.webp',
  },
  {
    id: 9,
    title: 'Preschool Storytelling Circle',
    category: 'Kids Garden',
    caption: 'Listening, imagining, and speaking together in a cheerful preschool room.',
    image: '/images/kids-garden.webp',
  },
  {
    id: 10,
    title: 'Festival & Theme Celebrations',
    category: 'Celebrations',
    caption: 'Teaching cultural appreciation and joyful togetherness across all classes.',
    image: '/images/dance-academy.webp',
  },
  {
    id: 11,
    title: 'Parent-School Orientation Day',
    category: 'School Events',
    caption: 'Connecting parents and teachers for a smooth academic start.',
    image: '/images/hero-campus.webp',
  },
  {
    id: 12,
    title: 'Stage Expression & Dance Workshop',
    category: 'Cultural Programs',
    caption: 'Developing poise and confidence through regular stage practice.',
    image: '/images/dance-academy.webp',
  },
];

export const FAQS_DATA = [
  {
    question: 'Where is Green Garden Global School located?',
    answer:
      'The school is located at Hanuman Chowk, Near Patliputra Marble, Jakariyapur, Patna, Bihar – 800007, easily accessible from Pahari, Rohani Nagar, Ashok Chak, and Nandlal Chhapra.',
  },
  {
    question: 'Which classes are offered at the school?',
    answer:
      'We offer a complete educational path from Play Group, Nursery, LKG, and UKG up to Class X under the CBSE curriculum.',
  },
  {
    question: 'What curriculum does Green Garden Global School follow?',
    answer:
      'The school follows the CBSE curriculum across Primary (I–V), Middle (VI–VIII), and Secondary (IX–X) wings, paired with Play & Learn methodology in the early years.',
  },
  {
    question: 'How can parents submit an admission enquiry?',
    answer:
      'Parents can click the "Admission Enquiry" button anywhere on this website to send details directly via WhatsApp, visit the Admission page form, or call +91 9334317038.',
  },
  {
    question: 'What is Kids Garden School?',
    answer:
      'Kids Garden School is our dedicated Play & Learn early childhood unit (Play Group to UKG) focusing on joyful play, foundational literacy, and gentle social development.',
  },
  {
    question: 'What is the Play & Learn approach in early classes?',
    answer:
      'Instead of rote memorization, children learn letters, numbers, manners, and communication through games, stories, rhymes, art, and guided classroom activities.',
  },
  {
    question: 'What are the official contact numbers for school enquiries?',
    answer:
      'You can reach the school office at +91 9334317038 on all working days.',
  },
  {
    question: 'Can parents visit the campus before taking admission?',
    answer:
      'Yes! Parents are warmly welcome to visit our Hanuman Chowk, Jakariyapur campus on working days to see classrooms, meet our staff, and discuss admission steps.',
  },
  {
    question: 'Does the school offer co-curricular activities and dance?',
    answer:
      'Yes, students participate in sports, cultural celebrations, classroom activities, and specialized dance training at Garden Dance Academy.',
  },
  {
    question: 'Is school transport available for nearby areas?',
    answer:
      'Yes, school transport connectivity covers Jakariyapur and surrounding localities including Pahari, Rohani Nagar, Ashok Chak, and Nandlal Chhapra. Route details can be confirmed during admission enquiry.',
  },
];

export const LOCALITIES_DATA = {
  '/school-near-pahari-patna': {
    name: 'Pahari',
    title: 'Best CBSE School Near Pahari, Patna',
    subtitle: 'Quality schooling from Play Group to Class X just minutes from Pahari.',
    intro:
      'Families living in and around Pahari, Patna looking for a nurturing, disciplined CBSE school find Green Garden Global School at Hanuman Chowk, Jakariyapur a convenient and trustworthy choice.',
    expectations: [
      'Short daily commute from Pahari with reliable school transport options',
      'Seamless education from Kids Garden School (Play Group–UKG) through Class X',
      'Balanced focus on CBSE academics, smart classrooms, and co-curricular growth',
    ],
    qas: [
      {
        q: 'How far is Green Garden Global School from Pahari?',
        a: 'Our Jakariyapur campus at Hanuman Chowk is located very close to Pahari, making daily drop-off and pickup quick and stress-free.',
      },
      {
        q: 'Are admissions open for students coming from Pahari?',
        a: 'Yes, admissions are open across Play Group to Class X. Parents can enquire online via WhatsApp or visit the campus.',
      },
      {
        q: 'Does the school provide transport to Pahari?',
        a: 'Yes, transport options serve nearby areas including Pahari. Please call +91 9334317038 for current pickup point details.',
      },
    ],
  },
  '/school-near-rohani-nagar-patna': {
    name: 'Rohani Nagar',
    title: 'CBSE School Near Rohani Nagar, Patna',
    subtitle: 'Safe, welcoming learning from Play Group to Class X near Rohani Nagar.',
    intro:
      'Green Garden Global School welcomes students from Rohani Nagar with structured CBSE academics, caring faculty, and activity-rich early childhood classrooms.',
    expectations: [
      'Easy connectivity from Rohani Nagar to Hanuman Chowk, Jakariyapur',
      'Dedicated Kids Garden School wing for toddlers and kindergarteners',
      'Regular parent communication and safe campus supervision',
    ],
    qas: [
      {
        q: 'Why do Rohani Nagar families choose Green Garden Global School?',
        a: 'Parents value the single-campus continuity up to Class X, approachable teachers, and proximity to Rohani Nagar.',
      },
      {
        q: 'Can we visit the school from Rohani Nagar for a campus tour?',
        a: 'Certainly. Visit Hanuman Chowk, Near Patliputra Marble, Jakariyapur on any working day or call +91 9334317038 beforehand.',
      },
      {
        q: 'Are extracurriculars like dance and sports included?',
        a: 'Yes, students enjoy sports, cultural events, and training through Garden Dance Academy.',
      },
    ],
  },
  '/school-near-ashok-chak-patna': {
    name: 'Ashok Chak',
    title: 'School Near Ashok Chak, Patna',
    subtitle: 'Play Group to Class X (CBSE Curriculum) easily reachable from Ashok Chak.',
    intro:
      'Parents in Ashok Chak seeking a supportive, well-structured school environment for both preschool and senior classes can rely on Green Garden Global School in Jakariyapur.',
    expectations: [
      'Convenient access for families residing near Ashok Chak, Patna',
      'Smart classrooms, library support, and attentive student guidance',
      'Transparent admission enquiry process via phone, WhatsApp, or campus visit',
    ],
    qas: [
      {
        q: 'Which curriculum is taught for students from Ashok Chak?',
        a: 'We follow the CBSE curriculum from Primary to Class X alongside our Play & Learn preschool program.',
      },
      {
        q: 'How do I enquire for admission from Ashok Chak?',
        a: 'Use our quick Admission Enquiry form on this website or call +91 9334317038.',
      },
      {
        q: 'What age groups can apply?',
        a: 'Children from 2+ years (Play Group) up to Class X can apply based on seat availability.',
      },
    ],
  },
  '/school-near-nandlal-chhapra-patna': {
    name: 'Nandlal Chhapra',
    title: 'CBSE School Near Nandlal Chhapra, Patna',
    subtitle: 'Trusted neighborhood schooling from Play Group to Class X near Nandlal Chhapra.',
    intro:
      'Located just a short drive from Nandlal Chhapra, Green Garden Global School offers modern classrooms, strong foundational habits, and caring mentorship for every student.',
    expectations: [
      'Close proximity to Nandlal Chhapra with organized transport connectivity',
      'Play Group to Class X under one unified CBSE academic framework',
      'Active focus on sports, cultural confidence, and Garden Dance Academy',
    ],
    qas: [
      {
        q: 'Is the campus easy to reach from Nandlal Chhapra?',
        a: 'Yes, Hanuman Chowk in Jakariyapur is well connected to Nandlal Chhapra for both personal commute and school transport.',
      },
      {
        q: 'Do you have separate care for young Play Group and Nursery children?',
        a: 'Yes, our Kids Garden School unit is specifically designed for Play Group, Nursery, LKG, and UKG learners.',
      },
      {
        q: 'When can parents contact the admission desk?',
        a: 'Our admission desk is open on all working days. You can call +91 9334317038 or message on WhatsApp anytime.',
      },
    ],
  },
  '/school-near-samptatchak-patna': {
    name: 'Samptatchak',
    title: 'School Near Samptatchak, Patna',
    subtitle: 'CBSE admission and preschool education close to Samptatchak.',
    intro:
      'Green Garden Global School is a convenient education option for families near Samptatchak, with a campus at Hanuman Chowk, Jakariyapur and programs from Play Group to Class X.',
    expectations: [
      'Easy commute from Samptatchak to Hanuman Chowk, Jakariyapur',
      'Kids Garden preschool programs for toddlers and kindergarten children',
      'CBSE curriculum support from primary through secondary classes',
    ],
    qas: [
      {
        q: 'Is Green Garden Global School near Samptatchak?',
        a: 'Yes, the campus is in Jakariyapur at Hanuman Chowk and is conveniently reachable from Samptatchak.',
      },
      {
        q: 'Can Samptatchak parents enquire for admission?',
        a: 'Yes. Call +91 9334317038, use the website enquiry form, or message the school on WhatsApp.',
      },
      {
        q: 'Which classes are available?',
        a: 'The school offers Play Group, Nursery, LKG, UKG and Classes I to X.',
      },
    ],
  },
  '/school-near-agamkuan-patna': {
    name: 'Agamkuan',
    title: 'School Near Agamkuan, Patna',
    subtitle: 'Trusted CBSE and preschool education near Agamkuan.',
    intro:
      'Families living around Agamkuan can reach Green Garden Global School in Jakariyapur for structured preschool learning and the CBSE curriculum through Class X.',
    expectations: [
      'Convenient access from Agamkuan to the Jakariyapur campus',
      'Safe, activity-based early education in the Kids Garden School unit',
      'Academic, sports and cultural development through secondary classes',
    ],
    qas: [
      {
        q: 'How do families from Agamkuan reach the school?',
        a: 'The campus is at Hanuman Chowk, near Patliputra Marble, Jakariyapur. Use Google Maps or call for pickup details.',
      },
      {
        q: 'Do you offer school transport near Agamkuan?',
        a: 'Transport availability can vary by route and seat demand. Please contact +91 9334317038 for the latest nearby pickup options.',
      },
      {
        q: 'Are admissions open?',
        a: 'Admissions are open for eligible classes based on seat availability.',
      },
    ],
  },
};
