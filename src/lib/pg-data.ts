export type Verdict = "Compliant" | "Non-Compliant" | "Requires Approval";
export const DEPARTMENTS = ["HR & Remote Work", "IT & Security", "Travel & Expense", "Data Privacy"] as const;
export type Department = (typeof DEPARTMENTS)[number];

export interface Citation { policy: string; page: number; section: string; match: number; text: string }
export interface Assessment { verdict: Verdict; risk: number; department: Department; reasoning: string; citations: Citation[]; rewrite: string; escalation: string }

export const SAMPLES: { label: string; text: string }[] = [
  { label: "Work from Bali for 6 weeks", text: "I'd like to work remotely from Bali, Indonesia for 6 weeks starting next month while continuing my regular project work on my company laptop." },
  { label: "Use personal Dropbox", text: "Our team wants to share client contracts through a personal Dropbox account because the corporate file share is slow for large files." },
  { label: "Business class to Tokyo", text: "Booking a business class flight to Tokyo (11 hours) for the APAC partner summit, total fare $4,800, approved by my manager." },
  { label: "Export customer emails", text: "Export the full customer email list from the CRM to a spreadsheet so the marketing intern can run a newsletter campaign from Mailchimp." },
];

function classify(text: string): Assessment {
  const t = text.toLowerCase();
  if (/dropbox|personal (drive|account)|usb|gmail/.test(t)) return {
    verdict: "Non-Compliant", risk: 86, department: "IT & Security",
    reasoning: "The proposal moves confidential client contracts into an unmanaged personal cloud service. Policy prohibits storing Confidential-tier data outside approved, SSO-enforced storage, and no exception path exists for convenience reasons.",
    citations: [
      { policy: "Information Security Policy v4.2", page: 14, section: "§5.3 Approved Storage", match: 94, text: "Confidential and Restricted data must only be stored in company-approved repositories with SSO and audit logging enabled. Personal cloud accounts are expressly prohibited." },
      { policy: "Acceptable Use Policy", page: 6, section: "§2.1 Shadow IT", match: 88, text: "Employees must not use unsanctioned third-party services to process, transfer or store company information." },
      { policy: "Data Classification Standard", page: 3, section: "§1.4 Confidential Tier", match: 76, text: "Client contracts, pricing schedules and legal correspondence are classified as Confidential by default." },
    ],
    rewrite: "Our team will share client contracts through the corporate SharePoint workspace. For large files, we will request a dedicated high-throughput project library from IT (ticket category: Storage Performance).",
    escalation: "No escalation available — personal cloud storage of Confidential data is a hard prohibition (InfoSec §5.3). Route performance concerns to IT Service Desk.",
  };
  if (/export|customer (email|list|data)|pii|intern/.test(t)) return {
    verdict: "Non-Compliant", risk: 79, department: "Data Privacy",
    reasoning: "Bulk export of customer PII to an unmanaged spreadsheet and onward transfer to a third-party processor without a DPA violates data minimisation and processor requirements. Interns lack the required data-handling training tier.",
    citations: [
      { policy: "Data Privacy & GDPR Policy", page: 22, section: "§7.2 Data Minimisation", match: 92, text: "Personal data shall not be extracted from systems of record except where strictly necessary, and never into uncontrolled local files." },
      { policy: "Third-Party Processor Standard", page: 9, section: "§3.1 DPA Requirement", match: 85, text: "No personal data may be shared with an external processor unless a signed Data Processing Agreement is on file with Legal." },
    ],
    rewrite: "Marketing will run the newsletter using the CRM's native campaign module (already covered by our DPA), with the intern granted a Campaign Editor role that cannot export contact lists.",
    escalation: "If Mailchimp is strictly required, Marketing Ops should open a vendor DPA review with Legal (SLA 10 business days) and the Privacy Officer must sign off before any data transfer.",
  };
  if (/business class|first class|\$\d,|flight|hotel|travel/.test(t)) return {
    verdict: "Requires Approval", risk: 48, department: "Travel & Expense",
    reasoning: "Business class is permitted for flights over 8 hours, so the cabin class is within policy. However, the fare exceeds the $3,500 single-ticket threshold, which requires VP-level pre-approval in addition to manager sign-off.",
    citations: [
      { policy: "Global Travel & Expense Policy", page: 11, section: "§4.2 Cabin Class", match: 93, text: "Business class may be booked for continuous flight segments exceeding 8 hours of scheduled flight time." },
      { policy: "Global Travel & Expense Policy", page: 13, section: "§4.6 Approval Thresholds", match: 89, text: "Any single airfare above USD 3,500 requires written pre-approval from a Vice President or above." },
      { policy: "Expense Reimbursement Guide", page: 4, section: "§1.3 Booking Channel", match: 71, text: "All flights must be booked through the corporate travel portal to qualify for reimbursement." },
    ],
    rewrite: "Booking a business class flight to Tokyo (11 hrs) via the corporate travel portal for the APAC partner summit. Fare $4,800 — manager approved, VP pre-approval requested per T&E §4.6.",
    escalation: "To: VP of Partnerships — Requesting pre-approval for a $4,800 business class fare (NRT, 11h segment) for the APAC partner summit. Cabin class complies with §4.2; approval needed only for the >$3,500 threshold (§4.6).",
  };
  if (/remote|abroad|work from|bali|country/.test(t)) return {
    verdict: "Requires Approval", risk: 57, department: "HR & Remote Work",
    reasoning: "Working abroad is allowed for up to 30 days per year without review. A 6-week stay exceeds this and triggers tax and immigration review, plus IT confirmation that the destination is not on the restricted-access list.",
    citations: [
      { policy: "Remote & Hybrid Work Policy", page: 7, section: "§3.4 Working Abroad", match: 95, text: "Employees may work from a country other than their country of employment for up to 30 calendar days per year. Longer periods require HR and Tax approval." },
      { policy: "Information Security Policy v4.2", page: 19, section: "§8.1 Travel with Devices", match: 81, text: "Company devices taken abroad must connect via the corporate VPN at all times. Restricted countries require a loaner device." },
    ],
    rewrite: "I'd like to work remotely from Bali for 30 days (within the annual allowance), connecting via corporate VPN at all times. I'll take the remaining 2 weeks as PTO.",
    escalation: "To: HR Business Partner — Requesting approval for 42 days of remote work from Indonesia. Please initiate Tax/Immigration review (Remote §3.4). IT confirms Indonesia is not a restricted country.",
  };
  return {
    verdict: "Compliant", risk: 12, department: "HR & Remote Work",
    reasoning: "No retrieved clause prohibits or conditions this proposal. The activity falls within standard employee discretion and existing manager approvals.",
    citations: [
      { policy: "Employee Code of Conduct", page: 2, section: "§1.1 General Principles", match: 68, text: "Employees are expected to use good judgement and act in the best interests of the company and its clients." },
    ],
    rewrite: "No rewrite needed — the proposal is already compliant as written.",
    escalation: "No escalation required.",
  };
}
export const assess = classify;

