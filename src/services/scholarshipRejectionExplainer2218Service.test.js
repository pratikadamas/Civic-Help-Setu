import { describe, expect, it } from 'vitest';
import {
  SCHOLARSHIP_OUTCOMES,
  OUTCOME_EXPLAINERS,
  STATE_SCHEME_ROUTES,
  INFORMATIONAL_DISCLAIMER,
  PRIVACY_AND_SAFETY_NOTICE,
  getOutcomeExplainer,
  findStateSchemeRoutes,
  evaluateSourceFreshness,
  sanitizeGuidanceInput,
} from './scholarshipRejectionExplainer2218Service';

describe('scholarshipRejectionExplainer2218Service', () => {
  it('documents all six required scholarship outcomes without promising reversal or payment', () => {
    const codes = Object.values(SCHOLARSHIP_OUTCOMES);
    expect(codes).toEqual([
      'defective',
      'institute_pending',
      'document_mismatch',
      'duplicate',
      'rejected',
      'sanctioned',
    ]);

    expect(OUTCOME_EXPLAINERS).toHaveLength(6);
    for (const code of codes) {
      const explainer = getOutcomeExplainer(code);
      expect(explainer).not.toBeNull();
      expect(explainer.promisesReversalOrPayment).toBe(false);
      expect(explainer.disclaimer).toBe(INFORMATIONAL_DISCLAIMER);
      expect(explainer.privacyNotice).toBe(PRIVACY_AND_SAFETY_NOTICE);
    }
  });

  it('returns null for unknown or empty outcome codes', () => {
    expect(getOutcomeExplainer('')).toBeNull();
    expect(getOutcomeExplainer('   ')).toBeNull();
    expect(getOutcomeExplainer('nonexistent')).toBeNull();
    expect(getOutcomeExplainer(null)).toBeNull();
  });

  it('includes official portal, grievance route, academic year, department, and lastVerified for every state/scheme', () => {
    expect(STATE_SCHEME_ROUTES.length).toBeGreaterThanOrEqual(5);
    for (const route of STATE_SCHEME_ROUTES) {
      expect(route.officialPortalUrl).toMatch(/^https:\/\//);
      expect(route.grievanceOrHelpdeskUrl).toMatch(/^https:\/\//);
      expect(route.academicYear).toBeTruthy();
      expect(route.administeringDepartment).toBeTruthy();
      expect(route.lastVerified).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });

  it('filters state/scheme routes by query and attaches freshness metadata', () => {
    const refDate = new Date('2026-04-01T00:00:00Z');
    const biharRoutes = findStateSchemeRoutes('Bihar', refDate);
    expect(biharRoutes).toHaveLength(1);
    expect(biharRoutes[0].id).toBe('bihar-medhasoft');
    expect(biharRoutes[0].freshness.isStale).toBe(false);
    expect(biharRoutes[0].freshness.status).toBe('fresh');
  });

  it('flags stale or invalid source verification dates', () => {
    const staleCheck = evaluateSourceFreshness('2025-01-01', new Date('2026-04-01T00:00:00Z'), 90);
    expect(staleCheck.isStale).toBe(true);
    expect(staleCheck.status).toBe('stale');

    expect(evaluateSourceFreshness('', new Date()).status).toBe('unverified');
    expect(evaluateSourceFreshness('not-a-date', new Date()).status).toBe('invalid-date');
  });

  it('redacts Aadhaar-like numbers, bank account numbers, and OTP/password tokens', () => {
    const raw = 'My Aadhaar 1234 5678 9012 and account 987654321012 with otp: 456789 failed';
    const sanitized = sanitizeGuidanceInput(raw);
    expect(sanitized).not.toContain('1234 5678 9012');
    expect(sanitized).not.toContain('987654321012');
    expect(sanitized).not.toContain('456789');
    expect(sanitized).toContain('[REDACTED]');
    expect(sanitizeGuidanceInput(null)).toBe('');
  });
});

