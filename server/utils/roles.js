/**
 * ROLES
 * -----
 * The five roles the PRD defines for the platform. Mirrors the `Role`
 * enum on the Prisma `User` model — this constant is what
 * rbac.middleware.js and the client's ProtectedRoute check against.
 */
export const ROLES = Object.freeze({
  ADMIN: 'ADMIN',
  BRANCH_MANAGER: 'BRANCH_MANAGER',
  LOAN_OFFICER: 'LOAN_OFFICER',
  FIELD_OFFICER: 'FIELD_OFFICER',
  FARMER: 'FARMER',
});

export const ROLE_VALUES = Object.values(ROLES);

// The four roles that operate this web console (farmer records, loans,
// underwriting, ...). FARMER is intentionally excluded — farmers are
// reached through the WhatsApp Copilot (Layer 3), not this staff UI.
export const STAFF_ROLES = [ROLES.ADMIN, ROLES.BRANCH_MANAGER, ROLES.LOAN_OFFICER, ROLES.FIELD_OFFICER];

export default ROLES;