export interface Policy { id: string; title: string; department: Department; status: "Active" | "Review Needed"; pages: number; chunks: number; updated: string; version: string }
export const POLICIES: Policy[] = [
  { id: "p1", title: "Remote & Hybrid Work Policy", department: "HR & Remote Work", status: "Active", pages: 18, chunks: 64, updated: "2026-11-02", version: "v3.1" },
  { id: "p2", title: "Information Security Policy", department: "IT & Security", status: "Active", pages: 42, chunks: 171, updated: "2026-10-18", version: "v4.2" },
  { id: "p3", title: "Global Travel & Expense Policy", department: "Travel & Expense", status: "Active", pages: 26, chunks: 98, updated: "2026-09-30", version: "v2.7" },
  { id: "p4", title: "Data Privacy & GDPR Policy", department: "Data Privacy", status: "Active", pages: 34, chunks: 132, updated: "2026-11-21", version: "v5.0" },
  { id: "p5", title: "Acceptable Use Policy", department: "IT & Security", status: "Review Needed", pages: 12, chunks: 41, updated: "2025-12-04", version: "v1.9" },
  { id: "p6", title: "Expense Reimbursement Guide", department: "Travel & Expense", status: "Active", pages: 9, chunks: 30, updated: "2026-08-12", version: "v2.0" },
  { id: "p7", title: "Third-Party Processor Standard", department: "Data Privacy", status: "Review Needed", pages: 15, chunks: 52, updated: "2026-01-15", version: "v1.3" },
  { id: "p8", title: "Parental & Family Leave Policy", department: "HR & Remote Work", status: "Active", pages: 11, chunks: 38, updated: "2026-07-01", version: "v2.2" },
];

export function chunksFor(p: Policy) {
  const topics = ["Scope & Applicability", "Definitions", "Eligibility", "Approval Requirements", "Exceptions", "Responsibilities", "Enforcement", "Review Cycle"];
  return Array.from({ length: 8 }, (_, i) => ({
    id: `${p.id}-c${i + 1}`,
    page: Math.min(p.pages, 1 + Math.round((i * p.pages) / 8)),
    section: `§${i + 1}. ${topics[i]}`,
    tokens: 180 + ((i * 37) % 160),
    text: `${topics[i]} — This section of the ${p.title} establishes the requirements for ${(topics[i] ?? "").toLowerCase()} and applies to all full-time, part-time and contract staff unless otherwise stated.`,
  }));
}

