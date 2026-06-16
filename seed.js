// Seed data — ported verbatim from the approved wireframe prototype,
// with authentication fields added to users.

const COMPANIES = [
  { id: 'fact',  code: 'FACT',  name: 'Contact Factoring',     focus: 'Invoice factoring, receivables financing, supplier finance' },
  { id: 'lease', code: 'LEASE', name: 'Contact Leasing',       focus: 'Equipment, vehicle, and asset leasing for SMEs and corporates' },
  { id: 'mort',  code: 'MORT',  name: 'Contact Mortgage',      focus: 'Residential and commercial mortgage financing' },
  { id: 'cred',  code: 'CRED',  name: 'Contact Credit',        focus: 'Consumer credit, personal loans, and credit cards' },
  { id: 'ins',   code: 'INS',   name: 'Contact Insurance',     focus: 'Insurance products and risk protection across the group' },
  { id: 'motor', code: 'MOTOR', name: 'Motor Care Services',   focus: 'Vehicle care, maintenance, and after-sales motor services' },
];

// role: RM, Head of Products, MD, CEO. username/jobTitle added for real auth.
const USERS = [
  { id: 'u_ceo',  name: 'Hala Mansour',    role: 'CEO',              companyId: null,    email: 'h.mansour@contactgroup.com', username: 'h.mansour', jobTitle: 'Chief Executive Officer' },
  { id: 'u_md',   name: 'Karim Hatem',     role: 'MD',               companyId: null,    email: 'k.hatem@contactgroup.com',   username: 'k.hatem',   jobTitle: 'Managing Director' },
  { id: 'u_hop',  name: 'Dina El Sayed',   role: 'Head of Products', companyId: null,    email: 'd.elsayed@contactgroup.com', username: 'd.elsayed', jobTitle: 'Head of Products' },
  { id: 'u_rm1',  name: 'Youssef Fahmy',   role: 'RM',               companyId: 'fact',  email: 'y.fahmy@contactgroup.com',   username: 'y.fahmy',   jobTitle: 'Relationship Manager' },
  { id: 'u_rm2',  name: 'Nour Abdel Aziz', role: 'RM',               companyId: 'fact',  email: 'n.aziz@contactgroup.com',    username: 'n.aziz',    jobTitle: 'Relationship Manager' },
  { id: 'u_rm3',  name: 'Omar Khalil',     role: 'RM',               companyId: 'lease', email: 'o.khalil@contactgroup.com',  username: 'o.khalil',  jobTitle: 'Relationship Manager' },
  { id: 'u_rm4',  name: 'Rania Gamal',     role: 'RM',               companyId: 'mort',  email: 'r.gamal@contactgroup.com',   username: 'r.gamal',   jobTitle: 'Relationship Manager' },
  { id: 'u_rm5',  name: 'Tamer Saad',      role: 'RM',               companyId: 'cred',  email: 't.saad@contactgroup.com',    username: 't.saad',    jobTitle: 'Relationship Manager' },
  { id: 'u_rm6',  name: 'Mariam Naguib',   role: 'RM',               companyId: 'ins',   email: 'm.naguib@contactgroup.com',  username: 'm.naguib',  jobTitle: 'Relationship Manager' },
  { id: 'u_rm7',  name: 'Ahmed Sobhy',     role: 'RM',               companyId: 'motor', email: 'a.sobhy@contactgroup.com',   username: 'a.sobhy',   jobTitle: 'Relationship Manager' },
];

