import heroStudioImg from '../assets/images/hero_attestation_studio_1795778941449.jpg';
import heroCorridorImg from '../assets/images/hero_global_corridor_1795778944886.jpg';
import educationalDocsImg from '../assets/images/service_educational_docs_1795778944762.jpg';
import personalPassportImg from '../assets/images/service_personal_passport_1795778945891.jpg';
import commercialTradeImg from '../assets/images/service_commercial_trade_1795778947427.jpg';

export const PLATFORM_IMAGES = {
  heroStudio: heroStudioImg,
  heroCorridor: heroCorridorImg,
  educational: educationalDocsImg,
  personal: personalPassportImg,
  commercial: commercialTradeImg,
} as const;

export type ServiceCategoryId = 'educational' | 'personal' | 'commercial' | 'pcc';

export interface ServiceCategory {
  id: ServiceCategoryId;
  index: string;
  shortName: string;
  title: string;
  subtitle: string;
  description: string;
  ctaLabel: string;
  image?: string;
  imageAlt: string;
  items: string[];
  typicalUseCases: string[];
  typicalAuthorities: string[];
  preparationNote: string;
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'educational',
    index: '01',
    shortName: 'Educational',
    title: 'Educational Certificate Attestation',
    subtitle: 'Academic credentials prepared for overseas employment, higher studies, and licensing.',
    description:
      'Structured authentication guidance for Indian university degrees, diplomas, and transcripts—covering state HRD procedures, SDM channels where permitted, MEA Apostille, and destination embassy attestation.',
    ctaLabel: 'Explore Educational Services',
    image: PLATFORM_IMAGES.educational,
    imageAlt:
      'Embossed university degree certificate, academic transcript folder, and navy diploma cover on a studio verification desk',
    items: [
      'Degree Certificate Attestation',
      'Diploma Certificate Attestation',
      'HRD Attestation',
      'WES Document Attestation',
      'Educational Certificate Verification',
    ],
    typicalUseCases: [
      'Work visa and employment contract processing abroad',
      'International university admissions and equivalency reviews',
      'Professional healthcare, engineering, and teaching registrations',
    ],
    typicalAuthorities: [
      'Issuing University / Board Verification (where applicable)',
      'State HRD Department or Sub-Divisional Magistrate (SDM)',
      'Ministry of External Affairs (MEA) — Apostille or Attestation',
      'Destination Country Embassy / Consulate (for non-Hague nations)',
    ],
    preparationNote:
      'Original degree or diploma certificates, semester mark sheets (where requested by the state HRD or destination authority), and a clear passport copy are typically reviewed before confirming the route.',
  },
  {
    id: 'personal',
    index: '02',
    shortName: 'Personal',
    title: 'Personal Certificate Attestation',
    subtitle: 'Civil registry and family documentation authenticated for residency and dependent visas.',
    description:
      'Careful handling and requirement verification for civil records issued across Indian municipalities and registrars, helping families prepare accurate paperwork for relocation, sponsorship, and schooling abroad.',
    ctaLabel: 'Explore Personal Services',
    image: PLATFORM_IMAGES.personal,
    imageAlt:
      'Organized family passports, civil registry folders, and personal documentation arranged on a stone surface in daylight',
    items: [
      'Birth Certificate Attestation',
      'Marriage Certificate Attestation',
      'Divorce Certificate Attestation',
      'Personal Document Verification',
      'Supporting Certificate Attestation',
    ],
    typicalUseCases: [
      'Spouse and dependent family residence visa applications',
      'Overseas school enrolment and child sponsorship records',
      'Long-term residency, naturalisation, and civil registration abroad',
    ],
    typicalAuthorities: [
      'Notary Public & State Home Department / SDM Authentication',
      'Ministry of External Affairs (MEA) — Apostille or Attestation',
      'Destination Embassy / Consulate Authentication (where required)',
    ],
    preparationNote:
      'Ensure names, dates, and parent or spouse details match your valid Indian passport consistently before initiating state or MEA authentication.',
  },
  {
    id: 'commercial',
    index: '03',
    shortName: 'Commercial',
    title: 'Commercial Certificate Attestation',
    subtitle: 'Corporate, export, and legal records legalized for cross-border trade and entity setup.',
    description:
      'Dedicated coordination for Indian exporters, subsidiaries, and business owners requiring Chamber of Commerce authentication, MEA legalization, and foreign embassy attestation for international transactions.',
    ctaLabel: 'Explore Commercial Services',
    image: PLATFORM_IMAGES.commercial,
    imageAlt:
      'Bound international commercial agreements and corporate legal dossier on a boardroom table overlooking a financial district skyline',
    items: [
      'Business Certificate Attestation',
      'Commercial Invoice Attestation',
      'Power of Attorney Attestation',
      'Company Document Verification',
      'Commercial Document Authentication',
    ],
    typicalUseCases: [
      'International subsidiary registration and branch office licensing',
      'Export shipments, letters of credit, and customs clearance',
      'Cross-border Power of Attorney, board resolutions, and contracts',
    ],
    typicalAuthorities: [
      'Recognised Chamber of Commerce Authentication',
      'Ministry of External Affairs (MEA) Legalization / Apostille',
      'Destination Embassy / Commercial Attaché Attestation',
    ],
    preparationNote:
      'Commercial documents generally require company letterhead, authorised signatory verification, and supporting corporate registration proof depending on the receiving country.',
  },
  {
    id: 'pcc',
    index: '04',
    shortName: 'PCC Services',
    title: 'PCC Attestation & Verification',
    subtitle: 'Police Clearance Certificate authentication guidance for immigration and work permits.',
    description:
      'End-to-end procedural guidance for authenticating Police Clearance Certificates issued through Regional Passport Offices (RPO) or state police authorities for international employment and migration.',
    ctaLabel: 'Explore PCC Services',
    image: PLATFORM_IMAGES.heroStudio,
    imageAlt:
      'Document verification specialist reviewing an official certificate and passport folder at a consular desk',
    items: [
      'Police Clearance Certificate Assistance',
      'PCC Attestation Guidance',
      'PCC Document Verification',
      'Country-Specific PCC Requirements',
    ],
    typicalUseCases: [
      'Long-term work visas and overseas corporate onboarding',
      'Permanent residency and skilled migration filings',
      'Regulated international roles in healthcare, aviation, and finance',
    ],
    typicalAuthorities: [
      'Regional Passport Office (RPO) / Issuing Police Authority Check',
      'MEA Apostille (for Hague member countries)',
      'MEA + Destination Embassy Attestation (for non-Hague countries)',
    ],
    preparationNote:
      'Because PCC validity windows are strictly enforced by destination immigration authorities, confirm issuing-format rules (RPO vs. State Police) before submitting for attestation.',
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  shortTitle: string;
  description: string;
  detail: string;
  deliverable: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Select Your Document',
    shortTitle: 'Select Document',
    description: 'Choose educational, personal, commercial or PCC-related services.',
    detail:
      'Identify whether your paperwork falls under academic degrees, civil records, corporate trade documents, or police clearance certificates. Each category follows a distinct issuing-authority sequence in India.',
    deliverable: 'Category & pathway scope identified',
  },
  {
    number: '02',
    title: 'Share Your Requirements',
    shortTitle: 'Share Details',
    description: 'Submit your enquiry and provide relevant document details.',
    detail:
      'Tell us your destination country, issuing state in India, and the specific documents you need authenticated. Our advisory desk reviews your requirements before you send any physical originals.',
    deliverable: 'Tailored checklist & confirmation',
  },
  {
    number: '03',
    title: 'Document Verification',
    shortTitle: 'Verification',
    description: 'Get guidance on applicable verification and authentication requirements.',
    detail:
      'We outline the required pre-authentication checks—such as Notary, State HRD, Home Department, SDM, or Chamber of Commerce—and flag name mismatches or supporting document gaps early.',
    deliverable: 'Pre-submission compliance check',
  },
  {
    number: '04',
    title: 'Attestation & Apostille Process',
    shortTitle: 'Attestation',
    description: 'Receive assistance with the applicable authority and embassy procedures.',
    detail:
      'Your documents move through the confirmed MEA Apostille or Embassy Attestation sequence with structured status updates at each authority milestone.',
    deliverable: 'Official MEA / Embassy authentication',
  },
  {
    number: '05',
    title: 'Document Collection or Delivery',
    shortTitle: 'Delivery',
    description: 'Provide clear information about available collection and delivery options.',
    detail:
      'Once authentication is complete, receive clear confirmation of sealed dispatch, secure courier handoff, or scheduled collection options based on your location in India.',
    deliverable: 'Verified documents returned securely',
  },
];

