/**
 * ROLES
 * -----
 * Mirrors server/utils/roles.js. Defined now so ProtectedRoute and future
 * nav/permission logic have a single source of truth to import against.
 */
export const ROLES = Object.freeze({
  ADMIN: 'ADMIN',
  BRANCH_MANAGER: 'BRANCH_MANAGER',
  LOAN_OFFICER: 'LOAN_OFFICER',
  FIELD_OFFICER: 'FIELD_OFFICER',
  FARMER: 'FARMER',
});

// The four roles that operate this web console. FARMER is excluded —
// farmers are reached through the WhatsApp Copilot, not this staff UI.
export const STAFF_ROLES = [ROLES.ADMIN, ROLES.BRANCH_MANAGER, ROLES.LOAN_OFFICER, ROLES.FIELD_OFFICER];

export const APP_NAME = 'Bhumi AI';
export const APP_TAGLINE = "India's Rural Intelligence Platform";