const PRODUCTS = [
  { id: 'p1', name: 'Invoice Factoring',          category: 'Factoring', offeredBy: ['fact'],         contact: 'Youssef Fahmy',   email: 'y.fahmy@contactgroup.com', desc: 'Sell unpaid invoices for immediate cash flow.' },
  { id: 'p2', name: 'Reverse Factoring',          category: 'Factoring', offeredBy: ['fact'],         contact: 'Nour Abdel Aziz', email: 'n.aziz@contactgroup.com',  desc: 'Supplier finance program — extend payment terms while suppliers get paid early.' },
  { id: 'p3', name: 'Receivables Financing',      category: 'Factoring', offeredBy: ['fact'],         contact: 'Youssef Fahmy',   email: 'y.fahmy@contactgroup.com', desc: 'Working capital secured against the value of trade receivables.' },
  { id: 'p4', name: 'Equipment Leasing',          category: 'Leasing',   offeredBy: ['lease'],        contact: 'Omar Khalil',     email: 'o.khalil@contactgroup.com', desc: 'Operating and finance leases for industrial equipment.' },
  { id: 'p5', name: 'Vehicle & Fleet Leasing',    category: 'Leasing',   offeredBy: ['lease'],        contact: 'Omar Khalil',     email: 'o.khalil@contactgroup.com', desc: 'Passenger and commercial vehicle leasing for businesses.' },
  { id: 'p6', name: 'IT & Office Leasing',        category: 'Leasing',   offeredBy: ['lease'],        contact: 'Omar Khalil',     email: 'o.khalil@contactgroup.com', desc: 'Leasing for laptops, servers, and office equipment.' },
  { id: 'p7', name: 'Residential Mortgage',       category: 'Mortgage',  offeredBy: ['mort'],         contact: 'Rania Gamal',     email: 'r.gamal@contactgroup.com', desc: 'Long-term home financing for individuals and families.' },
  { id: 'p8', name: 'Commercial Mortgage',        category: 'Mortgage',  offeredBy: ['mort'],         contact: 'Rania Gamal',     email: 'r.gamal@contactgroup.com', desc: 'Property financing for offices, retail, and warehouses.' },
  { id: 'p9', name: 'Home Improvement Loan',      category: 'Mortgage',  offeredBy: ['mort','cred'],  contact: 'Rania Gamal',     email: 'r.gamal@contactgroup.com', desc: 'Top-up financing for renovations and home upgrades.' },
  { id: 'p10',name: 'Personal Loan',              category: 'Credit',    offeredBy: ['cred'],         contact: 'Tamer Saad',      email: 't.saad@contactgroup.com',  desc: 'Unsecured personal loans for life events and major purchases.' },
  { id: 'p11',name: 'Credit Card',                category: 'Credit',    offeredBy: ['cred'],         contact: 'Tamer Saad',      email: 't.saad@contactgroup.com',  desc: 'Standard, gold, and platinum credit cards with rewards.' },
  { id: 'p13',name: 'Insurance',                  category: 'Insurance', offeredBy: ['ins'],          contact: 'Mariam Naguib',   email: 'm.naguib@contactgroup.com', desc: 'Risk protection products covering property, life, and commercial cover.' },
  { id: 'p14',name: 'Motor Care Services',        category: 'Motor',     offeredBy: ['motor'],        contact: 'Ahmed Sobhy',     email: 'a.sobhy@contactgroup.com',  desc: 'Vehicle maintenance, servicing, and after-sales motor support.' },
];

const BUNDLES = [
  { id: 'b1', name: 'New Home',           desc: 'For clients buying their first home — mortgage, home insurance, improvement loan and credit card.',  products: ['p7','p9','p11','p13'],     contact: 'Rania Gamal',  email: 'r.gamal@contactgroup.com' },
  { id: 'b2', name: 'New Family',         desc: 'For growing families — vehicle leasing, motor care services, life insurance, and a credit line.',     products: ['p5','p14','p13','p11'],    contact: 'Tamer Saad',   email: 't.saad@contactgroup.com' },
  { id: 'b3', name: 'Finish and Furnish', desc: 'For clients completing or furnishing a property — improvement loan, personal loan, card, and cover.', products: ['p9','p10','p11','p13'],    contact: 'Rania Gamal',  email: 'r.gamal@contactgroup.com' },
];