export interface WhyChooseItem {
  index: string;
  title: string;
  description: string;
}

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    index: '01',
    title: 'Professional Document Assistance',
    description:
      'Every enquiry is reviewed with careful attention to issuing-state norms, document legibility, and destination rules before any authority filing begins.',
  },
  {
    index: '02',
    title: 'Educational & Personal Document Expertise',
    description:
      'Focused procedural guidance across university degrees, diplomas, HRD workflows, and municipal birth, marriage, and personal records across India.',
  },
  {
    index: '03',
    title: 'Commercial Document Support',
    description:
      'Structured coordination for Chamber of Commerce, MEA legalization, and consular processing on invoices, powers of attorney, and corporate filings.',
  },
  {
    index: '04',
    title: 'Country-Specific Process Guidance',
    description:
      'Clear distinction between Hague Apostille pathways and Embassy Attestation sequences so you avoid unnecessary steps or rejected submissions.',
  },
  {
    index: '05',
    title: 'Transparent Communication',
    description:
      'Straightforward explanations of required authorities, supporting records, and current procedural steps without hidden conditions or vague promises.',
  },
  {
    index: '06',
    title: 'Dedicated Customer Assistance',
    description:
      'Responsive specialist guidance from your initial document review through each verification stage until final return.',
  },
  {
    index: '07',
    title: 'Convenient Enquiry Process',
    description:
      'Start online from anywhere in India by sharing your document category and destination country to receive structured next steps.',
  },
  {
    index: '08',
    title: 'Secure Document Handling Practices',
    description:
      'Disciplined intake logging, protective archival sleeves, and tracked movement protocols designed to safeguard irreplaceable original certificates.',
  },
];

