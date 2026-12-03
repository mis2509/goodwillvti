export type CourseCategoryId =
  | 'all'
  | 'health'
  | 'agriculture'
  | 'hospitality'
  | 'beauty';

export interface CourseProgram {
  id: string;
  code: string;
  title: string;
  duration: string;
  trainingStructure: string;
  categoryId: Exclude<CourseCategoryId, 'all'>;
  categoryLabel: string;
}

export interface CategoryShowcase {
  id: Exclude<CourseCategoryId, 'all'>;
  label: string;
  image: string;
  imageAlt: string;
  summary: string;
}

export interface FacultyMember {
  id: string;
  name: string;
  initials: string;
  qualification: string;
  department: string;
}

export type GalleryCategoryId = 'all' | 'campus' | 'training' | 'trust';

export interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  caption: string;
  category: Exclude<GalleryCategoryId, 'all'>;
  categoryLabel: string;
  fit?: 'cover' | 'contain';
  position?: string;
}

export const INSTITUTE_INFO = {
  name: 'GOODWILL VOCATIONAL TRAINING CENTER',
  shortName: 'Goodwill VTC',
  managedBy: 'GOODWILL EDUCATIONAL TRUST',
  approvalRef: 'Reg. NCVRT/TN/2418 VTC, New Delhi',
  email: 'goodwillVTC@gmail.com',
  enquiryPhone: '9043968691',
  phones: ['9043968691', '8973214231', '9941695822'],
  primaryWhatsApp: '919043968691',
  address:
    'No.345 Melmaruvathur Main Road , Kilkodungalur Post, Vandavasi Taluk, Tiruvannamalai District, Tamil Nadu – 604403, India.',
  mapQuery:
    'No.345 Melmaruvathur Main Road , Kilkodungalur Post, Vandavasi Taluk, Tiruvannamalai District, Tamil Nadu – 604403, India.',
  heroImage: '/src/assets/images/hero_campus_vocational_1796022916538.jpg',
  facilitiesImage: '/src/assets/images/campus_practical_facilities_1796022919056.jpg',
  logoImage: '/assets/aistudio/5_4351beef.jpeg',
  certificateImage: '/assets/aistudio/image_f5097ec5.png',
};

