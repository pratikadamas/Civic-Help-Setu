/**
 * scholarshipRejectionExplainer2218Service.js
 *
 * Issue #2218: Multi-state scholarship rejection and correction reason explainer.
 *
 * Explains common scholarship application outcomes (defective, institute pending,
 * document mismatch, duplicate, rejected, sanctioned) and maps students to
 * official state/central portal remarks and grievance routes.
 *
 * Guidance is strictly informational: final eligibility, correction windows,
 * and disbursement decisions belong to the administering authority.
 */

export const SCHOLARSHIP_OUTCOMES = Object.freeze({
  DEFECTIVE: 'defective',
  INSTITUTE_PENDING: 'institute_pending',
  DOCUMENT_MISMATCH: 'document_mismatch',
  DUPLICATE: 'duplicate',
  REJECTED: 'rejected',
  SANCTIONED: 'sanctioned',
});

export const INFORMATIONAL_DISCLAIMER =
  'This guide is informational only. Generic outcome descriptions are not a confirmed reason for your individual application. Always read the exact remark on your official scholarship portal; final eligibility, correction, and disbursement decisions belong to the administering department.';

export const PRIVACY_AND_SAFETY_NOTICE =
  'Never share passwords, OTPs, Aadhaar numbers, full bank account details, or full application identifiers in public forums or with unofficial intermediaries.';

export const OUTCOME_EXPLAINERS = Object.freeze([
  {
    code: SCHOLARSHIP_OUTCOMES.DEFECTIVE,
    label: 'Defective / Returned for Correction',
    summary:
      'The verifying officer or institute flagged one or more fields or uploaded documents as incomplete, unclear, or inconsistent and returned the form for correction.',
    howToReadPortalRemark:
      'Check the exact defect remark in your applicant dashboard (e.g., blurred income certificate, wrong academic year, or missing bonafide) before editing.',
    typicalNextStep:
      'If the official portal shows an active edit/re-submit window, correct only the flagged fields and re-upload legible documents.',
    promisesReversalOrPayment: false,
  },
  {
    code: SCHOLARSHIP_OUTCOMES.INSTITUTE_PENDING,
    label: 'Pending at Institute Verification',
    summary:
      'Your application has been submitted by you but is awaiting verification or forwarding by your school, college, or university nodal officer.',
    howToReadPortalRemark:
      'Look for status lines mentioning "Pending at Institute Level" or "Awaiting Institute Nodal Officer Verification".',
    typicalNextStep:
      'Contact your institution scholarship nodal officer with your masked acknowledgement/reference slip to confirm whether physical verification or attendance records are needed.',
    promisesReversalOrPayment: false,
  },
  {
    code: SCHOLARSHIP_OUTCOMES.DOCUMENT_MISMATCH,
    label: 'Document or Record Mismatch',
    summary:
      'Details on your application (such as name spelling, date of birth, caste/income certificate number, or board roll number) do not match official records.',
    howToReadPortalRemark:
      'Review the exact mismatch note on the portal to see which record (board result, income/caste certificate, or institute record) differed.',
    typicalNextStep:
      'Obtain a corrected certificate or update the mismatched field through the official portal correction route if open.',
    promisesReversalOrPayment: false,
  },
  {
    code: SCHOLARSHIP_OUTCOMES.DUPLICATE,
    label: 'Duplicate Application Flagged',
    summary:
      'More than one application was detected for the same student/academic year under the scheme or across incompatible schemes.',
    howToReadPortalRemark:
      'Check which application ID is marked active and which is flagged as duplicate on the official portal.',
    typicalNextStep:
      'Do not submit another fresh form. Use the official portal helpdesk or district/state nodal officer route to clarify or withdraw the unintended duplicate.',
    promisesReversalOrPayment: false,
  },
  {
    code: SCHOLARSHIP_OUTCOMES.REJECTED,
    label: 'Rejected by Verifying / Sanctioning Authority',
    summary:
      'The verifying or sanctioning authority marked the application ineligible or invalid based on scheme rules or unresolved deficiencies.',
    howToReadPortalRemark:
      'Read the exact rejection reason recorded on the official portal—do not assume a generic reason applies to your case.',
    typicalNextStep:
      'If you believe the rejection is due to a clerical or verification error, use the administering department’s official grievance/appeal route with your masked reference.',
    promisesReversalOrPayment: false,
  },
  {
    code: SCHOLARSHIP_OUTCOMES.SANCTIONED,
    label: 'Sanctioned / Approved',
    summary:
      'The administering authority has approved the application for scholarship sanction. Disbursement timelines depend on official treasury/PFMS processing.',
    howToReadPortalRemark:
      'Verify whether the status says "Sanctioned" or "Sent to PFMS / Treasury" on the official portal; approval does not guarantee an immediate credit date.',
    typicalNextStep:
      'Track payment status only through the official portal or PFMS public status page without sharing bank credentials or OTPs.',
    promisesReversalOrPayment: false,
  },
]);

