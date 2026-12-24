/**
 * Shared demo seed data.
 * Used by the in-memory store (zero-setup demo mode) and by
 * prisma/seed.ts (PostgreSQL mode), so both modes show identical data.
 */
export interface Article {
  id: number; type: string; cat: string; year: number; vol: number; issue: number;
  pages: string; doi: string; title: string; authors: string; aff: string;
  kw: string[]; abs: string; received: string; accepted: string; published: string;
  views: number; downloads: number; citations: number;
}
export interface Review {
  reviewer: string; recommendation: string; comments: string;
  confidential?: string; ratings?: Record<string, number>; date?: string;
}
export interface Manuscript {
  id: string; title: string; authors: string; email: string; cat: string;
  abstract: string; date: string; stage: string; reviewer: string;
  mine: boolean; decision?: string; reviews: Review[]; inviteStatus?: string;
}

export const seedArticles: Article[] = [
  { id: 1, type: 'Research Article', cat: 'Computer Science & AI', year: 2026, vol: 12, issue: 2, pages: '1–14', doi: '10.0000/jst.2026.12.2.01',
    title: 'A Lightweight Deep Learning Model for Real-Time Crop Disease Detection on Mobile Devices',
    authors: 'A. Rahman, S. Saha, M. Islam', aff: 'Dept. of Computer Science, Sample University',
    kw: ['Deep Learning', 'Crop Disease', 'Mobile AI', 'Image Classification'],
    abs: 'Early detection of crop disease is critical for food security in South Asia. This study proposes a lightweight convolutional neural network of only 2.1 million parameters that classifies 14 common leaf diseases directly on a mid-range smartphone, without any internet connection. Trained on 38,000 field images collected across three districts, the model reaches 94.6% accuracy while running at 18 frames per second on device. We further show that quantisation to 8-bit integers reduces model size by 71% with less than 0.8% accuracy loss, making offline deployment practical for smallholder farmers.',
    received: '12 Aug 2026', accepted: '28 Oct 2026', published: '15 Dec 2026', views: 4218, downloads: 1365, citations: 7 },
  { id: 2, type: 'Research Article', cat: 'Engineering', year: 2026, vol: 12, issue: 2, pages: '15–29', doi: '10.0000/jst.2026.12.2.02',
    title: 'Low-Cost Solar-Powered Water Purification Using Recycled Membrane Filters',
    authors: 'S. Karim, R. Chowdhury', aff: 'Dept. of Electrical Engineering, Sample Institute of Technology',
    kw: ['Solar Energy', 'Water Purification', 'Membrane Filtration', 'Sustainability'],
    abs: 'Access to safe drinking water remains a challenge in off-grid communities. We present a solar-powered purification unit built around recycled reverse-osmosis membranes and a 40 W photovoltaic panel. Over a 90-day field trial the system produced an average of 62 litres of potable water per day, removing 99.2% of coliform bacteria and reducing turbidity below 1 NTU. The total build cost of USD 118 and the use of locally available parts make the design suitable for replication by community workshops.',
    received: '03 Sep 2026', accepted: '02 Nov 2026', published: '15 Dec 2026', views: 3102, downloads: 987, citations: 4 },
  { id: 3, type: 'Research Article', cat: 'Environmental Science', year: 2026, vol: 12, issue: 2, pages: '30–44', doi: '10.0000/jst.2026.12.2.03',
    title: 'Flood Vulnerability Mapping of the Sylhet Basin Using GIS and Remote Sensing',
    authors: 'N. Hasan, T. Ahmed, F. Rahman', aff: 'Dept. of Geography & Environment, Sample University',
    kw: ['Flood Risk', 'GIS', 'Remote Sensing', 'Climate Adaptation'],
    abs: 'Recurrent flooding in the Sylhet basin threatens livelihoods and infrastructure. Combining Sentinel-1 imagery, elevation data and land-use records for 2015–2025, this paper builds a composite flood vulnerability index for 312 unions. The model identifies 18% of the basin as highly vulnerable, concentrated along the Surma and Kushiyara rivers, and validates against the 2022 flood extent with 87% spatial agreement. The resulting maps provide planners with a prioritisation tool for embankment maintenance and early-warning placement.',
    received: '19 Aug 2026', accepted: '11 Nov 2026', published: '15 Dec 2026', views: 2874, downloads: 1102, citations: 5 },
  { id: 4, type: 'Research Article', cat: 'Health & Life Science', year: 2026, vol: 12, issue: 2, pages: '45–58', doi: '10.0000/jst.2026.12.2.04',
    title: 'Antibacterial Activity of Selected Medicinal Plants Against Multidrug-Resistant Bacteria',
    authors: 'F. Tanvir, H. Akter', aff: 'Dept. of Biotechnology, Sample Medical College',
    kw: ['Antibacterial', 'Medicinal Plants', 'Drug Resistance', 'Phytochemistry'],
    abs: 'The rise of multidrug-resistant bacteria demands new antimicrobial sources. Ethanolic extracts of five medicinal plants traditionally used in Bangladesh were screened against clinical isolates of Staphylococcus aureus and Escherichia coli. Two extracts showed inhibition zones above 18 mm and minimum inhibitory concentrations of 0.78 mg/mL, comparable to the ciprofloxacin control for one isolate. Phytochemical screening linked activity to flavonoid and alkaloid content, supporting further isolation studies.',
    received: '27 Sep 2026', accepted: '20 Nov 2026', published: '15 Dec 2026', views: 1950, downloads: 640, citations: 2 },
  { id: 5, type: 'Research Article', cat: 'Computer Science & AI', year: 2026, vol: 12, issue: 2, pages: '59–72', doi: '10.0000/jst.2026.12.2.05',
    title: 'Bangla Handwritten Character Recognition with Transfer Learning and Data Augmentation',
    authors: 'M. Islam, A. Rahman', aff: 'Dept. of Computer Science, Sample University',
    kw: ['OCR', 'Bangla', 'Transfer Learning', 'Handwriting'],
    abs: "Handwritten Bangla character recognition is difficult because of the script's compound characters and wide writing variation. Using transfer learning from a pretrained vision transformer and a targeted augmentation strategy that mimics pen-pressure variation, we achieve 96.3% accuracy on a benchmark of 84,000 samples covering 50 basic characters — a 3.1 point improvement over the previous best. Error analysis shows remaining confusion concentrates on five visually similar character pairs, suggesting directions for future work.",
    received: '08 Oct 2026', accepted: '30 Nov 2026', published: '15 Dec 2026', views: 3560, downloads: 1240, citations: 6 },
  { id: 6, type: 'Research Article', cat: 'Physics & Materials', year: 2026, vol: 12, issue: 2, pages: '73–86', doi: '10.0000/jst.2026.12.2.06',
    title: 'Synthesis and Characterisation of Zinc Oxide Nanoparticles for Photocatalytic Dye Degradation',
    authors: 'R. Chowdhury, S. Karim, N. Hasan', aff: 'Dept. of Physics, Sample University',
    kw: ['Nanoparticles', 'ZnO', 'Photocatalysis', 'Wastewater'],
    abs: 'Zinc oxide nanoparticles were synthesised by a green route using leaf extract as a reducing agent and characterised by XRD, SEM and UV–Vis spectroscopy. The particles averaged 28 nm with a band gap of 3.21 eV. Under sunlight, the catalyst degraded 93% of methylene blue dye within 90 minutes and retained 88% efficiency after five reuse cycles, indicating promise for low-cost textile wastewater treatment.',
    received: '15 Sep 2026', accepted: '25 Nov 2026', published: '15 Dec 2026', views: 1644, downloads: 512, citations: 3 },
  { id: 7, type: 'Research Article', cat: 'Computer Science & AI', year: 2025, vol: 11, issue: 2, pages: '101–115', doi: '10.0000/jst.2025.11.2.07',
    title: 'Federated Learning for Privacy-Preserving Health Data Analysis in Rural Clinics',
    authors: 'S. Saha, N. Hasan', aff: 'Dept. of Computer Science, Sample University',
    kw: ['Federated Learning', 'Privacy', 'Health Informatics'],
    abs: 'Rural clinics generate valuable health data that cannot be centralised for privacy and connectivity reasons. We evaluate a federated learning setup across 12 simulated clinic nodes, showing that a shared model for diabetes risk prediction reaches within 1.4% of centralised accuracy while raw patient records never leave each clinic.',
    received: '10 May 2025', accepted: '22 Aug 2025', published: '01 Dec 2025', views: 5120, downloads: 1890, citations: 14 },
  { id: 8, type: 'Case Study', cat: 'Engineering', year: 2025, vol: 11, issue: 1, pages: '33–47', doi: '10.0000/jst.2025.11.1.03',
    title: 'Seismic Retrofitting of Low-Rise Masonry Buildings with Ferrocement Jacketing',
    authors: 'R. Chowdhury, S. Karim', aff: 'Dept. of Civil Engineering, Sample Institute of Technology',
    kw: ['Seismic Retrofit', 'Ferrocement', 'Masonry'],
    abs: 'Low-rise masonry buildings dominate the housing stock of South Asian cities and perform poorly in earthquakes. Cyclic tests on six wall specimens show that ferrocement jacketing increases lateral strength by 86% and ductility by 2.3 times at a cost below 9% of replacement value.',
    received: '02 Jan 2025', accepted: '18 Apr 2025', published: '01 Jun 2025', views: 2980, downloads: 1045, citations: 9 },
  { id: 9, type: 'Review Article', cat: 'Environmental Science', year: 2024, vol: 10, issue: 2, pages: '55–68', doi: '10.0000/jst.2024.10.2.05',
    title: 'Air Quality Trends and Particulate Matter Sources in a Rapidly Growing City',
    authors: 'T. Ahmed, F. Rahman', aff: 'Dept. of Geography & Environment, Sample University',
    kw: ['Air Quality', 'PM2.5', 'Urbanisation'],
    abs: 'Three years of low-cost sensor data from 24 stations reveal a 17% rise in annual PM2.5, with brick kilns and construction dust as the dominant seasonal sources. The study proposes a targeted enforcement calendar that modelling suggests could cut winter peaks by one fifth.',
    received: '14 Feb 2024', accepted: '30 Jul 2024', published: '01 Dec 2024', views: 4410, downloads: 1522, citations: 18 },
];