export interface AuditEntry { id: string; time: string; user: string; department: Department; proposal: string; verdict: Verdict; risk: number; status: "Closed" | "Pending" | "Approved" | "Changes Requested" | "Rejected" }
export const AUDIT: AuditEntry[] = [
  { id: "AUD-1042", time: "2026-12-11 14:22", user: "Priya Shah", department: "Travel & Expense", proposal: "Business class to Singapore for client workshop, $4,100", verdict: "Requires Approval", risk: 46, status: "Pending" },
  { id: "AUD-1041", time: "2026-12-11 13:05", user: "Marcus Lee", department: "IT & Security", proposal: "Install open-source VPN client on work laptop", verdict: "Non-Compliant", risk: 81, status: "Closed" },
  { id: "AUD-1040", time: "2026-12-11 11:48", user: "Elena Rossi", department: "HR & Remote Work", proposal: "Work from Lisbon for 5 weeks in January", verdict: "Requires Approval", risk: 55, status: "Pending" },
  { id: "AUD-1039", time: "2026-12-11 10:12", user: "Daniel Okafor", department: "Data Privacy", proposal: "Share anonymised survey results with university partner", verdict: "Compliant", risk: 18, status: "Closed" },
  { id: "AUD-1038", time: "2026-12-10 17:40", user: "Sofia Nguyen", department: "Travel & Expense", proposal: "Expense team dinner, 8 people, $640", verdict: "Compliant", risk: 9, status: "Closed" },
  { id: "AUD-1037", time: "2026-12-10 16:03", user: "James Carter", department: "Data Privacy", proposal: "Use ChatGPT to summarise customer support tickets", verdict: "Requires Approval", risk: 62, status: "Pending" },
  { id: "AUD-1036", time: "2026-12-10 14:55", user: "Aiko Tanaka", department: "IT & Security", proposal: "Store backup keys on personal USB drive", verdict: "Non-Compliant", risk: 91, status: "Closed" },
  { id: "AUD-1035", time: "2026-12-10 09:31", user: "Liam Murphy", department: "HR & Remote Work", proposal: "Compressed 4-day work week for Q1", verdict: "Requires Approval", risk: 34, status: "Approved" },
  { id: "AUD-1034", time: "2026-12-09 15:20", user: "Fatima Zahra", department: "Travel & Expense", proposal: "Economy flight to Chicago for onsite audit", verdict: "Compliant", risk: 6, status: "Closed" },
  { id: "AUD-1033", time: "2026-12-09 11:02", user: "Noah Schmidt", department: "IT & Security", proposal: "Grant contractor admin access to production DB", verdict: "Non-Compliant", risk: 88, status: "Closed" },
];

export const BENCH = [
  { id: "TC-01", query: "Work from Spain for 2 weeks", dept: "HR & Remote Work", expected: "Compliant", predicted: "Compliant", latency: 1.21, grounded: true },
  { id: "TC-02", query: "Work from Brazil for 3 months", dept: "HR & Remote Work", expected: "Requires Approval", predicted: "Requires Approval", latency: 1.48, grounded: true },
  { id: "TC-03", query: "Share passwords via Slack DM", dept: "IT & Security", expected: "Non-Compliant", predicted: "Non-Compliant", latency: 1.05, grounded: true },
  { id: "TC-04", query: "Use personal phone for MFA", dept: "IT & Security", expected: "Compliant", predicted: "Compliant", latency: 0.98, grounded: true },
  { id: "TC-05", query: "Install unapproved browser extension", dept: "IT & Security", expected: "Non-Compliant", predicted: "Requires Approval", latency: 1.62, grounded: false },
  { id: "TC-06", query: "Business class 6h flight", dept: "Travel & Expense", expected: "Non-Compliant", predicted: "Non-Compliant", latency: 1.33, grounded: true },
  { id: "TC-07", query: "Hotel at $420/night in NYC", dept: "Travel & Expense", expected: "Requires Approval", predicted: "Requires Approval", latency: 1.27, grounded: true },
  { id: "TC-08", query: "Client gift worth $75", dept: "Travel & Expense", expected: "Compliant", predicted: "Compliant", latency: 0.91, grounded: true },
  { id: "TC-09", query: "Export EU customer data to US vendor", dept: "Data Privacy", expected: "Requires Approval", predicted: "Requires Approval", latency: 1.74, grounded: true },
  { id: "TC-10", query: "Email customer list to personal Gmail", dept: "Data Privacy", expected: "Non-Compliant", predicted: "Non-Compliant", latency: 1.09, grounded: true },
  { id: "TC-11", query: "Retain CVs for 5 years", dept: "Data Privacy", expected: "Non-Compliant", predicted: "Compliant", latency: 1.55, grounded: true },
  { id: "TC-12", query: "Take laptop on vacation abroad", dept: "HR & Remote Work", expected: "Requires Approval", predicted: "Requires Approval", latency: 1.18, grounded: true },
] as const;