const CLIENTS = [
  { id: 'c1',  name: 'Horizon Logistics LLC',        code: 'FACT-001', companyId: 'fact',  rmId: 'u_rm1', exposure: 162500000, ytdSales: 4200000,  productsSold: ['p1','p3'],  status: 'Active',   industry: 'Logistics' },
  { id: 'c2',  name: 'Cedar & Stone Trading',        code: 'FACT-002', companyId: 'fact',  rmId: 'u_rm2', exposure: 437500000, ytdSales: 10750000, productsSold: ['p2','p3'],  status: 'Active',   industry: 'Wholesale' },
  { id: 'c3',  name: 'Nile Valley Agribusiness',     code: 'FACT-003', companyId: 'fact',  rmId: 'u_rm1', exposure: 70000000,  ytdSales: 1100000,  productsSold: ['p1'],       status: 'Stagnant', industry: 'Agriculture' },
  { id: 'c9',  name: 'Olive Grove Food Industries',  code: 'FACT-004', companyId: 'fact',  rmId: 'u_rm2', exposure: 320000000, ytdSales: 8900000,  productsSold: ['p1','p2'],  status: 'Active',   industry: 'Food & Beverage' },
  { id: 'c4',  name: 'Saqqara Industrial Ltd',       code: 'LEASE-001', companyId: 'lease', rmId: 'u_rm3', exposure: 615000000, ytdSales: 17000000, productsSold: ['p4','p5'],  status: 'Active',   industry: 'Manufacturing' },
  { id: 'c5',  name: 'Alexandria Marine Holdings',   code: 'LEASE-002', companyId: 'lease', rmId: 'u_rm3', exposure: 280000000, ytdSales: 7400000,  productsSold: ['p4'],       status: 'Active',   industry: 'Shipping' },
  { id: 'c6',  name: 'Delta Textiles Group',         code: 'LEASE-003', companyId: 'lease', rmId: 'u_rm3', exposure: 44500000,  ytdSales: 600000,   productsSold: ['p6'],       status: 'Good to Go', industry: 'Textiles' },
  { id: 'c7',  name: 'Ahmed & Layla El Masry',       code: 'MORT-001',  companyId: 'mort',  rmId: 'u_rm4', exposure: 105000000, ytdSales: 2800000,  productsSold: ['p7'],       status: 'Active',   industry: 'Individual' },
  { id: 'c8',  name: 'Red Sea Hospitality Group',    code: 'MORT-002',  companyId: 'mort',  rmId: 'u_rm4', exposure: 210000000, ytdSales: 5100000,  productsSold: ['p8'],       status: 'Active',   industry: 'Hospitality' },
  { id: 'c10', name: 'Mariam Hassan Abdel Rahman',   code: 'MORT-003',  companyId: 'mort',  rmId: 'u_rm4', exposure: 90000000,  ytdSales: 2100000,  productsSold: ['p7','p9'],  status: 'Active',   industry: 'Individual' },
  { id: 'c11', name: 'Khaled Mostafa Ibrahim',       code: 'CRED-001',  companyId: 'cred',  rmId: 'u_rm5', exposure: 7250000,   ytdSales: 425000,   productsSold: ['p10','p11'],status: 'Active',   industry: 'Individual' },
  { id: 'c12', name: 'Yasmin Adel Farouk',           code: 'CRED-002',  companyId: 'cred',  rmId: 'u_rm5', exposure: 3900000,   ytdSales: 210000,   productsSold: ['p11'],      status: 'Active',   industry: 'Individual' },
];

const PIPELINE = [
  { id: 'pl1', prospect: 'Oasis Retail Holdings',      industry: 'Retail',           productsOfInterest: ['p1','p3'],    value: 120000000, summary: 'CFO interested in factoring their growing receivables book. 2nd meeting scheduled.', expectedClose: '2026-06-15', visitDate: '2026-05-08', attendees: ['u_rm1','u_md'], rmId: 'u_rm1', enteredBy: 'u_rm1', companyId: 'fact',  status: 'Negotiation',     lastUpdate: 'Apr 22, 2026', createdAt: 'Apr 16, 2026',
    attachments: [
      { id: 'att_demo1', fileName: 'Oasis_Receivables_Sample_Q1.pdf', note: 'Sample Q1 receivables ledger shared by CFO', uploadedBy: 'u_rm1', uploadedAt: 'Apr 18, 2026' },
      { id: 'att_demo2', fileName: 'Oasis_Initial_Proposal_v2.docx',  note: 'Updated proposal after second meeting',     uploadedBy: 'u_rm1', uploadedAt: 'Apr 22, 2026' },
    ] },
  { id: 'pl2', prospect: 'Mediterranean Shipping SAE', industry: 'Shipping',         productsOfInterest: ['p4','p5'],    value: 440000000, summary: 'Interested in leasing 12 trucks plus port handling equipment. Pricing under review.',expectedClose: '2026-05-20', visitDate: '2026-04-10', attendees: ['u_rm3','u_ceo'], rmId: 'u_rm3', enteredBy: 'u_rm3', companyId: 'lease', status: 'Negotiation C1',  lastUpdate: 'Apr 18, 2026', createdAt: 'Mar 10, 2026',
    meetingOutcome: { closureDate: '2026-05-20', minutes: 'CFO confirmed budget approval. Pricing review next week.', callReport: null, recordedAt: 'Apr 11, 2026' } },
  { id: 'pl3', prospect: 'Sahara Solar Initiative',    industry: 'Renewable Energy', productsOfInterest: ['p4'],         value: 925000000, summary: 'Equipment lease for solar farm. Pending government tariff decision.',                expectedClose: '2026-06-30', visitDate: '2026-04-01', attendees: ['u_rm3','u_hop','u_md'], rmId: 'u_rm3', enteredBy: 'u_rm3', companyId: 'lease', status: 'Negotiation C2',  lastUpdate: 'Apr 15, 2026', createdAt: 'Feb 08, 2026',
    pendingMeetingOutcome: true },
  { id: 'pl4', prospect: 'Tarek & Mona Sherif',        industry: 'Individual',       productsOfInterest: ['p7'],         value: 155000000, summary: 'Couple looking for residential mortgage on a new villa. Income docs being prepared.', expectedClose: '2026-08-10', visitDate: '2026-04-08', attendees: ['u_rm4'], rmId: 'u_rm4', enteredBy: 'u_rm4', companyId: 'mort',  status: 'Pending HoP — Extend',     lastUpdate: 'Apr 10, 2026', createdAt: 'Jan 12, 2026', extendDetails: 'Property valuation pending. Buyers requesting more time pending appraiser availability. Requesting 60-day extension.', uploadedDoc: null,
    meetingOutcome: { closureDate: '2026-08-10', minutes: 'Initial meeting completed. Documents being collected.', callReport: null, recordedAt: '2026-04-09' } },
  { id: 'pl5', prospect: 'Luxor Heritage Hotels',      industry: 'Hospitality',      productsOfInterest: ['p8'],         value: 60000000,  summary: 'Commercial mortgage for hotel renovation. No response since initial proposal.',       expectedClose: '2026-04-05', visitDate: '2026-02-20', attendees: ['u_rm4'], rmId: 'u_rm4', enteredBy: 'u_rm4', companyId: 'mort',  status: 'Good to Go',      lastUpdate: 'Mar 12, 2026', createdAt: 'Jan 25, 2026' },
  { id: 'pl6', prospect: 'Cairo Digital Ventures',     industry: 'Technology',       productsOfInterest: ['p11','p10'],  value: 90000000,  summary: 'Corporate credit card programme for 80 employees plus founder personal loans.',     expectedClose: '2026-06-01', visitDate: '2026-05-02', attendees: ['u_rm5','u_hop'], rmId: 'u_rm5', enteredBy: 'u_rm5', companyId: 'cred',  status: 'First Meeting',   lastUpdate: 'Apr 24, 2026', createdAt: 'Apr 22, 2026' },
];