export const GALLERY_TABS: { id: GalleryCategoryId; label: string }[] = [
  { id: 'all', label: 'All Photos' },
  { id: 'campus', label: 'Campus & Students' },
  { id: 'training', label: 'Practical & Classroom' },
  { id: 'trust', label: 'Trust & Notices' },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'campus-front',
    src: '/assets/aistudio/9_8b7e8fbf.jpeg',
    title: 'Goodwill VTC Campus & Student Batch',
    caption: 'Uniformed vocational students assembled outside the Goodwill Vocational Training Centre campus.',
    category: 'campus',
    categoryLabel: 'Campus & Students',
    fit: 'cover',
    position: 'object-center',
  },
  {
    id: 'faculty-students',
    src: '/assets/aistudio/4_344079dc.jpeg',
    title: 'Faculty & Students Together',
    caption: 'Faculty members with vocational training students inside the Kilkodungalur institute.',
    category: 'campus',
    categoryLabel: 'Campus & Students',
    fit: 'cover',
    position: 'object-top',
  },
  {
    id: 'lab-training',
    src: '/assets/aistudio/image_89cfd3ae.png',
    title: 'Medical Laboratory Practical Training',
    caption: 'DMLT trainee performing micropipette and clinical analyzer procedures in the laboratory.',
    category: 'training',
    categoryLabel: 'Practical & Classroom',
    fit: 'cover',
    position: 'object-top',
  },
  {
    id: 'nursing-practical',
    src: '/assets/aistudio/6_29584095.jpeg',
    title: 'Patient Care & Bedside Practice',
    caption: 'Hands-on patient monitoring and nursing care practical demonstration.',
    category: 'training',
    categoryLabel: 'Practical & Classroom',
    fit: 'cover',
    position: 'object-top',
  },
  {
    id: 'classroom-theory',
    src: '/assets/aistudio/7_cb404984.jpeg',
    title: 'Theory Classroom Session',
    caption: 'Students attending structured theory instruction in the classroom.',
    category: 'training',
    categoryLabel: 'Practical & Classroom',
    fit: 'cover',
    position: 'object-center',
  },
  {
    id: 'yoga-day',
    src: '/assets/aistudio/image_1b2cde56.png',
    title: 'International Day of Yoga Program',
    caption: 'Vocational students participating in campus wellness and International Day of Yoga observance.',
    category: 'campus',
    categoryLabel: 'Campus & Students',
    fit: 'cover',
    position: 'object-top',
  },
  {
    id: 'field-tour',
    src: '/assets/aistudio/image_5d5e73d7.png',
    title: 'Student Educational Excursion',
    caption: 'Students on an outdoor educational group excursion.',
    category: 'campus',
    categoryLabel: 'Campus & Students',
    fit: 'cover',
    position: 'object-top',
  },
  {
    id: 'course-completion-certificate',
    src: '/assets/aistudio/image_f5097ec5.png',
    title: 'Course Completion Certificate',
    caption: 'Official Goodwill Vocational Training Centre Course Completion Certificate format for Diploma Programmes.',
    category: 'trust',
    categoryLabel: 'Trust & Notices',
    fit: 'contain',
    position: 'object-center',
  },
  {
    id: 'trust-emblem',
    src: '/assets/aistudio/5_4351beef.jpeg',
    title: 'Goodwill Educational Trust Emblem',
    caption: 'Official emblem of Goodwill Educational Trust — Education The Goodwill Way.',
    category: 'trust',
    categoryLabel: 'Trust & Notices',
    fit: 'contain',
    position: 'object-center',
  },
  {
    id: 'ncvrt-board',
    src: '/assets/aistudio/image_cdd64da2.png',
    title: 'Goodwill VTC Registration Banner',
    caption: 'Institutional identity banner displaying Goodwill Vocational Training Centre and NCVRT registration reference.',
    category: 'trust',
    categoryLabel: 'Trust & Notices',
    fit: 'contain',
    position: 'object-center',
  },
  {
    id: 'tamil-admissions-banner',
    src: '/assets/aistudio/8_f76f55cd.jpeg',
    title: 'Regional Admission Information Banner',
    caption: 'Tamil outreach banner highlighting Nursing, DMLT, Beautician, and Radiology admissions.',
    category: 'trust',
    categoryLabel: 'Trust & Notices',
    fit: 'contain',
    position: 'object-center',
  },
];

export const CATEGORY_TABS: { id: CourseCategoryId; label: string }[] = [
  { id: 'all', label: 'All Programs' },
  { id: 'health', label: 'Health & Paramedical' },
  { id: 'agriculture', label: 'Agriculture' },
  { id: 'hospitality', label: 'Hotel Management' },
  { id: 'beauty', label: 'Beauty & Cosmetology' },
];

export const CATEGORY_SHOWCASES: Record<
  Exclude<CourseCategoryId, 'all'>,
  CategoryShowcase
> = {
  health: {
    id: 'health',
    label: 'Health & Paramedical Sector',
    image: '/src/assets/images/course_paramedical_lab_1796022917059.jpg',
    imageAlt:
      'Medical laboratory workbench with binocular microscope, specimen vials, and clinical stethoscope',
    summary:
      'Clinical care, diagnostic laboratory techniques, radiology imaging, and operation theatre support.',
  },
  agriculture: {
    id: 'agriculture',
    label: 'Agriculture Department',
    image: '/src/assets/images/course_agriculture_tech_1796022917672.jpg',
    imageAlt:
      'Students and instructor examining soil samples and crop seedlings in an agricultural field lab',
    summary:
      'Practical agricultural science and allied technology training supporting rural and agribusiness careers.',
  },
  hospitality: {
    id: 'hospitality',
    label: 'Hotel Management & Tourism',
    image: '/src/assets/images/course_hotel_management_1796022918719.jpg',
    imageAlt:
      'Hospitality and catering science training studio with neatly laid dining tables and culinary prep station',
    summary:
      'Foundational hospitality operations, food service standards, and catering science skills.',
  },
  beauty: {
    id: 'beauty',
    label: 'Beauty & Cosmetology',
    image: '/src/assets/images/course_beauty_wellness_1796022918080.jpg',
    imageAlt:
      'Bright cosmetology and wellness studio with skincare station, herbal oils, and salon mirrors',
    summary:
      'Structured salon, skincare, and personal wellness techniques taught through guided practice.',
  },
};

