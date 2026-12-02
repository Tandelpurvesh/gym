export const GYM_INFO = {
  name: 'Life Fitness Gym',
  hindiName: 'लाइफफिटनेस जिम',
  rating: '4.9',
  reviewCount: 511,
  addressLine1: 'M Baria Estate, 3rd Floor, Manvelpada',
  addressLine2: '100 Feet Road, Virar East, Talao',
  cityStatePin: 'Vasai-Virar, Maharashtra 401305',
  fullAddress:
    'M Baria Estate, 3rd Floor, Manvelpada, 100 Feet Road, Virar East, Talao, Vasai-Virar, Maharashtra 401305',
  plusCode: 'CRVF+J6 Vasai-Virar, Maharashtra',
  phoneDisplay: '072081 44431',
  phoneHref: 'tel:+917208144431',
  whatsappBase: 'https://wa.me/917208144431',
  mapsDirectionsHref:
    'https://www.google.com/maps/search/?api=1&query=Life+Fitness+Gym+M+Baria+Estate+Manvelpada+100+Feet+Road+Virar+East+401305',
  mapsEmbedSrc:
    'https://maps.google.com/maps?q=Life%20Fitness%20Gym%20M%20Baria%20Estate%20Manvelpada%20100%20Feet%20Road%20Virar%20East%20401305&t=&z=16&ie=UTF8&iwloc=&output=embed',
  hoursShort: 'Open daily · Closes 11 PM',
  hoursFull: 'Mon – Sun · 5:30 AM – 11:00 PM',
};

export interface JourneyDay {
  dayShort: string;
  dayFull: string;
  minutes: number;
  sessionTitle: string;
}

export const WEEKLY_JOURNEY: JourneyDay[] = [
  { dayShort: 'S', dayFull: 'Sunday', minutes: 26, sessionTitle: 'Mobility & Stretch' },
  { dayShort: 'M', dayFull: 'Monday', minutes: 50, sessionTitle: 'Upper Push Strength' },
  { dayShort: 'T', dayFull: 'Tuesday', minutes: 36, sessionTitle: 'Cardio & Conditioning' },
  { dayShort: 'W', dayFull: 'Wednesday', minutes: 60, sessionTitle: 'Lower Body Power' },
  { dayShort: 'T', dayFull: 'Thursday', minutes: 16, sessionTitle: 'Active Recovery' },
  { dayShort: 'F', dayFull: 'Friday', minutes: 46, sessionTitle: 'Back & Pull Focus' },
  { dayShort: 'S', dayFull: 'Saturday', minutes: 54, sessionTitle: 'Full-Body Conditioning' },
];

export interface TrainingPillar {
  id: string;
  titleLine1: string;
  titleLine2: string;
  caption: string;
  iconKey: 'strength' | 'cardio' | 'mobility' | 'coaching';
}

export const TRAINING_PILLARS: TrainingPillar[] = [
  {
    id: 'strength',
    titleLine1: 'STRENGTH',
    titleLine2: 'TRAINING',
    caption: 'Olympic racks, calibrated plates, plate-loaded machines, and heavy dumbbells on our 3rd-floor deck.',
    iconKey: 'strength',
  },
  {
    id: 'cardio',
    titleLine1: 'ACTIVE',
    titleLine2: 'CONDITIONING',
    caption: 'Commercial treadmills, bikes, kettlebells, and open conditioning turf built for stamina and fat loss.',
    iconKey: 'cardio',
  },
  {
    id: 'mobility',
    titleLine1: 'MOBILITY &',
    titleLine2: 'RECOVERY',
    caption: 'Dedicated warm-up and stretching space to keep joints moving cleanly before and after heavy lifts.',
    iconKey: 'mobility',
  },
  {
    id: 'coaching',
    titleLine1: 'GUIDED',
    titleLine2: 'COACHING',
    caption: 'Hands-on floor coaches and 1-on-1 personal training tailored around your schedule until 11 PM.',
    iconKey: 'coaching',
  },
];

export type ProgramCategory = 'strength' | 'conditioning' | 'recovery';

