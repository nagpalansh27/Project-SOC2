# [COMPANY NAME] Access Control Policy

**Effective Date:** [DATE]
**Policy Owner:** [CISO]
**Version:** 1.0

## 1. Overview
The Access Control Policy defines the rules for granting, modifying, and revoking access to [COMPANY NAME] systems and facilities. The principle of "Least Privilege" dictates that users are only granted the minimum access necessary to perform their job functions.

## 2. User Authentication and Credentials
- **Identity Provider (IdP):** All corporate authentication is centralized through [Okta / Google Workspace].
- **Multi-Factor Authentication (MFA):** MFA is strictly mandated for all access to corporate email, cloud infrastructure ([AWS / GCP]), source code repositories ([GitHub / GitLab]), and all internal applications containing sensitive data.
- **Password Complexity:** Passwords must be at least 12 characters, checked against known breached password lists, and rotated if compromise is suspected.

## 3. Access Provisioning and De-Provisioning
- **Onboarding:** Access must be explicitly requested, approved by a manager, and provisioned strictly according to the employee’s defined Role-Based Access Control (RBAC) profile.
- **Offboarding:** Access must be revoked within 24 hours of an employee's separation. Service accounts tied to the departed employee must be disabled or rotated.

## 4. Privileged Access Management (PAM)
- Root/Administrator access to [AWS / GCP] production environments is restricted to authorized senior engineering personnel.
- Privileged access must be logged, monitored, and used solely for administrative tasks. Shared accounts are strictly prohibited unless technically unavoidable, in which case strict audit logging must be enforced.

## 5. Regular Access Reviews
The [CISO] or a designated deputy will conduct a formal, documented review of all privileged user access rights at least quarterly. Discrepancies must be remediated within 7 business days of discovery.