export type CountryRegion = 'Gulf / GCC' | 'Europe' | 'Americas & Oceania';
export type PathwayType = 'Embassy Attestation' | 'MEA Apostille' | 'Apostille / Embassy';

export interface CountryDestination {
  id: string;
  name: string;
  iso: string;
  flag: string;
  region: CountryRegion;
  pathway: PathwayType;
  hagueStatus: string;
  /** Coordinates on the 1000x500 custom SVG world map */
  mapX: number;
  mapY: number;
  summary: string;
  commonCategories: string[];
  typicalSequence: string[];
  note: string;
}

export const COUNTRY_DESTINATIONS: CountryDestination[] = [
  {
    id: 'uae',
    name: 'UAE',
    iso: 'AE',
    flag: '🇦🇪',
    region: 'Gulf / GCC',
    pathway: 'Embassy Attestation',
    hagueStatus: 'Non-Hague Destination',
    mapX: 642,
    mapY: 235,
    summary:
      'Indian documents intended for UAE employment, family residency, or business setup typically follow the Embassy Attestation pathway followed by MOFA attestation in the UAE.',
    commonCategories: ['Degree & Diploma', 'Birth & Marriage', 'Commercial & POA', 'PCC'],
    typicalSequence: [
      'Notary / State Authentication (HRD, Home Dept, or SDM as applicable)',
      'Ministry of External Affairs (MEA) Attestation in India',
      'UAE Embassy / Consulate Attestation in India',
      'Ministry of Foreign Affairs (MOFA) in UAE (upon arrival or via local coordination)',
    ],
    note: 'Specific HRD vs. SDM eligibility depends on document category and current UAE Embassy circulars.',
  },
  {
    id: 'saudi-arabia',
    name: 'Saudi Arabia',
    iso: 'SA',
    flag: '🇸🇦',
    region: 'Gulf / GCC',
    pathway: 'Apostille / Embassy',
    hagueStatus: 'Hague Convention Member (Case-Verified)',
    mapX: 616,
    mapY: 242,
    summary:
      'Saudi Arabia is a Hague Apostille Convention member, making MEA Apostille applicable for many documents; select employment, academic, or commercial cases may still specify embassy or cultural attaché rules.',
    commonCategories: ['Degree & Technical Diploma', 'Personal & Family', 'Commercial Invoices', 'PCC'],
    typicalSequence: [
      'Preliminary State / Notary / Chamber Verification as required',
      'MEA Apostille (or MEA Attestation where Embassy route is requested)',
      'Additional employer or Saudi mission verification if specifically mandated',
    ],
    note: 'Requirements for Saudi Arabia vary by visa category and receiving authority; confirmed prior to submission.',
  },
  {
    id: 'qatar',
    name: 'Qatar',
    iso: 'QA',
    flag: '🇶🇦',
    region: 'Gulf / GCC',
    pathway: 'Embassy Attestation',
    hagueStatus: 'Non-Hague Destination',
    mapX: 632,
    mapY: 233,
    summary:
      'Documents for Qatar employment visas, family sponsorship, and corporate filings require multi-stage Indian and Qatar Embassy attestation.',
    commonCategories: ['Educational Degrees & Transcripts', 'Marriage & Birth', 'Commercial Records', 'PCC'],
    typicalSequence: [
      'Issuing State / HRD / Home Department or Chamber Authentication',
      'Ministry of External Affairs (MEA) Attestation',
      'Embassy of the State of Qatar Attestation in India',
    ],
    note: 'Educational attestation for Qatar frequently requires supporting mark sheets and bona fide / verification letters depending on university mode of study.',
  },
  {
    id: 'kuwait',
    name: 'Kuwait',
    iso: 'KW',
    flag: '🇰🇼',
    region: 'Gulf / GCC',
    pathway: 'Embassy Attestation',
    hagueStatus: 'Non-Hague Destination',
    mapX: 622,
    mapY: 221,
    summary:
      'Kuwait requires formal Embassy Attestation for Indian educational, civil, PCC, and commercial records used in residency or business procedures.',
    commonCategories: ['Degree & Diploma', 'PCC Verification', 'Personal Certificates', 'Commercial'],
    typicalSequence: [
      'State / SDM / Chamber of Commerce Pre-Authentication',
      'Ministry of External Affairs (MEA) Attestation',
      'Embassy of Kuwait Attestation in India',
    ],
    note: 'PCC attestation for Kuwait carries strict validity and issuing-authority criteria that are reviewed before filing.',
  },
  {
    id: 'oman',
    name: 'Oman',
    iso: 'OM',
    flag: '🇴🇲',
    region: 'Gulf / GCC',
    pathway: 'MEA Apostille',
    hagueStatus: 'Hague Apostille Convention Member',
    mapX: 651,
    mapY: 247,
    summary:
      'As a Hague Convention member, Oman accepts MEA Apostille on eligible Indian educational, personal, and commercial documents.',
    commonCategories: ['Degree & Diploma', 'Birth & Marriage', 'PCC', 'Commercial Documents'],
    typicalSequence: [
      'State / SDM / Chamber of Commerce Authentication (by category)',
      'Ministry of External Affairs (MEA) Apostille Sticker & Seal',
    ],
    note: 'Certain commercial or specialized institutional filings may request additional verification; confirm with our desk.',
  },
  {
    id: 'bahrain',
    name: 'Bahrain',
    iso: 'BH',
    flag: '🇧🇭',
    region: 'Gulf / GCC',
    pathway: 'MEA Apostille',
    hagueStatus: 'Hague Apostille Convention Member',
    mapX: 629,
    mapY: 229,
    summary:
      'Bahrain is a signatory to the Hague Apostille Convention, streamlining authentication through the Indian MEA Apostille process for eligible records.',
    commonCategories: ['Educational Certificates', 'Civil & Family Records', 'PCC', 'Commercial'],
    typicalSequence: [
      'Applicable State / SDM / Chamber Verification',
      'Ministry of External Affairs (MEA) Apostille',
    ],
    note: 'Verify whether your Bahraini employer or authority requests State HRD specifically prior to MEA Apostille.',
  },
  {
    id: 'germany',
    name: 'Germany',
    iso: 'DE',
    flag: '🇩🇪',
    region: 'Europe',
    pathway: 'MEA Apostille',
    hagueStatus: 'Hague Apostille Convention Member',
    mapX: 517,
    mapY: 147,
    summary:
      'MEA Apostille supports Indian civil, academic, and corporate documents presented in Germany, subject to specific German mission and local Standesamt or university verification rules.',
    commonCategories: ['Marriage & Birth', 'Educational Degrees', 'PCC', 'Corporate Filings'],
    typicalSequence: [
      'State Home Department / HRD / SDM Authentication',
      'Ministry of External Affairs (MEA) Apostille',
      'Sworn German translation where requested by the receiving authority',
    ],
    note: 'German authorities occasionally apply specific verification procedures for civil status records; always verify before submission.',
  },
  {
    id: 'france',
    name: 'France',
    iso: 'FR',
    flag: '🇫🇷',
    region: 'Europe',
    pathway: 'MEA Apostille',
    hagueStatus: 'Hague Apostille Convention Member',
    mapX: 493,
    mapY: 162,
    summary:
      'Eligible Indian birth, marriage, educational, and commercial records for France are authenticated via the MEA Apostille channel.',
    commonCategories: ['Birth & Marriage', 'Degree & Transcripts', 'PCC', 'Business Agreements'],
    typicalSequence: [
      'State / SDM / Chamber Pre-Verification',
      'Ministry of External Affairs (MEA) Apostille',
    ],
    note: 'French civil registries (Mairie) may specify recent issuance dates for birth certificates—confirm prior to apostilling.',
  },
  {
    id: 'italy',
    name: 'Italy',
    iso: 'IT',
    flag: '🇮🇹',
    region: 'Europe',
    pathway: 'MEA Apostille',
    hagueStatus: 'Hague Apostille Convention Member',
    mapX: 521,
    mapY: 175,
    summary:
      'Italy accepts MEA Apostille for Indian public documents, frequently paired with academic Declaration of Value (DOV) or translation steps for study visas.',
    commonCategories: ['Academic Degrees (DOV prep)', 'Birth & Marriage', 'PCC', 'Commercial'],
    typicalSequence: [
      'State HRD / Home Department / SDM Authentication (as applicable)',
      'Ministry of External Affairs (MEA) Apostille',
    ],
    note: 'Italian consulates in India maintain specific regional jurisdictions and HRD preferences for academic filings.',
  },
  {
    id: 'spain',
    name: 'Spain',
    iso: 'ES',
    flag: '🇪🇸',
    region: 'Europe',
    pathway: 'MEA Apostille',
    hagueStatus: 'Hague Apostille Convention Member',
    mapX: 477,
    mapY: 182,
    summary:
      'Indian documents for Spanish work permits, student visas, and family reunification are authenticated through the MEA Apostille process.',
    commonCategories: ['PCC Apostille', 'Birth & Marriage', 'Educational Degrees', 'Commercial'],
    typicalSequence: [
      'State / SDM / RPO Format Verification',
      'Ministry of External Affairs (MEA) Apostille',
    ],
    note: 'Spain typically imposes strict validity windows on apostilled Police Clearance Certificates and medical records.',
  },
  {
    id: 'uk',
    name: 'United Kingdom',
    iso: 'GB',
    flag: '🇬🇧',
    region: 'Europe',
    pathway: 'MEA Apostille',
    hagueStatus: 'Hague Apostille Convention Member',
    mapX: 482,
    mapY: 141,
    summary:
      'For UK employment, legal, family, or corporate requirements where formal legalization is requested, MEA Apostille authenticates Indian public documents.',
    commonCategories: ['Personal Certificates', 'Educational Degrees', 'Power of Attorney', 'Commercial'],
    typicalSequence: [
      'Notary / State / SDM / Chamber Pre-Authentication',
      'Ministry of External Affairs (MEA) Apostille',
    ],
    note: 'Confirm whether your UK receiving institution requires an Apostille or direct digital credential verification.',
  },
  {
    id: 'usa',
    name: 'United States',
    iso: 'US',
    flag: '🇺🇸',
    region: 'Americas & Oceania',
    pathway: 'MEA Apostille',
    hagueStatus: 'Hague Apostille Convention Member',
    mapX: 215,
    mapY: 185,
    summary:
      'The United States recognizes MEA Apostille on eligible Indian personal, legal, and corporate documents, alongside university credential evaluation where applicable.',
    commonCategories: ['Birth & Marriage', 'WES / Academic Support', 'Power of Attorney', 'Corporate'],
    typicalSequence: [
      'State / SDM / Chamber Authentication',
      'Ministry of External Affairs (MEA) Apostille',
    ],
    note: 'US universities and licensing boards often specify sealed university transcript procedures in addition to or instead of apostille.',
  },
  {
    id: 'australia',
    name: 'Australia',
    iso: 'AU',
    flag: '🇦🇺',
    region: 'Americas & Oceania',
    pathway: 'MEA Apostille',
    hagueStatus: 'Hague Apostille Convention Member',
    mapX: 842,
    mapY: 368,
    summary:
      'Australia accepts MEA Apostille for Indian public documents presented for legal, civil, business, or formal migration purposes.',
    commonCategories: ['Civil Certificates', 'Educational Records', 'PCC', 'Commercial Filings'],
    typicalSequence: [
      'Applicable State / SDM / Chamber Authentication',
      'Ministry of External Affairs (MEA) Apostille',
    ],
    note: 'Verify whether your Australian skills-assessment body requires apostille or certified copies.',
  },
  {
    id: 'canada',
    name: 'Canada',
    iso: 'CA',
    flag: '🇨🇦',
    region: 'Americas & Oceania',
    pathway: 'MEA Apostille',
    hagueStatus: 'Hague Apostille Convention Member',
    mapX: 235,
    mapY: 132,
    summary:
      'Canada is a party to the Hague Apostille Convention, allowing eligible Indian documents to be authenticated through MEA Apostille alongside WES/ECA guidance where needed.',
    commonCategories: ['WES Document Support', 'Birth & Marriage', 'PCC', 'Commercial & POA'],
    typicalSequence: [
      'State / SDM / Chamber Authentication',
      'Ministry of External Affairs (MEA) Apostille',
    ],
    note: 'Academic immigration filings for Canada generally follow WES / ECA university verification alongside apostille only when specifically requested.',
  },
];

