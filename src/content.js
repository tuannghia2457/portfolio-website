// All homepage copy. Every fact here is backed by the CV, a certificate or a public repository.
const certificate = path => `/images/competitions-certifications/${path}`

export const profile = {
  name: 'Nghia Tran',
  vietnameseName: 'Trần Tuấn Nghĩa',
  email: 'trantuannghia2457@gmail.com',
  // Copy of the master CV in ../Resume; replace the file when that one changes.
  cvUrl: '/Resume_TranTuanNghia.pdf',
  // Set when the owner supplies a profile URL. The link is hidden while this is null.
  scholarUrl: null,
  githubUrl: 'https://github.com/tuannghia2457',
  linkedinUrl: 'https://www.linkedin.com/in/tuannghia2457/',
}

export const work = [
  {
    id: 'gnss', title: 'GNSS-denied UAV localization',
    note: ['IMACS, HCMUT', 'with IVS', 'Paper in preparation'],
    text: 'Finding where a drone is from a single aerial image when satellite positioning fails. We match the geometry of the forest canopy below it to a georeferenced map, using Voronoi diagrams and local descriptors.',
    link: { label: 'Code and data', href: 'https://github.com/tuannghia2457/Feature_1_4_nonGPS_sampling_characteristics' },
  },
  {
    id: 'pothole', title: 'Pothole surface reconstruction',
    note: ['IMACS, HCMUT', 'with IVS', '2026'],
    text: 'Recovering the shape of damaged road surfaces from an RGB camera and sparse 2D LiDAR, with a depth function and monotonic neural networks. I presented this joint work at CTMIA 2026 in Ho Chi Minh City.',
  },
  {
    id: 'innate', title: 'Innate',
    note: ['Odylytics', '2026'],
    text: 'Behavioural fraud detection for e-wallets. It scores how a person touches and types during a payment, and explains each decision in plain language.',
    link: { label: 'innate.odylytics.com', href: 'https://innate.odylytics.com/' },
  },
  {
    id: 'movago', title: 'Movago',
    note: ['Odylytics', '2026'],
    text: 'Freight invoice verification for freight forwarders. It reads the fee lines in a PDF invoice, checks each charge against the approved rate card, and links every value back to its place in the document.',
    link: { label: 'movago.odylytics.com', href: 'https://movago.odylytics.com/' },
  },
  {
    id: 'aquaguard', title: 'AquaGuard',
    note: ['Odylytics', '2025, ongoing'],
    text: 'A flood-response platform for Vietnam that sends alerts, gives safety guidance and helps people on the ground coordinate rescues.',
    link: { label: 'aquaguard.vn', href: 'https://aquaguard.vn/' },
  },
]

export const timeline = [
  { period: 'Jul 2026 – now', title: 'Co-Founder and CTO', place: 'Odylytics', href: 'https://odylytics.com/' },
  { period: 'Apr 2026 – now', title: 'Research Assistant', place: 'Institute of Mathematical and Computational Sciences (IMACS), HCMUT', detail: 'Supervised by Prof. Phan Thanh An.' },
  { period: 'Apr 2026 – now', title: 'Computer Vision Intern', place: 'IVS (Individual Systems)', detail: 'LiDAR-based pothole detection and robot navigation with ROS.' },
  { period: '2025 – 2028 (expected)', title: 'Bachelor of Artificial Intelligence', place: 'University of Technology Sydney', detail: 'HCMUT–UTS Transnational Program. GPA 6.88/7.0.' },
  { period: '2022 – 2025', title: 'Advanced Physics Program', place: 'VNU-HCM High School for the Gifted' },
]

export const achievements = [
  { result: 'Second Prize', event: 'MoMo Tech Contest, Student Track', detail: 'Innate, 2026', href: certificate('MoMo26/TD26-6NVNM4-2.pdf') },
  { result: 'First Place', event: 'AI for Business Innovation Hackathon, K‑Tech College', detail: 'Movago, 2026', href: certificate('KTech26/KTech-Hackathon26_1st-Prize_Certificate.jpg') },
  { result: 'Second Prize', event: 'Bach Khoa Innovation, University Category', detail: 'AquaGuard, 2026', href: certificate('BKI26/BKI26_2nd-Prize_Certificate.pdf') },
  { result: 'First Prize', event: 'EPICS Season 8, Arizona State University and Dow Vietnam', detail: 'AquaGuard, 2026', href: certificate('EPICS8/HCMUT%20-%20AquaGuard.pdf') },
  { result: 'First Prize', event: 'OISP Presentation Contest, HCMUT', detail: 'AquaGuard, 2025', href: certificate('OPC25/First%20Prize_AquaGuardian.pdf') },
  { result: 'Dean’s List', event: 'University of Technology Sydney', detail: '2026', href: certificate('UTS/26227165_TuanNghiaTran_DeanList.pdf') },
  { result: 'Class Representative', event: 'HCMUT–UTS Transnational Program' },
]
