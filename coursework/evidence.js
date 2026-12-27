// Evidence that used to live on the old site's project, research, experience and education pages.
// The text is unchanged except prize names, which now match the certificates.
const file = path => `/images/competitions-certifications/${path}`
const thumb = name => `/images/optimized/${name}.jpg`

// Where the old site's page links in learning-plan.js now lead on this page.
export const anchors = {
  '/projects/innate': '#innate',
  '/projects/aquaguard': '#aquaguard',
  '/projects/movago': '#movago',
  '/experience': '#ivs',
  '/experience#ivs-pothole-milestone': '#pothole',
  '/research': '#gnss',
  '/research/gnss-denied-uav-localization': '#gnss',
  '/education#certificates': '#certificates',
}

export const evidence = [
  {
    id: 'aquaguard', title: 'AquaGuard', kind: 'Project', link: { text: 'aquaguard.vn', href: 'https://aquaguard.vn/' },
    summary: 'A flood-response platform with real-time alerts, safety guidance and crowdsourced rescue coordination.',
    facts: [['My role', 'Co-Founder & Product Manager'], ['Focus', 'Flood-response platform'], ['Timeline', '2025 to now']],
    approach: 'AquaGuard is built for floods in Vietnam and runs on the web and on iOS. Both apps share the same alerts, safety information and community rescue coordination.',
    listTitle: 'My contributions',
    list: ['Co-founded AquaGuard and work on it as Product Manager.', 'Shaped the product around flood alerts, safety guidance and rescue coordination by the community.', 'Worked with the team on both the web and iOS apps.'],
    tags: ['Web', 'iOS', 'Real-time alerts', 'Crowdsourced coordination'],
    result: 'First Prize at Engineering Projects in Community Service (EPICS) Season 8 and at the OISP Presentation Contest 2025; Second Prize at Bach Khoa Innovation 2026. Finalist at InnoStars and recognized at Leave a Nest.',
    photo: { src: thumb('aquaguard-team'), alt: 'The AquaGuard team holding their first-place award from EPICS Season 8', caption: 'The AquaGuard team, the day we took first place at EPICS Season 8.' },
    certificates: [
      { title: 'Bach Khoa Innovation 2026', type: 'Second Prize, University Category', src: thumb('bki-certificate'), href: file('BKI26/BKI26_2nd-Prize_Certificate.pdf') },
      { title: 'EPICS Season 8', type: 'First Prize, team certificate', src: thumb('epics-certificate'), href: file('EPICS8/HCMUT%20-%20AquaGuard.pdf') },
      { title: 'EPICS Season 8', type: 'Personal certificate', src: thumb('epics-personal-certificate'), href: file('EPICS8/HCMUT%20-%20AquaGuard_Nghia.pdf') },
      { title: 'OISP Presentation Contest 2025', type: 'First Prize certificate', src: thumb('oisp-certificate'), href: file('OPC25/First%20Prize_AquaGuardian.pdf') },
      { title: 'OISP Presentation Contest 2025', type: 'Golden Ticket', src: thumb('oisp-golden-ticket'), href: file('OPC25/Golden%20Ticket_AquaGuardian.pdf') },
    ],
  },
  {
    id: 'innate', title: 'Innate', kind: 'Project', link: { text: 'innate.odylytics.com', href: 'https://innate.odylytics.com/' },
    summary: 'An AI cybersecurity solution that detects suspicious interaction patterns to make digital transactions safer.',
    facts: [['My role', 'Co-Founder & CTO, Odylytics'], ['Focus', 'AI cybersecurity'], ['Timeline', '2026']],
    approach: 'Innate treats how a person interacts as their signature. It uses AI to spot interaction patterns that look suspicious, so risky digital transactions can be caught.',
    listTitle: 'My contributions',
    list: ['Built Innate as Chief Technology Officer of the Odylytics team.', 'Presented the product on stage at MoMo Tech Contest 2026.'],
    tags: ['AI', 'Behavioral analytics', 'Cybersecurity'],
    result: 'Second Prize, Student Track, at MoMo Tech Contest 2026.',
    certificates: [{ title: 'MoMo Tech Contest 2026', type: 'Second Prize, Student Track', src: thumb('momo-certificate'), href: file('MoMo26/TD26-6NVNM4-2.pdf') }],
  },
  {
    id: 'movago', title: 'Movago', kind: 'Project', link: { text: 'movago.odylytics.com', href: 'https://movago.odylytics.com/' },
    summary: 'An AI freight invoice verification platform for freight forwarders.',
    facts: [['My role', 'Co-Founder & CTO, Odylytics'], ['Focus', 'AI freight invoice verification'], ['Timeline', '2026']],
    approach: 'Movago extracts and standardises freight charges from PDF invoices and quotations, matches each line item against shipment records and approved rate cards, and flags discrepancies and duplicate invoices with traceable evidence so finance teams can decide payments faster.',
    listTitle: 'My contributions',
    list: ['Built Movago as Chief Technology Officer of the Odylytics team.', 'Took the product from idea to a working platform during the K-Tech College 2026 Hackathon.'],
    tags: ['AI document extraction', 'PDF parsing', 'Invoice matching', 'Duplicate detection'],
    result: 'First Place at the K-Tech College 2026 Hackathon. The pilot target is a 30% cut in invoice processing time.',
    certificates: [{ title: 'K-Tech College 2026 Hackathon', type: 'First Place, AI for Business Innovation', src: thumb('ktech-certificate'), href: file('KTech26/KTech-Hackathon26_1st-Prize_Certificate.pdf') }],
  },
  {
    id: 'pothole', title: 'Pothole Surface Reconstruction', kind: 'Research',
    summary: 'Reconstructing damaged road surfaces with camera imagery, sparse LiDAR, and geometry-informed learning.',
    facts: [['With', 'IMACS and IVS'], ['Presented at', 'CTMIA 2026'], ['Date', '13–14 Aug 2026']],
    approach: 'Camera images and sparse range measurements are combined to recover the shape of the road surface. Depth functions and monotonic neural networks do the reconstruction, and the results feed into autonomous robot navigation.',
    listTitle: 'My contributions',
    list: ['Collaborated on research into reconstructing damaged road surfaces from geometry.', 'Combined RGB cameras, sparse 2D LiDAR, depth functions and monotonic neural networks.', 'Presented the research at Current Topics in Mathematics and Industrial Applications 2026.'],
    tags: ['RGB cameras', '2D LiDAR', 'Depth functions', 'Monotonic neural networks'],
    result: 'Presented at Current Topics in Mathematics and Industrial Applications 2026. There is no paper link for it yet.',
  },
  {
    id: 'gnss', title: 'GNSS-Denied UAV Localization', kind: 'Research', link: { text: 'Code on GitHub', href: 'https://github.com/tuannghia2457/Feature_1_4_nonGPS_sampling_characteristics' },
    summary: 'Locating a drone without GPS, under dense forest canopy or unreliable satellite signal, by matching aerial imagery to reference maps through visual and geometric features.',
    facts: [['Lab', 'IMACS'], ['Field', 'Computer vision and robotics'], ['Stage', 'Paper in preparation']],
    approach: 'Let UAVs keep flying on their own where GNSS is unavailable, using vision and geometry to find their position.',
    approachTitle: 'Goal', listTitle: 'Research focus',
    list: ['Segmentation of terrain features such as forest canopy and rivers.', 'Geometric descriptions of segmented regions with Voronoi diagrams and computational geometry.', 'Shape-based matching, including SABD, between UAV views and reference maps.', 'A query-image pipeline that measures localization error and accuracy.'],
    tags: ['Computer vision', 'Robotics', 'Visual localization', 'Geometric algorithms'],
    resultTitle: 'Status', result: 'Segmentation, Voronoi processing, SABD, and the query-image pipeline are built; matching and accuracy evaluation are being refined.',
  },
  {
    id: 'ivs', title: 'VNX / IVS internship', kind: 'Experience',
    summary: 'Computer Vision Intern at Individual Systems Joint Stock Company (IVS).',
    facts: [['My role', 'Computer Vision Intern'], ['Location', 'Ho Chi Minh City, on-site'], ['Timeline', 'Apr 2026 to now']],
    listTitle: 'My work',
    list: ['Building a GNSS-denied UAV localization system from canopy segmentation, Voronoi diagrams and geometric matching.', 'Working on perception-based path planning and graph construction so robots can navigate on their own where visibility is poor.', 'Building and testing pothole detection and autonomous navigation with LiDAR, ROS, Gazebo, and JetTank.'],
    tags: ['ROS', 'C++', 'Computer Vision', 'LiDAR', 'Gazebo', 'JetTank'],
  },
]

export const courses = [
  ['Ethics of AI (2 ECTS)', 'University of Helsinki', 'November 2026', ['AI ethics', 'Fairness', 'Privacy']],
  ['PyTorch for Deep Learning Professional Certificate', 'DeepLearning.AI', 'October 2026', ['PyTorch', 'Deep Learning', 'Computer Vision']],
  ['Introduction to Cybersecurity', 'Cisco Networking Academy', 'October 2026', ['Cybersecurity', 'Threats and defence']],
  ['Hands-On AI: Introduction to Retrieval-Augmented Generation (RAG)', 'LinkedIn', 'September 2026', ['Artificial Intelligence', 'Retrieval-Augmented Generation (RAG)']],
  ['Microsoft Azure AI Essentials Professional Certificate', 'Microsoft and LinkedIn', 'September 2026', ['Machine Learning', 'Azure AI Studio']],
  ['Learn Git, Learn Linux, Python, OOP and Functional Programming in Python (5 courses)', 'Boot.dev', 'August 2026', ['Git', 'Linux', 'Python']],
].map(([title, issuer, issued, skills]) => ({ title, issuer, issued, skills }))