export const STATE_SCHEME_ROUTES = Object.freeze([
  {
    id: 'nsp-central',
    stateOrUt: 'All India (Central / UGC / AICTE)',
    schemeName: 'National Scholarship Portal (NSP)',
    administeringDepartment: 'Ministry of Electronics & IT / Respective Central Ministries',
    academicYear: '2025-26',
    officialPortalUrl: 'https://scholarships.gov.in',
    grievanceOrHelpdeskUrl: 'https://scholarships.gov.in/fresh/grievance',
    lastVerified: '2026-03-01',
    note: 'Check exact defect/rejection remarks in the NSP Student Login and use the official NSP Grievance/Helpdesk route.',
  },
  {
    id: 'up-scholarship',
    stateOrUt: 'Uttar Pradesh',
    schemeName: 'UP Scholarship & Fee Reimbursement',
    administeringDepartment: 'Social Welfare / Backward Classes / Minority Welfare Dept, Govt. of UP',
    academicYear: '2025-26',
    officialPortalUrl: 'https://scholarship.up.gov.in',
    grievanceOrHelpdeskUrl: 'https://jansunwai.up.nic.in',
    lastVerified: '2026-03-01',
    note: 'Use the UP Scholarship status page for suspect/defective reasons and Jansunwai (IGRS) for official state grievances.',
  },
  {
    id: 'bihar-medhasoft',
    stateOrUt: 'Bihar',
    schemeName: 'Bihar Post-Matric / Medhasoft Scholarship',
    administeringDepartment: 'Education Department / SC-ST & BC-EBC Welfare Dept, Govt. of Bihar',
    academicYear: '2025-26',
    officialPortalUrl: 'https://medhasoft.bih.nic.in',
    grievanceOrHelpdeskUrl: 'https://lokshikayat.bihar.gov.in',
    lastVerified: '2026-03-01',
    note: 'Check board/verification mismatch remarks on Medhasoft/PMS portal; escalate unresolved cases via Bihar Lok Shikayat.',
  },
  {
    id: 'telangana-epass',
    stateOrUt: 'Telangana',
    schemeName: 'Telangana ePASS Scholarship',
    administeringDepartment: 'Scheduled Castes Development / Welfare Departments, Govt. of Telangana',
    academicYear: '2025-26',
    officialPortalUrl: 'https://telanganaepass.cgg.gov.in',
    grievanceOrHelpdeskUrl: 'https://telanganaepass.cgg.gov.in/Grievance.do',
    lastVerified: '2026-03-01',
    note: 'Review exact college/district officer remarks on ePASS Know Your Application Status before contacting the District Welfare Officer.',
  },
  {
    id: 'west-bengal-oasis',
    stateOrUt: 'West Bengal',
    schemeName: 'West Bengal Oasis / Aikyashree Scholarship',
    administeringDepartment: 'Backward Classes Welfare / Minority Affairs Dept, Govt. of West Bengal',
    academicYear: '2025-26',
    officialPortalUrl: 'https://oasis.gov.in',
    grievanceOrHelpdeskUrl: 'https://wbmdfcscholarship.in',
    lastVerified: '2026-03-01',
    note: 'Verify exact status on Oasis (SC/ST/OBC) or WBMDFC Aikyashree (Minority) and contact the respective Block/District officer if needed.',
  },
  {
    id: 'maharashtra-mahadbt',
    stateOrUt: 'Maharashtra',
    schemeName: 'MahaDBT Scholarship',
    administeringDepartment: 'Directorate of Information Technology / Respective Welfare Depts, Govt. of Maharashtra',
    academicYear: '2025-26',
    officialPortalUrl: 'https://mahadbt.maharashtra.gov.in',
    grievanceOrHelpdeskUrl: 'https://mahadbt.maharashtra.gov.in/Home/HelpDesk',
    lastVerified: '2026-03-01',
    note: 'Check the "Send Back" or "Rejected" reason in MahaDBT Applicant Login and use the official MahaDBT Helpdesk.',
  },
]);