export const COURSES: CourseProgram[] = [
  {
    id: 'dhnm',
    code: 'DHNM',
    title: 'Diploma in Patient Care & First Aid (Nursing)',
    duration: '2 Years',
    trainingStructure: '6 months theory and 6 months practical training',
    categoryId: 'health',
    categoryLabel: 'Health & Paramedical Sector',
  },
  {
    id: 'dmlt',
    code: 'DMLT',
    title: 'Diploma in Medical Laboratory Technology',
    duration: '2 Years',
    trainingStructure: '6 months theory and 6 months practical training',
    categoryId: 'health',
    categoryLabel: 'Health & Paramedical Sector',
  },
  {
    id: 'drt',
    code: 'DRT',
    title: 'Diploma in Radiology & Imaging Technology',
    duration: '2 Years',
    trainingStructure: '6 months theory and 6 months practical training',
    categoryId: 'health',
    categoryLabel: 'Health & Paramedical Sector',
  },
  {
    id: 'dota',
    code: 'DOTA',
    title: 'Diploma in Operation Theatre Technology',
    duration: '2 Years',
    trainingStructure: '6 months theory and 6 months practical training',
    categoryId: 'health',
    categoryLabel: 'Health & Paramedical Sector',
  },
  {
    id: 'daat',
    code: 'DAAT',
    title: 'Diploma in Agriculture & Allied Technology',
    duration: '2 Years',
    trainingStructure: '6 months theory and 6 months practical training',
    categoryId: 'agriculture',
    categoryLabel: 'Agriculture Department',
  },
  {
    id: 'dhmsc',
    code: 'DHMSC',
    title: 'Diploma in Hotel Management & Catering Science',
    duration: '2 Years',
    trainingStructure: '6 months theory and 6 months practical training',
    categoryId: 'hospitality',
    categoryLabel: 'Hotel Management & Tourism',
  },
  {
    id: 'beautician',
    code: 'BEAUTICIAN',
    title: 'Diploma in Beautician & Wellness Science',
    duration: '1 Year',
    trainingStructure: '6 months theory and 6 months practical training',
    categoryId: 'beauty',
    categoryLabel: 'Beauty & Cosmetology',
  },
];

export const ELIGIBILITY_GROUPS = [
  {
    title: '10th Pass Candidates',
    detail:
      'Students who have completed their SSLC / 10th standard examination and wish to enter skill-based vocational diplomas.',
  },
  {
    title: '12th Pass / Fail Candidates',
    detail:
      'Both 12th passed students and candidates who have appeared or not cleared 12th examinations are eligible to apply.',
  },
  {
    title: 'Degree Holders',
    detail:
      'Graduates seeking specialized practical vocational credentials in healthcare, agriculture, hospitality, or cosmetology.',
  },
];

export const PLACEMENT_WORKPLACES = [
  {
    name: 'SRM Hospital',
    context: 'Clinical support, laboratory assistance, and allied healthcare roles.',
  },
  {
    name: 'Government Hospitals',
    context: 'Public healthcare and diagnostic support service environments.',
  },
  {
    name: 'Private Hospitals',
    context: 'Multi-specialty inpatient, nursing care, imaging, and theatre support.',
  },
  {
    name: 'Day-Care Centers',
    context: 'Outpatient, community health, and daily wellness care facilities.',
  },
];

export const FACULTY_MEMBERS: FacultyMember[] = [
  {
    id: 'saranya',
    name: 'Mrs. R. Saranya',
    initials: 'RS',
    qualification: 'B.Sc Nursing, DMLT (Correspondence)',
    department: 'Nursing & Clinical Care Instruction',
  },
  {
    id: 'vasanthi',
    name: 'Mrs. A. Vasanthi',
    initials: 'AV',
    qualification: 'M.Sc Biochemistry, B.Ed, DMLT',
    department: 'Biochemistry & Medical Laboratory Instruction',
  },
  {
    id: 'rajesh',
    name: 'Mr. M. Rajesh',
    initials: 'MR',
    qualification: 'B.Sc, MMLT',
    department: 'Medical Laboratory Technology Instruction',
  },
  {
    id: 'akash',
    name: 'Mr. Akash',
    initials: 'AK',
    qualification: 'B.Sc Computer Science',
    department: 'Technical & Academic Support',
  },
];