export interface ComparisonRow {
  criterion: string;
  apostille: string;
  embassy: string;
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    criterion: 'Destination Applicability',
    apostille: 'Countries that are contracting parties to the 1961 Hague Apostille Convention.',
    embassy: 'Countries outside the Hague Convention, or specific institutional cases requiring consular legalization.',
  },
  {
    criterion: 'Primary Final Authority in India',
    apostille: 'Ministry of External Affairs (MEA), Government of India issues a standardized Apostille sticker.',
    embassy: 'MEA Attestation followed by the Destination Country Embassy or Consulate in India.',
  },
  {
    criterion: 'Pre-Authentication Stage',
    apostille: 'State HRD, Home Department, SDM, or Chamber of Commerce depending on document type.',
    embassy: 'Mandatory State HRD, Home Department, SDM, or Chamber of Commerce per destination embassy norms.',
  },
  {
    criterion: 'Post-Arrival Legalization',
    apostille: 'Generally recognized directly in the destination Hague member country without further embassy stamping.',
    embassy: 'Often followed by Ministry of Foreign Affairs (MOFA) attestation inside the destination country.',
  },
  {
    criterion: 'Eligible Document Scope',
    apostille: 'Educational degrees, civil certificates (birth/marriage), PCC, and eligible commercial documents.',
    embassy: 'Educational, personal, PCC, and commercial trade/corporate records subject to embassy rules.',
  },
];