export const seedManuscripts: Manuscript[] = [
  { id: 'JST-2026-0141', title: 'Smart Irrigation Scheduling Using Soil-Moisture Sensors', authors: 'K. Das, P. Nath', email: 'k.das@example.edu', cat: 'Engineering', abstract: 'Sensor-driven irrigation scheduling for boro rice fields.', date: '18 Dec 2026', stage: 'Under Review', reviewer: 'Dr. N. Hasan', mine: false, reviews: [], inviteStatus: 'accepted' },
  { id: 'JST-2026-0138', title: 'Sentiment Analysis of Bangla Social Media Text', authors: 'S. Saha, M. Islam', email: 'author@demo.journal', cat: 'Computer Science & AI', abstract: 'Transformer-based sentiment analysis for Bangla social media posts.', date: '12 Dec 2026', stage: 'Revision Required', reviewer: 'Prof. Dr. A. Rahman', mine: true, reviews: [{ reviewer: 'Prof. Dr. A. Rahman', recommendation: 'Major revision', comments: 'Please expand the dataset description and add error analysis for dialectal text.' }] },
  { id: 'JST-2026-0135', title: 'Microplastic Contamination in Urban River Sediments', authors: 'H. Akter, T. Ahmed', email: 'h.akter@example.edu', cat: 'Environmental Science', abstract: 'Microplastic counts in sediment samples from three urban rivers.', date: '05 Dec 2026', stage: 'Accepted', reviewer: 'Dr. F. Tanvir', mine: false, reviews: [{ reviewer: 'Dr. F. Tanvir', recommendation: 'Accept', comments: 'Well-designed study, minor typographical fixes only.' }] },
  { id: 'JST-2026-0144', title: 'Telemedicine Adoption Among Rural Patients: A Survey Study', authors: 'F. Tanvir, H. Akter', email: 'f.tanvir@example.edu', cat: 'Health & Life Science', abstract: 'Survey of 640 rural patients on telemedicine awareness and use.', date: '21 Dec 2026', stage: 'Submitted', reviewer: '', mine: false, reviews: [] },
  { id: 'JST-2026-0142', title: 'Low-Resource Machine Translation for Sylheti Dialect', authors: 'S. Saha', email: 'author@demo.journal', cat: 'Computer Science & AI', abstract: 'Building a parallel corpus and baseline MT system for Sylheti–Bangla translation.', date: '19 Dec 2026', stage: 'Under Review', reviewer: 'Dr. N. Hasan', mine: true, reviews: [], inviteStatus: 'accepted' },
  { id: 'JST-2026-0145', title: 'Dengue Risk Prediction Using Weather and Mobility Data', authors: 'N. Hasan, K. Das', email: 'n.hasan@example.edu', cat: 'Health & Life Science', abstract: 'Gradient boosting model predicting dengue outbreaks four weeks ahead.', date: '22 Dec 2026', stage: 'Screening', reviewer: '', mine: false, reviews: [], inviteStatus: 'invited' },
  { id: 'JST-2026-0146', title: 'Energy-Efficient Routing in Wireless Sensor Networks', authors: 'P. Nath, S. Karim', email: 'p.nath@example.edu', cat: 'Engineering', abstract: 'Cluster-head rotation protocol extending sensor network lifetime by 31%.', date: '23 Dec 2026', stage: 'Submitted', reviewer: '', mine: false, reviews: [], inviteStatus: 'invited' },
];