const NOTIFICATIONS = [
  { id: 'n1', to: 'u_ceo', subject: '[Pipeline Alert] New Client Negotiation – Oasis Retail Holdings – FACT',
    body: 'A new pipeline entry has been created.\n\nProspect: Oasis Retail Holdings\nIndustry: Retail\nProducts: Invoice Factoring, Receivables Financing\nEstimated Value: EGP 120,000,000\nResponsible RM: Youssef Fahmy\nCompany: Contact Factoring\n\nThe RM invites you to consider a joint client visit.\n\n[View pipeline record]',
    time: '5 days ago', read: false, link: 'pipeline-detail/pl1' },
  { id: 'n2', to: 'u_md', subject: '[Pipeline Alert] New Client Negotiation – Oasis Retail Holdings – FACT',
    body: 'A new pipeline entry has been created.\n\nProspect: Oasis Retail Holdings\nIndustry: Retail\nProducts: Invoice Factoring, Receivables Financing\nEstimated Value: EGP 120,000,000\nResponsible RM: Youssef Fahmy\nCompany: Contact Factoring',
    time: '5 days ago', read: true, link: 'pipeline-detail/pl1' },
  { id: 'n3', to: 'u_ceo', subject: '[Pipeline Alert] New Client Negotiation – Mediterranean Shipping – LEASE',
    body: 'A new pipeline entry has been created.\n\nProspect: Mediterranean Shipping SAE\nIndustry: Shipping\nProducts: Equipment Leasing, Vehicle & Fleet Leasing\nEstimated Value: EGP 440,000,000\nResponsible RM: Omar Khalil\nCompany: Contact Leasing',
    time: '9 days ago', read: false, link: 'pipeline-detail/pl2' },
  { id: 'n4', to: 'u_rm4', subject: '[Good to Go] Luxor Heritage Hotels moved to Good to Go list',
    body: 'Your pipeline entry for Luxor Heritage Hotels has been moved to Good to Go status due to no update in the last 30 days.\n\nThe entry is now visible to MD and CEO.',
    time: '10 days ago', read: false, link: 'pipeline-detail/pl5' },
  { id: 'n5', to: 'u_hop', subject: '[Action Required] Tarek & Mona Sherif - HoP review needed',
    body: 'A pipeline entry has been escalated to your review.\n\nProspect: Tarek & Mona Sherif\nResponsible RM: Rania Gamal (MORT)\nCurrent extensions used: 2 of 2\n\nRM Note:\n"Property valuation pending. Buyers requesting more time pending appraiser availability. Requesting 60-day extension."\n\n[Approve / Close pipeline]',
    time: '6 days ago', read: false, link: 'pipeline-detail/pl4' },
  { id: 'n6', to: 'u_rm3', subject: '[Alignment Request] Existing client - Saqqara Industrial',
    body: 'Youssef Fahmy: This is a confirmation that you initiated an alignment request with Omar Khalil regarding Saqqara Industrial Ltd.\n\nOmar will be in touch to coordinate.',
    time: '2 days ago', read: false, link: 'client-detail/c4' },
];

module.exports = { COMPANIES, USERS, PRODUCTS, BUNDLES, CLIENTS, PIPELINE, NOTIFICATIONS };