const SENSITIVE_PATTERNS = [
  /\b\d{4}[\s-]?\d{4}[\s-]?\d{4}\b/g, // Aadhaar-like 12-digit numbers
  /\b\d{9,18}\b/g, // Bank account / long numeric IDs
  /\b(otp|password|pin|passcode)\s*[:=]?\s*\S+/gi,
];

/**
 * Redacts sensitive personal/credential patterns from user-supplied notes
 * so Aadhaar numbers, bank account numbers, OTPs, or passwords are never stored or echoed.
 */
export function sanitizeGuidanceInput(text) {
  if (typeof text !== 'string') {
    return '';
  }
  let cleaned = text.trim();
  for (const pattern of SENSITIVE_PATTERNS) {
    cleaned = cleaned.replace(pattern, '[REDACTED]');
  }
  return cleaned;
}

/**
 * Evaluates whether a source record is fresh or stale relative to a reference date.
 */
export function evaluateSourceFreshness(lastVerifiedIso, referenceDate = new Date(), maxAgeDays = 90) {
  if (!lastVerifiedIso || typeof lastVerifiedIso !== 'string') {
    return { isStale: true, ageDays: null, status: 'unverified' };
  }
  const verifiedMs = Date.parse(lastVerifiedIso);
  if (Number.isNaN(verifiedMs)) {
    return { isStale: true, ageDays: null, status: 'invalid-date' };
  }
  const refMs = referenceDate instanceof Date ? referenceDate.getTime() : Date.parse(referenceDate);
  if (Number.isNaN(refMs)) {
    return { isStale: true, ageDays: null, status: 'invalid-reference' };
  }
  const ageDays = Math.floor((refMs - verifiedMs) / (1000 * 60 * 60 * 24));
  const isStale = ageDays > maxAgeDays;
  return {
    isStale,
    ageDays,
    status: isStale ? 'stale' : 'fresh',
  };
}

/**
 * Returns the explainer for a given scholarship outcome code, or null if unknown.
 */
export function getOutcomeExplainer(outcomeCode) {
  if (typeof outcomeCode !== 'string' || !outcomeCode.trim()) {
    return null;
  }
  const normalized = outcomeCode.trim().toLowerCase();
  const match = OUTCOME_EXPLAINERS.find((item) => item.code === normalized);
  if (!match) {
    return null;
  }
  return {
    ...match,
    disclaimer: INFORMATIONAL_DISCLAIMER,
    privacyNotice: PRIVACY_AND_SAFETY_NOTICE,
  };
}

/**
 * Finds state/scheme routes matching a state/UT or scheme query, with freshness metadata.
 */
export function findStateSchemeRoutes(query = '', referenceDate = new Date()) {
  const normalizedQuery = typeof query === 'string' ? query.trim().toLowerCase() : '';
  const matches = normalizedQuery
    ? STATE_SCHEME_ROUTES.filter(
        (route) =>
          route.stateOrUt.toLowerCase().includes(normalizedQuery) ||
          route.schemeName.toLowerCase().includes(normalizedQuery) ||
          route.id.toLowerCase().includes(normalizedQuery)
      )
    : STATE_SCHEME_ROUTES;

  return matches.map((route) => ({
    ...route,
    freshness: evaluateSourceFreshness(route.lastVerified, referenceDate),
  }));
}