export const seedReviewers = ['Dr. N. Hasan', 'Prof. Dr. S. Karim', 'Dr. F. Tanvir', 'Prof. Dr. A. Rahman'];

/** Archive issues, including older volumes with no seeded articles (sample counts). */
export const seedIssues = [
  { vol: 12, issue: 2, year: 2026, count: 6 },
  { vol: 12, issue: 1, year: 2026, count: 8 },
  { vol: 11, issue: 2, year: 2025, count: 9 },
  { vol: 11, issue: 1, year: 2025, count: 7 },
  { vol: 10, issue: 2, year: 2024, count: 8 },
  { vol: 10, issue: 1, year: 2024, count: 8 },
  { vol: 9, issue: 2, year: 2023, count: 7 },
  { vol: 9, issue: 1, year: 2023, count: 6 },
];

export const seedUsers = [
  { id: 1, name: 'Santosh Saha', email: 'author@demo.journal', role: 'author', affiliation: 'Dept. of Computer Science, SUST' },
  { id: 2, name: 'Dr. N. Hasan', email: 'reviewer@demo.journal', role: 'reviewer', affiliation: 'Dept. of Biotechnology, Sample Medical College' },
  { id: 3, name: 'Prof. Dr. A. Rahman', email: 'editor@demo.journal', role: 'editor', affiliation: 'Editor-in-Chief, Journal of Science & Technology' },
  { id: 4, name: 'Prof. Dr. S. Karim', email: 's.karim@demo.journal', role: 'reviewer', affiliation: 'Dept. of Electrical Engineering, Sample Institute of Technology' },
  { id: 5, name: 'Dr. F. Tanvir', email: 'f.tanvir@demo.journal', role: 'reviewer', affiliation: 'Dept. of Biotechnology, Sample Medical College' },
];