export interface GymProgram {
  id: string;
  category: ProgramCategory;
  title: string;
  subtitle: string;
  durationMin: number;
  overlayTitle: string;
  overlaySub: string;
  paceLabel: string;
  progressPercent: number;
  theme: 'ember' | 'aqua';
  image: string;
  imageAlt: string;
  note: string;
}

export const GYM_PROGRAMS: GymProgram[] = [
  {
    id: 'strength-deck',
    category: 'strength',
    title: 'STRENGTH',
    subtitle: 'Free weights, racks, and structured load.',
    durationMin: 60,
    overlayTitle: 'STRENGTH BLOCK',
    overlaySub: 'Compound & Hypertrophy',
    paceLabel: 'Steady Load',
    progressPercent: 80,
    theme: 'ember',
    image: '/src/assets/images/program_conditioning_amber_1796190606383.jpg',
    imageAlt: 'Athlete training with a kettlebell in warm amber studio lighting',
    note: 'Compound barbell lifts paired with machine and dumbbell accessory work, supervised by floor trainers.',
  },
  {
    id: 'running-cardio',
    category: 'conditioning',
    title: 'CARDIO',
    subtitle: 'Find sharper stamina in every session.',
    durationMin: 35,
    overlayTitle: 'RUN & TEMPO',
    overlaySub: 'Endurance Routine',
    paceLabel: 'Tempo Pace',
    progressPercent: 68,
    theme: 'ember',
    image: '/src/assets/images/program_strength_orange_1796190602453.jpg',
    imageAlt: 'Athletes sprinting in warm amber studio lighting',
    note: 'Incline walking, tempo intervals, and aerobic conditioning on commercial treadmills and bikes.',
  },
  {
    id: 'athletic-conditioning',
    category: 'conditioning',
    title: 'CONDITIONING',
    subtitle: 'Support every station and every rep.',
    durationMin: 45,
    overlayTitle: 'TURF CIRCUIT',
    overlaySub: 'Functional Stamina',
    paceLabel: 'High Output',
    progressPercent: 86,
    theme: 'aqua',
    image: '/src/assets/images/program_cardio_teal_1796190605656.jpg',
    imageAlt: 'Conditioning athlete moving explosively in cool aqua studio lighting',
    note: 'Kettlebell complexes, carries, core work, and interval circuits built for everyday athletic endurance.',
  },
  {
    id: 'barbell-foundations',
    category: 'strength',
    title: 'BARBELL',
    subtitle: 'Clean mechanics across the core lifts.',
    durationMin: 55,
    overlayTitle: 'CORE LIFTS',
    overlaySub: 'Squat · Press · Hinge',
    paceLabel: 'Controlled',
    progressPercent: 84,
    theme: 'aqua',
    image: '/src/assets/images/program_cardio_teal_1796190605656.jpg',
    imageAlt: 'Athlete in dynamic athletic stance under teal lighting',
    note: 'Focused barbell sessions emphasizing bracing, full range of motion, and safe progression.',
  },
  {
    id: 'mobility-reset',
    category: 'recovery',
    title: 'MOBILITY',
    subtitle: 'Move cleanly without stiffness.',
    durationMin: 20,
    overlayTitle: 'DAILY RESET',
    overlaySub: 'Post-Lift Stretch',
    paceLabel: 'Easy Pace',
    progressPercent: 52,
    theme: 'aqua',
    image: '/src/assets/images/program_cardio_teal_1796190605656.jpg',
    imageAlt: 'Fluid athletic movement in cool teal studio light',
    note: 'Targeted hip, thoracic, and shoulder mobility work ideal for Virar commuters and regular lifters.',
  },
  {
    id: 'personal-coaching',
    category: 'recovery',
    title: 'PERSONAL',
    subtitle: 'One-on-one coaching on your schedule.',
    durationMin: 50,
    overlayTitle: '1-ON-1 SESSION',
    overlaySub: 'Custom Training Plan',
    paceLabel: 'Tailored',
    progressPercent: 74,
    theme: 'ember',
    image: '/src/assets/images/program_conditioning_amber_1796190606383.jpg',
    imageAlt: 'Strength athlete in warm studio lighting',
    note: 'Dedicated trainer sessions available from early morning through our 11 PM evening hours.',
  },
];