export type GuideCategory = 'All' | 'Educational' | 'Personal' | 'Commercial' | 'Process & Countries';

export interface KnowledgeGuide {
  id: string;
  title: string;
  category: Exclude<GuideCategory, 'All'>;
  readTime: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
  linkedServiceCategory: ServiceCategoryId;
  sections: {
    heading: string;
    body: string;
    checklist?: string[];
  }[];
}

export const KNOWLEDGE_GUIDES: KnowledgeGuide[] = [
  {
    id: 'docs-required-embassy-attestation-india',
    title: 'Documents Required for Embassy Attestation in India',
    category: 'Process & Countries',
    readTime: '5 min read',
    featured: true,
    excerpt:
      'A clear overview of original certificates, identity proofs, and supporting paperwork typically reviewed before initiating State, MEA, and Embassy attestation.',
    image: PLATFORM_IMAGES.heroStudio,
    imageAlt: 'Consular specialist inspecting original certificates and passport folders at a desk',
    linkedServiceCategory: 'educational',
    sections: [
      {
        heading: 'Core Documents Reviewed Across Categories',
        body: 'Before submitting any file to Indian state departments, the Ministry of External Affairs (MEA), or a foreign embassy, confirming document condition and name consistency helps prevent costly rejections.',
        checklist: [
          'Original certificate (un-laminated, or professionally verified if previously laminated)',
          'Clear photocopy of the valid Indian passport (front and back bio pages)',
          'Supporting academic transcripts, mark sheets, or university verification letters (for educational filings where requested)',
          'Authorised signatory ID and company letterhead cover note (for commercial documents)',
        ],
      },
      {
        heading: 'Why Requirements Vary by Issuing State & Embassy',
        body: 'Each Indian state maintains its own authentication department (HRD for educational, Home Department for personal) alongside Sub-Divisional Magistrate (SDM) pathways where accepted by the receiving embassy. Always confirm the exact authority chain before dispatching original paperwork.',
      },
    ],
  },
  {
    id: 'mea-apostille-process-explained',
    title: 'MEA Apostille Process Explained',
    category: 'Process & Countries',
    readTime: '4 min read',
    excerpt:
      'How the Ministry of External Affairs Apostille sticker works for Hague Convention countries and what pre-verification steps come first.',
    image: PLATFORM_IMAGES.heroCorridor,
    imageAlt: 'Modern international diplomatic and commercial district skyline at blue hour',
    linkedServiceCategory: 'educational',
    sections: [
      {
        heading: 'What an MEA Apostille Confirms',
        body: 'An Apostille issued by the Ministry of External Affairs verifies the authenticity of the signature, seal, or stamp on an Indian public document so it is legally recognized in other Hague Apostille Convention member states.',
        checklist: [
          'Step 1: Preliminary verification by Notary and State Authority (HRD / Home Dept / SDM) or Chamber of Commerce',
          'Step 2: Submission through authorized MEA processing channels',
          'Step 3: Issuance of the unique, QR-verifiable MEA Apostille sticker affixed to the reverse of the document',
        ],
      },
      {
        heading: 'Important Eligibility Considerations',
        body: 'The Apostille is valid only for destination countries that are members of the Hague Convention. If your destination is a non-Hague nation (such as the UAE, Qatar, or Kuwait), Embassy Attestation is required instead.',
      },
    ],
  },
  {
    id: 'degree-certificate-attestation-guide',
    title: 'Degree Certificate Attestation Guide',
    category: 'Educational',
    readTime: '5 min read',
    excerpt:
      'Navigating University verification, State HRD attestation, SDM alternatives, and Embassy legalization for Indian bachelor’s and master’s degrees.',
    image: PLATFORM_IMAGES.educational,
    imageAlt: 'University degree certificate and academic transcript folder on stone desk',
    linkedServiceCategory: 'educational',
    sections: [
      {
        heading: 'Preparing Academic Records for International Use',
        body: 'Overseas employers, ministries of labour, and international universities require proof that an Indian degree was issued by a recognised institution. The exact verification sequence depends on your destination country and the state where the university is located.',
        checklist: [
          'Original final Degree Certificate (provisional certificates are accepted only by select authorities)',
          'All semester or annual mark sheets / consolidated transcript',
          'Passport copy matching the graduate name on the certificate',
          'Offer letter or admission confirmation (requested by certain embassies or HRD offices)',
        ],
      },
      {
        heading: 'HRD vs. SDM Pathways',
        body: 'Some destinations and professional licensing boards strictly require State HRD authentication directly from the state of university issuance, whereas others accept SDM authentication prior to MEA processing. Confirm this rule before starting.',
      },
    ],
  },
  {
    id: 'birth-certificate-attestation-requirements',
    title: 'Birth Certificate Attestation Requirements',
    category: 'Personal',
    readTime: '4 min read',
    excerpt:
      'Essential formatting, municipal registrar details, and authentication steps for child dependent visas, overseas schooling, and residency.',
    image: PLATFORM_IMAGES.personal,
    imageAlt: 'Personal civil certificates and passports neatly arranged on travertine',
    linkedServiceCategory: 'personal',
    sections: [
      {
        heading: 'Format & Municipal Registration Checks',
        body: 'Ensure your birth certificate is issued by a recognized Municipal Corporation, Gram Panchayat, or Registrar of Births & Deaths with clear official stamps or digital QR registration details.',
        checklist: [
          'Original municipal or registrar-issued Birth Certificate',
          'Exact spelling alignment of child and parent names with valid passports',
          'Copy of applicant and parent passports',
          'Certified translation if issued exclusively in a regional language without English text',
        ],
      },
      {
        heading: 'Authentication Pathway',
        body: 'Personal birth records typically undergo Notary and State Home Department (or SDM) verification before receiving an MEA Apostille (Hague destinations) or MEA + Embassy Attestation (non-Hague destinations).',
      },
    ],
  },
  {
    id: 'marriage-certificate-attestation-process',
    title: 'Marriage Certificate Attestation Process',
    category: 'Personal',
    readTime: '4 min read',
    excerpt:
      'Step-by-step guidance for authenticating registered Indian marriage certificates for spouse visas and family sponsorship abroad.',
    image: PLATFORM_IMAGES.personal,
    imageAlt: 'Family travel dossiers and civil documents on a bright architectural table',
    linkedServiceCategory: 'personal',
    sections: [
      {
        heading: 'Preparing Your Marriage Certificate',
        body: 'Foreign immigration authorities generally require a government-registered Marriage Certificate issued by the Registrar of Marriages rather than solely a religious ceremony certificate.',
        checklist: [
          'Original Registrar-issued Marriage Certificate',
          'Passport copies of both spouses showing consistent names and dates of birth',
          'State Home Department / SDM verification followed by MEA Apostille or Embassy Attestation',
        ],
      },
      {
        heading: 'Avoiding Common Delays',
        body: 'Minor discrepancies in maiden vs. married surnames or missing registrar signatures can pause embassy processing. Reviewing scans with a document specialist first prevents avoidable resubmissions.',
      },
    ],
  },
  {
    id: 'commercial-document-attestation-guide',
    title: 'Commercial Document Attestation Guide',
    category: 'Commercial',
    readTime: '5 min read',
    excerpt:
      'How Chamber of Commerce authentication, MEA legalization, and consular stamps apply to invoices, Powers of Attorney, and corporate charters.',
    image: PLATFORM_IMAGES.commercial,
    imageAlt: 'International commercial agreements and corporate files on a boardroom table',
    linkedServiceCategory: 'commercial',
    sections: [
      {
        heading: 'Commonly Attested Corporate Records',
        body: 'Indian enterprises expanding overseas or exporting goods regularly authenticate legal and trade documentation so foreign registries, customs authorities, and banks can act on them.',
        checklist: [
          'Certificate of Incorporation, Memorandum & Articles of Association (MOA/AOA)',
          'Board Resolutions and Commercial Power of Attorney (POA)',
          'Commercial Invoices, Certificates of Origin, and Agency Agreements',
          'Covering letter on company letterhead with authorized director signature and ID proof',
        ],
      },
      {
        heading: 'Mandatory Chamber of Commerce Step',
        body: 'Unlike educational or personal documents, commercial paperwork begins with verification by an authorized Indian Chamber of Commerce before proceeding to the Ministry of External Affairs and the destination embassy.',
      },
    ],
  },
  {
    id: 'pcc-verification-and-attestation',
    title: 'PCC Verification and Attestation',
    category: 'Process & Countries',
    readTime: '4 min read',
    excerpt:
      'Understanding Regional Passport Office (RPO) vs. State Police Clearance Certificates, validity timelines, and international attestation steps.',
    image: PLATFORM_IMAGES.heroStudio,
    imageAlt: 'Specialist examining passport and clearance documents',
    linkedServiceCategory: 'pcc',
    sections: [
      {
        heading: 'Choosing the Right Issuing Format',
        body: 'Most foreign embassies and immigration ministries prefer a Police Clearance Certificate issued by the Regional Passport Office (RPO / Passport Seva) rather than a local station letter—verify your destination rule before applying.',
        checklist: [
          'Original PCC with legible signature, seal, and matching passport number',
          'Valid passport bio-page copy',
          'Confirmation of remaining validity window (often 3 to 6 months from issuance)',
        ],
      },
      {
        heading: 'MEA Apostille vs. Embassy Stamping for PCC',
        body: 'Once issued, your PCC undergoes MEA Apostille for Hague countries (e.g., Spain, Germany, Oman, Canada) or MEA plus Embassy Attestation for non-Hague destinations (e.g., UAE, Qatar, Kuwait).',
      },
    ],
  },
  {
    id: 'country-wise-apostille-requirements',
    title: 'Country-Wise Apostille Requirements',
    category: 'Process & Countries',
    readTime: '6 min read',
    excerpt:
      'Key distinctions across Europe, the Gulf, North America, and Oceania so you verify the exact authority chain before submitting documents.',
    image: PLATFORM_IMAGES.heroCorridor,
    imageAlt: 'International business skyline representing cross-border destinations',
    linkedServiceCategory: 'educational',
    sections: [
      {
        heading: 'Grouping Destinations by Authentication Framework',
        body: 'Knowing whether your destination accepts an Indian MEA Apostille or mandates full Embassy Attestation is the single most important first check in any cross-border documentation plan.',
        checklist: [
          'European Hague Members (Germany, France, Italy, Spain, UK): MEA Apostille + country-specific translation or academic equivalency steps where required',
          'Americas & Oceania (USA, Canada, Australia): MEA Apostille for public/civil/legal records + WES/ECA credential reviews for education where required',
          'Gulf / GCC Destinations: UAE, Qatar, and Kuwait require Embassy Attestation; Oman, Bahrain, and Saudi Arabia are Hague members with category-specific verification rules',
        ],
      },
      {
        heading: 'Always Verify Current Circulars',
        body: 'Consular rules and acceptable pre-authentication channels are updated periodically by embassies and ministries. Confirm your exact checklist against current rules before dispatching original certificates.',
      },
    ],
  },
];

