// Mirrors Resume/master_experience.md (the single source of truth).
// Update that file first, then copy changes here.

export interface Role {
  org: string;
  unit?: string;
  title: string;
  dates: string;
  location: string;
  summary?: string;
  bullets: string[];
  link?: { href: string; label: string };
}

export const experience: Role[] = [
  {
    org: 'UAH IDEAS Lab',
    unit: 'ChargerSat-2 · 12U CubeSat',
    title: 'Bus Subsystem Deputy Lead & Communications Lead',
    dates: 'Feb 2026 – Present',
    location: 'Huntsville, AL',
    summary: 'NASA Class D technology-demonstration CubeSat, in development.',
    bullets: [
      'Lead the communications architecture. My link analysis showed a 50 Mbps X-band LEO downlink closed at +4.04 dB margin, and that a 100 Mbps option (+2.03 dB) failed the 3 dB requirement.',
      'Found a frequency-allocation constraint that led the cislunar architecture to be re-planned around S-band, with FCC Part 5 Experimental licensing as the primary regulatory path.',
      'Built the communications and power work breakdown structures (about 200 work elements) and a schedule model, and used them to brief re-plan options to project leadership.',
      'From February to November 2026, coordinated interfaces, requirements decomposition and verification planning across 8 subsystem teams.',
    ],
    link: { href: '/projects/chargersat-2', label: 'ChargerSat-2 project' },
  },
  {
    org: 'UAH IDEAS Lab',
    unit: 'INTREPID · NASA-funded lunar CubeSat program',
    title: 'Research Assistant: Curriculum, Hardware & Test',
    dates: 'Apr 2026 – Present',
    location: 'Huntsville, AL',
    summary: 'Program in which high-school teams design, build and test a lunar CubeSat payload. The Fall 2026 pilot ran for 17 weeks at three partner high schools.',
    bullets: [
      'Authored the Sensor Team and Testing Team curricula for the Fall 2026 pilot: 17 weeks of student guides, teacher notes and slide decks, generated from a reusable document pipeline.',
      'Designed the student payload PCB in KiCad (95 × 95 mm, 2-layer, RP2040 + IMU + thermistor) and took it to a fabrication-ready package in about one week. Designed a V2 board for Spring 2027 with a battery fuse and reverse-battery protection.',
      'Led a deployer velocity test campaign. It showed the IMU recorded only 73% of the true separation velocity and traced the cause to fixture impact.',
      'Built offline classroom tools (a deployment physics simulator and a CircuitPython IDE for Chromebooks) and delivered on-site instruction at the partner high schools.',
    ],
    link: { href: '/projects/intrepid-payload-pcb', label: 'INTREPID payload PCB' },
  },
  {
    org: 'UAH Space Hardware Club',
    unit: 'CanSat Competition 2024 · Team Shockwave',
    title: 'Team Lead',
    dates: 'Oct 2023 – Jun 2024',
    location: 'Huntsville, AL',
    summary: 'Took 2nd place internationally and was the top U.S. team at the 2024 AAS CanSat Competition.',
    bullets: [
      'Led a 10-person team through PDR, CDR, environmental testing, flight and post-flight review as a first-year student, managing the mechanical and electrical/software subteams.',
      'Ran documented trade studies to select sensors, actuators and the mechanical architecture against mission requirements.',
      'Designed the flight PCB through seven revisions in KiCad (Teensy 4.1, BMP390, BNO055, XBee telemetry).',
    ],
    link: { href: '/projects/cansat-shockwave', label: 'CanSat Shockwave project' },
  },
  {
    org: 'UAH College of Engineering',
    unit: 'EGR 101 · Introduction to Computing for Engineers',
    title: 'Teaching Assistant',
    dates: 'Aug 2025 – May 2026',
    location: 'Huntsville, AL',
    bullets: [
      'Supported about 20 students per section in lectures and office hours, debugging Python and MATLAB and coaching problem decomposition.',
      'Graded about 40 assignments a week with detailed written feedback.',
    ],
  },
  {
    org: 'UAH Enhanced Teaching & Learning Center',
    title: 'Student Specialist',
    dates: 'Oct 2024 – May 2025',
    location: 'Huntsville, AL',
    bullets: [
      'Diagnosed and resolved A/V failures across 130 technology-enabled classrooms, and did preventive maintenance to minimize downtime.',
    ],
  },
];

export const skills: { area: string; items: string[] }[] = [
  {
    area: 'Systems Engineering',
    items: ['NASA SE lifecycle (SP-2016-6105)', 'Requirements decomposition', 'Interface coordination', 'Trade studies', 'WBS & schedule planning', 'Design reviews'],
  },
  {
    area: 'RF & Communications',
    items: ['Link budgets & margin analysis', 'TT&C architecture', 'Ground-station contact planning', 'Spectrum & licensing (FCC Part 5)', 'Power & duty-cycle budgets'],
  },
  {
    area: 'Hardware & Test',
    items: ['PCB design (KiCad)', 'Embedded sensors (IMU, baro, load cell)', 'Test planning & data reduction', 'Instrumentation & DAQ', 'Soldering (THT/SMD)', 'Autodesk Inventor, Onshape'],
  },
  {
    area: 'Software & Analysis',
    items: ['Python (NumPy, SciPy, matplotlib)', 'MATLAB', 'C/C++ (Arduino, Teensy)', 'CircuitPython', 'TypeScript, React, Svelte', 'Git'],
  },
];

export const education = {
  school: 'The University of Alabama in Huntsville',
  degree: 'B.S. Aerospace Engineering',
  dates: 'Aug 2023 – May 2027 (expected)',
  gpa: '3.84 / 4.00',
  gradGpa: '4.00',
  honors: ["JUMP accelerated bachelor's-to-master's program", "President's List (Fall 2023, Spring 2024, Spring 2026)", "Dean's List (Fall 2024 – Fall 2025)", 'UAH Merit Scholarship'],
  coursework: [
    'Mission Design (capstone)',
    'Introduction to Astrodynamics',
    'Rocket Propulsion (graduate level)',
    'Aircraft Stability & Control (graduate level)',
    'Analysis of Engineering Systems',
    'Measurement & Instrumentation',
    'Aerospace Structures',
    'Compressible Aerodynamics',
    'Engineering Economy',
  ],
  awards: [
    { title: '2nd place international, top U.S. team', detail: 'AAS CanSat Competition 2024 (Team Lead)' },
  ],
};