export interface ClientJourneyHighlight {
  index: string;
  profile: string;
  context: string;
  documentsHandled: string;
  processFocus: string;
}

export const CLIENT_JOURNEY_HIGHLIGHTS: ClientJourneyHighlight[] = [
  {
    index: '01',
    profile: 'Overseas Employment & Academic Mobility',
    context: 'Engineers, healthcare professionals, and postgraduate applicants moving from India to Europe, North America, or the GCC.',
    documentsHandled: 'Degree Certificates · Academic Transcripts · HRD & WES Guidance · PCC',
    processFocus:
      'Pre-checking university recognition, state HRD eligibility, and destination embassy or MEA Apostille rules before originals leave your hands.',
  },
  {
    index: '02',
    profile: 'Family Relocation & Dependent Residency',
    context: 'Spouses and families preparing civil status records for long-term residence permits and international school admissions.',
    documentsHandled: 'Marriage Certificates · Birth Certificates · Supporting Civil Records',
    processFocus:
      'Spotting passport spelling discrepancies early, clarifying registrar format rules, and coordinating Home Department or SDM authentication cleanly.',
  },
  {
    index: '03',
    profile: 'Cross-Border Corporate & Trade Documentation',
    context: 'Indian exporters, legal counsel, and founders establishing entities or executing trade contracts overseas.',
    documentsHandled: 'Commercial Invoices · Powers of Attorney · Incorporation & Board Filings',
    processFocus:
      'Aligning Chamber of Commerce endorsement, MEA legalization, and embassy commercial desk requirements with minimal administrative friction.',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'How do I know whether I need an MEA Apostille or Embassy Attestation?',
    answer:
      'It depends primarily on your destination country. If the country is a member of the 1961 Hague Apostille Convention (such as Germany, France, Italy, Spain, the UK, USA, Australia, Canada, Oman, or Bahrain), eligible documents generally require an MEA Apostille. For non-Hague destinations (such as the UAE, Qatar, or Kuwait), Embassy Attestation is required. Submit your document category and destination country in our enquiry form to confirm the exact pathway.',
  },
  {
    question: 'Do I need to submit original certificates for attestation or apostille?',
    answer:
      'In almost all educational, personal, and PCC cases, Indian state authorities, the MEA, and foreign embassies affix stamps or apostille stickers directly onto the original certificate. Before you send any original document, our team reviews clear digital scans to verify format eligibility and prevent unnecessary transit.',
  },
  {
    question: 'When is State HRD attestation mandatory for educational degrees?',
    answer:
      'Certain destination embassies, foreign licensing bodies, and European academic offices specifically require State HRD authentication from the Indian state where your university is located. In other cases, Sub-Divisional Magistrate (SDM) authentication prior to MEA processing may be accepted. We clarify the exact requirement for your destination before initiating.',
  },
  {
    question: 'Can laminated certificates be attested or apostilled?',
    answer:
      'Official authorities require direct physical access to the back of the certificate to affix authentication stamps and MEA Apostille stickers. Heavy lamination often prevents processing and may need careful professional de-lamination or re-issuance guidance before submission.',
  },
  {
    question: 'How are my original documents kept secure during the process?',
    answer:
      'We follow disciplined intake verification, archival protective sleeves, milestone status communication, and tracked collection or courier return protocols. We also confirm every requirement upfront so original certificates are routed only through verified, necessary channels.',
  },
  {
    question: 'Can I enquire if my certificate was issued in a different Indian state from where I currently live?',
    answer:
      'Yes. We assist applicants across India regardless of where the university, municipal registrar, or company is registered. Share both your issuing state and destination country in the enquiry form so we can guide you on the exact state-level procedure.',
  },
];

export const DOCUMENT_TYPES_BY_CATEGORY: Record<ServiceCategoryId, string[]> = {
  educational: [
    'Degree Certificate Attestation',
    'Diploma Certificate Attestation',
    'HRD Attestation',
    'WES Document Attestation',
    'Academic Transcript / Mark Sheet Verification',
    'Other Educational Document',
  ],
  personal: [
    'Birth Certificate Attestation',
    'Marriage Certificate Attestation',
    'Divorce Certificate Attestation',
    'Single Status / Bachelorhood Certificate',
    'Medical / Experience / Supporting Certificate',
    'Other Personal Document',
  ],
  commercial: [
    'Commercial Invoice Attestation',
    'Power of Attorney Attestation',
    'Certificate of Incorporation / MOA / AOA',
    'Board Resolution / Agency Agreement',
    'Certificate of Origin / Export Document',
    'Other Commercial Document',
  ],
  pcc: [
    'RPO Police Clearance Certificate (PCC) Attestation',
    'State Police Clearance Certificate Guidance',
    'PCC Apostille for Hague Countries',
    'Country-Specific PCC Verification',
  ],
};
